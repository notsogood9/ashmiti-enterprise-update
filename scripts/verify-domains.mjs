import assert from "node:assert/strict";
import { Resolver } from "node:dns/promises";
import http from "node:http";
import https from "node:https";
import { readFile } from "node:fs/promises";

const PRIMARY_HOST = "ashmitienterprise.com";
const PRIMARY_ORIGIN = `https://${PRIMARY_HOST}`;
const LEGACY_HOST = "ashmitirefilling.com";
const PRIMARY_UNKNOWN_STATUS = Number(process.env.PRIMARY_UNKNOWN_STATUS || 302);

const publicResolver = new Resolver();
publicResolver.setServers(["1.1.1.1", "8.8.8.8"]);
const resolvedIps = new Map();
const fallbackNoted = new Set();

async function resolvePublicIp(hostname) {
  if (!resolvedIps.has(hostname)) {
    const ips = await publicResolver.resolve4(hostname);
    if (!ips.length) throw new Error(`No public A record found for ${hostname}`);
    resolvedIps.set(hostname, ips[0]);
  }
  return resolvedIps.get(hostname);
}

function requestWithIp(urlStr, ip, method) {
  const u = new URL(urlStr);
  const lib = u.protocol === "https:" ? https : http;
  return new Promise((resolve, reject) => {
    const req = lib.request(
      {
        host: ip,
        port: u.port || (u.protocol === "https:" ? 443 : 80),
        path: u.pathname + u.search,
        method,
        servername: u.protocol === "https:" ? u.hostname : undefined,
        headers: { Host: u.host },
        timeout: 10000,
      },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location || null });
      }
    );
    req.on("timeout", () => req.destroy(new Error(`Timeout probing ${urlStr}`)));
    req.on("error", reject);
    req.end();
  });
}

async function probe(urlStr, method = "HEAD") {
  const u = new URL(urlStr);
  if (resolvedIps.has(u.hostname)) {
    return requestWithIp(urlStr, resolvedIps.get(u.hostname), method);
  }
  try {
    const res = await fetch(urlStr, { method, redirect: "manual" });
    return { status: res.status, location: res.headers.get("location") };
  } catch (err) {
    const ip = await resolvePublicIp(u.hostname);
    if (!fallbackNoted.has(u.hostname)) {
      fallbackNoted.add(u.hostname);
      console.log(`  [info] Local OS DNS failed for ${u.hostname}; using public DNS (1.1.1.1 -> ${ip}). Run 'ipconfig /flushdns' locally.`);
    }
    return requestWithIp(urlStr, ip, method);
  }
}

async function runBatch(items, concurrency, fn) {
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const current = items[index++];
      await fn(current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
}

function parseRedirects(text) {
  const rules = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [source, destination, status] = line.split(/\s+/);
    if (source && destination && status === "301") {
      rules.push({ source, destination });
    }
  }
  return rules;
}

