const types = new Map([
  ["Latest Updates Popup", "Subscription"],
  ["Quick Info Popup", "Quick info"], ["Help Center Bot", "Support"],
]);

function validDate(value) {
  const date = new Date(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime())
    && date.toISOString().slice(0, 10) === value;
}

function parseEnquiry(data) {
  const read = key => data.get(key)?.trim() || null;
  const source = read("source");
  const kind = types.get(source) ?? "Enquiry";
  const email = read("email");
  const phone = read("phone")?.replace(/[ ().-]/g, "") || null;
  const name = read("name");
  const message = read("message");
  if (!source || source.length > 250 || read("_gotcha") || name?.length > 120
      || (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
      || (phone && !/^\+?\d{7,15}$/.test(phone))) return null;

  if (source === "Careers" || data.has("resumeLink")) return null;
  const optedIn = read("updateEmails") === "Yes — occasional updates only (no daily emails)"
    || read("updateEmails") === "Yes";
  if (kind === "Subscription") {
    if (!email || !optedIn) return null;
    return { table: "subscriptions", row: { email: email.toLowerCase(), source, consent: true } };
  }
  if (kind === "Support") {
    const contact = read("contact");
    if (!contact) return null;
    return { table: "support_requests", row: {
      source, contact, requirement: read("requirement"), model: read("model"),
      location: read("location"), message,
    } };
  }

  if (!name || !phone || (optedIn && !email)) return null;
  const type = read("requirementType");
  const quantity = read("quantity");
  const frequency = read("supplyFrequency");
  const delivery = read("deliveryDate");
  if ((type && !["Bulk Order", "Regular Supply"].includes(type))
      || (quantity && (!/^[1-9]\d*$/.test(quantity) || Number(quantity) > 2147483647))
      || (type && !quantity)
      || (type === "Regular Supply" && !["Weekly", "Monthly", "Quarterly"].includes(frequency))
      || (delivery && type === "Bulk Order" && !validDate(delivery))) return null;

  const address = read("address"), area = read("area"), city = read("city"), pin = read("pincode");
  if (pin && !/^\d{6}$/.test(pin)) return null;
  const gps = read("shareCoordinates") === "yes";
  const lat = read("latitude"), lng = read("longitude"), accuracy = read("accuracy");
  if (gps && (!lat || !lng || !accuracy || ![lat,lng,accuracy].every(v => Number.isFinite(Number(v)))
      || Math.abs(Number(lat)) > 90 || Math.abs(Number(lng)) > 180 || Number(accuracy) < 0)) return null;

  // Only grant-listed customer fields are sent. Supabase owns IDs, timestamps and admin fields.
  const service = read("service");
  const row = {
    customer_name: name, company_name: read("company"), phone_no: phone, email,
    item_name: read("productName"), item_model: read("preselectedModel") || read("printerModels"),
    service_type: service || (kind === "Quick info" ? kind : null),
    requirement_type: type, quantity: quantity ? Number(quantity) : null,
    supply_frequency: type === "Regular Supply" ? frequency : null,
    delivery_date: type === "Bulk Order" ? delivery : null,
    address, area, city, pincode: pin,
    latitude: gps ? Number(lat) : null, longitude: gps ? Number(lng) : null,
    location_accuracy_m: gps ? Number(accuracy) : null,
    location_source: gps ? "GPS" : (address || area || city || pin ? "Manual" : null),
    message, source_page: source,
    preferred_callback_time: read("preferredCallbackTime") || read("callbackDay"),
    rental_tenure: service === "Printer Rental" ? read("rentalTenure") : null,
  };
  return optedIn
    ? { table: "rpc/subscribe_with_enquiry", row: { enquiry: row } }
    : { table: "website_enquiries", row };
}

const NON_HTML_ASSET_RE = /\.(?:json|webmanifest|xml|txt|js|mjs|cjs|css|map|ico|png|jpe?g|webp|avif|gif|svg|woff2?|ttf|eot|pdf|mp4|webm)$/i;

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/enquiry") {
      const response = await env.ASSETS.fetch(request);
      if (response.status === 404 && url.pathname !== "/"
          && (request.method === "GET" || request.method === "HEAD")) {
        const trimmed = url.pathname.replace(/\/+$/, "");
        if (trimmed && trimmed !== url.pathname) {
          const normalized = new URL(trimmed + url.search, url);
          const retry = await env.ASSETS.fetch(new Request(normalized, request));
          if (retry.status >= 300 && retry.status < 400) return retry;
          if (retry.status !== 404) return Response.redirect(normalized, 301);
        }
        if (NON_HTML_ASSET_RE.test(url.pathname) || url.pathname.startsWith("/_next/") || url.pathname.startsWith("/.well-known/")) {
          return response;
        }
        return Response.redirect(new URL("/", url), 302);
      }
      return response;
    }
    const fail = status => Response.json({ ok: false }, { status });
    if (request.method !== "POST") return fail(405);
    if (request.headers.get("Origin") !== url.origin) return fail(403);
    if (!request.headers.has("Content-Length") || Number(request.headers.get("Content-Length")) > 65536) return fail(413);
    if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) return fail(503);
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip && env.ENQUIRY_LIMIT && !(await env.ENQUIRY_LIMIT.limit({ key: ip })).success) return fail(429);
    let data;
    try {
      data = await request.formData();
    } catch {
      return fail(400);
    }
    if ([...data.values()].some(value => typeof value !== "string")) return fail(422);
    const entry = parseEnquiry(data);
    if (!entry) return fail(422);
    try {
      const response = await fetch(new URL("/rest/v1/" + entry.table, env.SUPABASE_URL), {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(entry.row),
        signal: AbortSignal.timeout(15000),
      });
      const expected = entry.table === "rpc/subscribe_with_enquiry" ? 204 : 201;
      // Repeat subscriptions have the same public response as first-time opt-ins.
      const duplicate = entry.table === "subscriptions" && response.status === 409
        && (await response.json()).code === "23505";
      if (!duplicate && response.status !== expected) {
        console.error("Website enquiry insert failed", response.status);
        return fail(502);
      }
      return Response.json({ ok: true }, { status: 201 });
    } catch {
      return fail(502);
    }
  },
};
export default worker;
