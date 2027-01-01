import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3100';
const canonicalOrigin = process.env.NEXT_PUBLIC_SITE_URL || 'https://ashmitienterprise.com';

const redirects = JSON.parse(await readFile(new URL('../redirects.json', import.meta.url), 'utf8'));
assert.ok(redirects.length >= 12, `Expected at least 12 redirect rules, found ${redirects.length}`);

for (const rule of redirects) {
  assert.ok(!redirects.some((other) => other.source === rule.destination), `Redirect chain detected at ${rule.destination}`);
  for (const suffix of ['', '?utm_source=redirect-check&quote=toner']) {
    const response = await fetch(base + rule.source + suffix, { redirect: 'manual' });
    assert.ok(
      response.status === 301 || response.status === 308,
      `${rule.source}: expected permanent 301/308, got ${response.status}`
    );
    const target = new URL(response.headers.get('location'), base);
    assert.equal(target.pathname, rule.destination, `${rule.source}: destination mismatch`);
    assert.equal(target.search, suffix, `${rule.source}: query string not preserved`);
    const destination = await fetch(base + target.pathname + target.search, { redirect: 'manual' });
    assert.equal(destination.status, 200, `${rule.destination}: destination must return 200`);
  }
  const slash = await fetch(base + rule.source + '/');
  assert.equal(slash.status, 200, `${rule.source}/: expected final 200`);
  assert.equal(new URL(slash.url).pathname, rule.destination, `${rule.source}/: expected ${rule.destination}`);
}
console.log(`PASS ${redirects.length} permanent redirects verified (query retention + zero chains)`);

const homeRes = await fetch(base + '/');
assert.equal(homeRes.headers.get('x-content-type-options'), 'nosniff', 'Missing X-Content-Type-Options header');
assert.equal(homeRes.headers.get('x-frame-options'), 'SAMEORIGIN', 'Missing X-Frame-Options header');
assert.ok(homeRes.headers.get('strict-transport-security'), 'Missing HSTS header');

const sitemapResponse = await fetch(base + '/sitemap.xml');
assert.equal(sitemapResponse.status, 200, '/sitemap.xml must return 200');
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.ok(urls.length >= 22, `Expected >= 22 sitemap URLs, found ${urls.length}`);
assert.equal(new Set(urls).size, urls.length, 'Duplicate URLs in sitemap.xml');

const requiredServiceRoutes = [
  '/services',
  '/services/remanufactured-cartridge',
  '/services/bulk-toner-supplier',
  '/services/printer-rental',
  '/services/printer-repair',
  '/services/printer-amc',
  '/services/laptop-rental',
  '/services/refurbished-products',
  '/services/printer-it-equipment',
];

const sitemapPaths = new Set(urls.map((u) => new URL(u).pathname));
for (const route of requiredServiceRoutes) {
  assert.ok(sitemapPaths.has(route), `Missing commercial route in sitemap.xml: ${route}`);
}

const pages = new Map();
for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, new URL(canonicalOrigin).origin, `Wrong origin in sitemap: ${url}`);
  assert.ok(!redirects.some((rule) => rule.source === parsed.pathname), `Legacy redirect URL in sitemap: ${parsed.pathname}`);
  const response = await fetch(base + parsed.pathname, { redirect: 'manual' });
  assert.equal(response.status, 200, `${parsed.pathname}: expected 200, got ${response.status}`);
  const html = await response.text();
  pages.set(parsed.pathname, html);

  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/);
  assert.ok(canonical, `Missing canonical link on ${parsed.pathname}`);
  assert.equal(new URL(canonical[1]).href, new URL(url).href, `Canonical mismatch on ${parsed.pathname}`);

  const desc = html.match(/<meta name="description" content="([^"]+)"/);
  assert.ok(desc && desc[1].length >= 50, `Missing or too-short meta description on ${parsed.pathname}`);

  const title = html.match(/<title>(.*?)<\/title>/)?.[1] || '';
  assert.ok(title.length >= 20, `Missing or too-short title on ${parsed.pathname}`);
  assert.ok(!title.includes('…') && !title.includes('...'), `Truncated ellipsis title on ${parsed.pathname}: ${title}`);

  const h1Count = [...html.matchAll(/<h1(?:\s|>)/g)].length;
  assert.equal(h1Count, 1, `Expected exactly 1 <h1> on ${parsed.pathname}, found ${h1Count}`);

  assert.ok(!html.includes('ISO Certified') && !html.includes('ISO 9001:2015 Certified'), `Unverified ISO claim on ${parsed.pathname}`);

  const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(jsonLdMatches.length >= 1, `Missing JSON-LD on ${parsed.pathname}`);
  for (const match of jsonLdMatches) {
    JSON.parse(match[1]);
  }
}

const titles = [...pages.values()].map((html) => html.match(/<title>(.*?)<\/title>/)?.[1]);
assert.equal(new Set(titles).size, urls.length, 'Duplicate <title> tags detected across pages');

assert.ok(
  pages.get('/').match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] === 'Rent Printers, Recycle Toner Cartridges &amp; Get IT Support in Vadodara',
  'Homepage primary H1 missing in SSR HTML'
);

const robots = await (await fetch(base + '/robots.txt')).text();
assert.ok(robots.includes('Allow: /'), 'robots.txt missing Allow: /');
assert.ok(robots.includes(new URL('/sitemap.xml', canonicalOrigin).href), 'robots.txt missing sitemap URL');
assert.ok(!robots.includes('Host:'), 'robots.txt should not contain deprecated Host directive');

const checked = new Set();
for (const [path, html] of pages) {
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    assert.notEqual(href, '#', `Inert # link on ${path}`);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const target = new URL(href, base);
    if (target.pathname.startsWith('/_next/')) continue;
    if (!checked.has(target.pathname)) {
      const response = await fetch(base + target.pathname, { redirect: 'manual' });
      assert.equal(response.status, 200, `Broken internal link on ${path} -> ${href} (HTTP ${response.status})`);
      checked.add(target.pathname);
    }
    if (target.hash && pages.has(target.pathname)) {
      assert.ok(
        pages.get(target.pathname).includes(`id="${target.hash.slice(1)}"`),
        `Broken anchor link ${href} on ${path}`
      );
    }
  }
}

for (const path of ['/does-not-exist', '/services/service5', '/blog/999', '/blog/__proto__']) {
  const response = await fetch(base + path);
  assert.equal(response.status, 404, `Expected 404 for ${path}, got ${response.status}`);
}

console.log(
  `PASS ${urls.length} sitemap pages verified (titles, descriptions, canonicals, single H1, JSON-LD, internal links, headers, robots.txt & 404s)`
);