async function main() {
  const redirectsText = await readFile(new URL("../public/_redirects", import.meta.url), "utf8");
  const aliases = parseRedirects(redirectsText);
  assert.ok(aliases.length >= 12, `Expected at least 12 redirect rules in public/_redirects, got ${aliases.length}`);

  console.log("=== 1. Primary canonical & protocol redirects ===");
  await runBatch(
    [
      [`http://${PRIMARY_HOST}/`, `${PRIMARY_ORIGIN}/`],
      [`http://www.${PRIMARY_HOST}/`, `${PRIMARY_ORIGIN}/`],
      [`https://www.${PRIMARY_HOST}/`, `${PRIMARY_ORIGIN}/`],
      [`https://www.${PRIMARY_HOST}/services/printer-amc?foo=bar`, `${PRIMARY_ORIGIN}/services/printer-amc?foo=bar`],
      [`http://www.${PRIMARY_HOST}/services/printer-amc?foo=bar`, `${PRIMARY_ORIGIN}/services/printer-amc?foo=bar`],
    ],
    5,
    async ([url, expectedLocation]) => {
      const { status, location } = await probe(url);
      assert.equal(status, 301, `${url}: expected 301, got ${status}`);
      assert.equal(location, expectedLocation, `${url}: location mismatch`);
    }
  );
  console.log("PASS primary HTTP/www canonical redirects");

  console.log("\n=== 2. Primary sitemap, robots.txt, and /api/enquiry ===");
  const robots = await fetch(`${PRIMARY_ORIGIN}/robots.txt`);
  assert.equal(robots.status, 200, "robots.txt must return 200");
  assert.ok((await robots.text()).includes(`${PRIMARY_ORIGIN}/sitemap.xml`), "robots.txt missing sitemap URL");

  const sitemapRes = await fetch(`${PRIMARY_ORIGIN}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200, "sitemap.xml must return 200");
  const sitemapXml = await sitemapRes.text();
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length >= 30, `Expected >= 30 sitemap URLs, found ${locs.length}`);

  await runBatch(locs, 8, async (loc) => {
    const parsed = new URL(loc);
    assert.equal(parsed.origin, PRIMARY_ORIGIN, `Unexpected sitemap origin: ${loc}`);
    const { status } = await probe(loc);
    assert.equal(status, 200, `Primary sitemap URL failed: ${loc} (${status})`);
  });

  const enquiryGet = await probe(`${PRIMARY_ORIGIN}/api/enquiry`, "GET");
  assert.equal(enquiryGet.status, 405, `GET /api/enquiry expected 405, got ${enquiryGet.status}`);

  const manifestRes = await fetch(`${PRIMARY_ORIGIN}/manifest.webmanifest`);
  assert.equal(manifestRes.status, 200, "manifest.webmanifest must return 200");
  const manifestJson = await manifestRes.json();
  assert.equal(manifestJson.name, "Ashmiti Enterprise", "manifest.webmanifest invalid name");

  const missingJson = await probe(`${PRIMARY_ORIGIN}/non-existent-file.json`);
  assert.equal(missingJson.status, 404, `Missing .json asset must return 404, got ${missingJson.status}`);

  for (const iconPath of ["/favicon.ico", "/icon-48.png", "/icon-192.png", "/icon-512.png", "/apple-icon.png", "/icon-light.svg", "/icon-dark.svg"]) {
    const iconRes = await probe(`${PRIMARY_ORIGIN}${iconPath}`);
    assert.equal(iconRes.status, 200, `Icon ${iconPath} must return 200, got ${iconRes.status}`);
  }
  console.log(`PASS all ${locs.length} primary sitemap URLs (200), robots.txt, manifest JSON, icons, and /api/enquiry (405)`);

  console.log("\n=== 3. Primary aliases (with & without trailing slash + query string) ===");
  const aliasCases = aliases.flatMap(({ source, destination }) => [
    { candidate: source, destination, qs: "" },
    { candidate: `${source}/`, destination, qs: "" },
    { candidate: `${source}?utm_source=verify`, destination, qs: "?utm_source=verify" },
    { candidate: `${source}/?utm_source=verify`, destination, qs: "?utm_source=verify" },
  ]);

  await runBatch(aliasCases, 8, async ({ candidate, destination, qs }) => {
    const { status, location } = await probe(`${PRIMARY_ORIGIN}${candidate}`);
    assert.equal(status, 301, `Primary ${candidate}: expected 301, got ${status} (location=${location})`);
    const resolved = new URL(location, PRIMARY_ORIGIN);
    assert.equal(resolved.pathname, destination, `Primary ${candidate}: destination mismatch (${location})`);
    assert.equal(resolved.search, qs, `Primary ${candidate}: query string mismatch (${location})`);
  });
  console.log(`PASS all ${aliases.length} primary aliases (exact, trailing-slash, and query-preserving 301s)`);

  console.log("\n=== 4. Primary unknown paths -> homepage ===");
  await runBatch(["/does-not-exist", "/does-not-exist/", "/services/service5", "/blog/999"], 4, async (path) => {
    const { status, location } = await probe(`${PRIMARY_ORIGIN}${path}`);
    assert.equal(status, PRIMARY_UNKNOWN_STATUS, `Primary unknown ${path}: expected ${PRIMARY_UNKNOWN_STATUS}, got ${status}`);
    assert.equal(location, `${PRIMARY_ORIGIN}/`, `Primary unknown ${path}: expected ${PRIMARY_ORIGIN}/, got ${location}`);
  });
  console.log(`PASS primary unknown paths redirect (${PRIMARY_UNKNOWN_STATUS}) to ${PRIMARY_ORIGIN}/`);

  console.log("\n=== 5. Legacy domain (ashmitirefilling.com & www) permanent 301 redirects ===");
  await runBatch(
    [
      `http://${LEGACY_HOST}/`,
      `https://${LEGACY_HOST}/`,
      `http://www.${LEGACY_HOST}/`,
      `https://www.${LEGACY_HOST}/`,
    ],
    4,
    async (url) => {
      const { status, location } = await probe(url);
      assert.equal(status, 301, `${url}: expected 301, got ${status}`);
      assert.equal(location, `${PRIMARY_ORIGIN}/`, `${url}: expected ${PRIMARY_ORIGIN}/, got ${location}`);
    }
  );

  await runBatch(locs, 8, async (loc) => {
    const path = new URL(loc).pathname;
    const { status, location } = await probe(`https://${LEGACY_HOST}${path}`);
    assert.equal(status, 301, `Legacy ${path}: expected 301, got ${status}`);
    assert.equal(location, `${PRIMARY_ORIGIN}${path}`, `Legacy ${path}: expected ${PRIMARY_ORIGIN}${path}, got ${location}`);
  });

  await runBatch(aliasCases, 8, async ({ candidate, destination, qs }) => {
    const { status, location } = await probe(`https://${LEGACY_HOST}${candidate}`);
    assert.equal(status, 301, `Legacy ${candidate}: expected 301, got ${status}`);
    assert.equal(location, `${PRIMARY_ORIGIN}${destination}${qs}`, `Legacy ${candidate}: location mismatch (${location})`);
  });

  await runBatch(["/does-not-exist", "/does-not-exist/", "/services/service5", "/api/enquiry"], 4, async (path) => {
    const { status, location } = await probe(`https://${LEGACY_HOST}${path}`);
    assert.equal(status, 301, `Legacy unknown ${path}: expected 301, got ${status}`);
    assert.equal(location, `${PRIMARY_ORIGIN}/`, `Legacy unknown ${path}: expected ${PRIMARY_ORIGIN}/, got ${location}`);
  });
  console.log(`PASS all legacy domain checks (apex/www, HTTP/HTTPS, ${locs.length} sitemap routes, ${aliases.length} aliases, unknown -> 301 homepage)`);
  console.log("\nALL LIVE DOMAIN & ROUTING CHECKS PASSED");
}

main().catch((err) => {
  console.error("\nLIVE DOMAIN VERIFICATION FAILED:", err.message || err);
  process.exit(1);
});
