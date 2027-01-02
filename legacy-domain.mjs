import redirectRules from "./public/_redirects";
import sitemap from "./out/sitemap.xml";

const origin = "https://ashmitienterprise.com";
const paths = new Set([
  "/robots.txt", "/sitemap.xml", "/manifest.webmanifest",
  "/favicon.ico", "/icon.svg", "/icon-light.svg", "/icon-dark.svg",
  "/apple-icon.png", "/icon-48.png", "/icon-192.png", "/icon-512.png",
]);
for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(location);
  if (url.origin !== origin) throw new Error("Build the sitemap with NEXT_PUBLIC_SITE_URL=" + origin);
  paths.add(url.pathname);
}
if (!paths.has("/")) throw new Error("Missing homepage in the production sitemap");

const aliases = new Map();
for (const line of redirectRules.split(/\r?\n/)) {
  const [source, target, status] = line.trim().split(/\s+/);
  if (status === "301" && paths.has(target)) aliases.set(source, target);
}

const legacyWorker = {
  fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "").replace(/\/index\.html$/, "").replace(/\.html$/, "") || "/";
    const target = aliases.get(path) ?? path;
    if (!paths.has(target)) return Response.redirect(origin + "/", 301);
    return Response.redirect(origin + target + url.search, 301);
  },
};

export default legacyWorker;
