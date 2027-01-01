export async function submitEnquiry(data: FormData, request: typeof fetch = fetch) {
  const response = await request("/api/enquiry", {
    method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("Your enquiry was not accepted. Please try again or contact us by phone or email.");
  const result: { ok?: boolean; errors?: unknown[] } = await response.json();
  if (result.ok !== true || result.errors?.length) throw new Error("We could not confirm your enquiry. Please contact us by phone or email.");
}
