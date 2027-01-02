# Domain Routing Modification & Setup Guide — 2 January 2027

This document records the live two-domain Cloudflare setup, the routing modifications made on **2 January 2027**, and the exact checklist to follow when building and deploying future website versions.

---

## 1. Live Domain Architecture

| Role | Hostnames | Cloudflare Worker | Config File | Entrypoint |
| --- | --- | --- | --- | --- |
| **Primary Website** | `ashmitienterprise.com`, `www.ashmitienterprise.com` | `ashmiti` | `wrangler.jsonc` | `worker.mjs` + `./out` static assets |
| **Legacy Redirect Domain** | `ashmitirefilling.com`, `www.ashmitirefilling.com` | `ashmiti-legacy-domain` | `wrangler.legacy.jsonc` | `legacy-domain.mjs` |

### DNS & Mail (Cloudflare Account: `Info@ashmitienterprise.com's Account`)
- **Nameservers (both zones)**: `ruben.ns.cloudflare.com`, `jamie.ns.cloudflare.com`
- **Mail (preserved on both zones)**:
  - `ashmitienterprise.com` -> `ashmitienterprise-com.mail.protection.outlook.com`
  - `ashmitirefilling.com` -> `ashmitirefilling-com.mail.protection.outlook.com`

---

## 2. Routing Behavior (Both Domains)

### Primary Domain (`ashmitienterprise.com`)
- `http://ashmitienterprise.com/*`, `http://www.ashmitienterprise.com/*`, and `https://www.ashmitienterprise.com/*` -> **`301 Moved Permanently`** to `https://ashmitienterprise.com/*` (preserving path and query string).
- All 30 `sitemap.xml` pages, `/robots.txt`, and `/sitemap.xml` -> **`200 OK`** with security and HSTS headers (`public/_headers`).
- All 12 legacy aliases in `public/_redirects` (both `/alias` and `/alias/`, with query strings preserved) -> **`301 Moved Permanently`** to their mapped destination.
- `/api/enquiry` -> `POST` handled by `worker.mjs` (rate-limited, validated, forwarded to Supabase); `GET`/`HEAD` returns **`405 Method Not Allowed`**.
- **Unknown / missing pages** (non-root `GET`/`HEAD` returning `404` after trailing-slash normalization) -> **`302 Found`** to `https://ashmitienterprise.com/`.
  - *Note*: `302` is intentionally kept right now so browsers and search engines do not permanently cache a redirect for URLs that may be added in future versions.

### Legacy Domain (`ashmitirefilling.com` & `www.ashmitirefilling.com`)
- `http://` and `https://` on both apex and `www` -> **`301 Moved Permanently`** directly to `https://ashmitienterprise.com` in a single hop.
- Any path matching the production `out/sitemap.xml` (30 URLs) or system files (`/robots.txt`, `/sitemap.xml`, icons, manifest) -> **`301`** to `https://ashmitienterprise.com<path>` (preserving query string).
- Any path matching `public/_redirects` (12 aliases, with or without trailing slashes or `.html`) -> **`301`** to `https://ashmitienterprise.com<destination>` (preserving query string).
- **Unknown / missing pages** -> **`301 Moved Permanently`** to `https://ashmitienterprise.com/`.
- Non-`GET`/`HEAD` requests -> **`405 Method Not Allowed`** (`Allow: GET, HEAD`).

---

## 3. Modifications Made on 2 January 2027

1. **Fixed trailing-slash legacy alias redirects on `ashmitienterprise.com` (`worker.mjs`)**
   - **Previous issue**: Cloudflare Assets `_redirects` matches exact paths only, so trailing-slash alias requests like `https://ashmitienterprise.com/services/service4/` returned `404` and were caught by `worker.mjs` as a `302` to `/` instead of `301` to `/services/printer-amc`.
   - **Fix**: In `worker.mjs`, when `env.ASSETS.fetch(request)` returns `404` for a `GET`/`HEAD` request with trailing slashes, strip trailing slashes and retry `env.ASSETS.fetch` for the normalized URL (preserving `url.search`). Return any matching `3xx` redirect directly, redirect `301` to the canonical non-trailing-slash URL if it exists, or fall back to `302` -> `https://ashmitienterprise.com/` if truly missing.
2. **Added automated live dual-domain routing verifier (`scripts/verify-domains.mjs` + `npm run verify:domains`)**
   - Verifies HTTP/HTTPS/`www` canonical redirects, all 30 sitemap URLs, all 12 aliases (with/without trailing slashes and query strings), `/robots.txt`, `/sitemap.xml`, `/api/enquiry`, and unknown-page homepage redirects across both live domains.

---

## 4. Setup & Deployment Checklist for Future Versions

Whenever you build a new website version (adding/renaming pages, changing redirects, or updating the design):

### Step 1 — Update Redirects (if any URLs changed or were removed)
- Add old-to-new `301` rules to `public/_redirects` (one per line: `/old-path /new-path 301`).
- Both Workers read `public/_redirects` (`worker.mjs` via Cloudflare Assets, `legacy-domain.mjs` via direct text import).

### Step 2 — Build Static Export with Canonical Origin
From the repository root in PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://ashmitienterprise.com'
npm run lint
npm run typecheck
npm run test:enquiry
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
```

### Step 3 — Deploy Primary Website Worker
```powershell
npx wrangler deploy
```

### Step 4 — Redeploy Legacy Domain Worker (REQUIRED whenever `sitemap.xml` or `public/_redirects` changes)
`legacy-domain.mjs` bundles `out/sitemap.xml` and `public/_redirects` at deploy time. Always redeploy it after adding/removing pages or aliases:

```powershell
npx wrangler deploy --config wrangler.legacy.jsonc
```

### Step 5 — Verify Both Live Domains
```powershell
npm run verify:domains
```

### Future Consideration: Switching Primary Unknown-Page Status (`302` -> `301` or `404`)
- Currently `worker.mjs` uses `Response.redirect(new URL("/", url), 302)` for unknown pages on `ashmitienterprise.com`.
- If a future version switches this to `301` (or back to a true `404` page), update `worker.mjs`, redeploy `ashmiti`, and set `PRIMARY_UNKNOWN_STATUS` (or update `scripts/verify-domains.mjs`) accordingly.
- If local Windows DNS ever shows stale results right after a DNS change, run `ipconfig /flushdns` in an **Administrator** PowerShell/Command Prompt.

---

## 5. SEO & Ranking Protection Notes (`ashmitienterprise.com` vs `ashmitirefilling.com`)

- **Zero cannibalization from `ashmitirefilling.com`**:
  - Every URL on `ashmitirefilling.com` and `www.ashmitirefilling.com` returns a single-hop **`301 Moved Permanently`** to `https://ashmitienterprise.com`.
  - Zero references to `ashmitirefilling` remain in the built HTML, `sitemap.xml`, or `robots.txt` of `ashmitienterprise.com`.
  - **Owner action in Google Search Console**: Verify both properties, submit `https://ashmitienterprise.com/sitemap.xml`, and use **Settings -> Change of Address** on `ashmitirefilling.com` pointing to `ashmitienterprise.com` so Google transfers ranking signals cleanly and drops legacy URLs from the index.
- **Target keyword pages (`rental printer` & `toner cartridge`)**:
  - `/` — Title: `Printer Rental & Toner Refilling in Vadodara` | H1: `Printer Rental, Toner Cartridge Recycling & IT Services in Vadodara`
  - `/services/printer-rental` — Title: `Printer & Photocopier Rental in Vadodara | Ashmiti Enterprise` | H1: `Printer Rental in Vadodara`
  - `/services/remanufactured-cartridge` — Title: `Toner Cartridge Refilling in Vadodara | Ashmiti Enterprise` | H1: `Toner Cartridges & Refilling in Vadodara`
  - `/services/bulk-toner-supplier` — Title: `Bulk Toner Cartridge Supplier in Gujarat | B2B Compatible Cartridges | Ashmiti Enterprise`
  - `/cartridge-finder` — Title: `Toner Cartridge Compatibility Finder | Ashmiti Enterprise`
- **Optional hardening for next version**: `wrangler.jsonc` currently leaves `workers.dev` enabled (`https://ashmiti.plain-hat-0652.workers.dev/` returns `200 OK`, though canonical tags point to `https://ashmitienterprise.com`). Adding `"workers_dev": false` to `wrangler.jsonc` (matching `wrangler.legacy.jsonc`) eliminates any duplicate preview hostname.


---

## 6. Performance Benchmarks (v5.2 → Pre-Fix → Post-Fix Live, 2 January 2027)

### Additional Modifications Applied (2 January 2027)
1. **Google SERP Favicon & Brand Logo Update**:
   - Replaced `32×32`-only `src/app/favicon.ico` with multi-frame `public/favicon.ico` (`48×48` + `32×32`) and added `public/icon-48.png` (`48×48`).
   - Moved `apple-icon.png` and `icon.svg` to `public/` and removed Next.js auto-hashed icon files from `src/app/` so `<head>` emits only clean, unhashed icon URLs.
   - Updated `Organization.logo` in `src/app/layout.tsx` JSON-LD from `/hero.webp` to `/icon-512.png`.
2. **PageSpeed Insights Manifest JSON Error Fix**:
   - Root cause: `worker.mjs` redirected all `404`s (including `/manifest.json` and missing `.json` assets) to `/` (`<!DOCTYPE html>`), causing `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON`.
   - Fix: Added `/manifest.json /manifest.webmanifest 301` in `public/_redirects` and restricted `worker.mjs`'s `404 -> 302 /` redirect to page routes only (non-HTML asset extensions, `/_next/*`, and `/.well-known/*` now return true `404`).
3. **Edge Static Assets Speed Recovery & Duplicate Preview Removal**:
   - Updated `wrangler.jsonc` to `"run_worker_first": ["/api/*"]`, `"not_found_handling": "none"`, and `"workers_dev": false` (`ashmiti.plain-hat-0652.workers.dev` now returns `404`).
   - Deferred `GTM-P37PLTFM` in `src/app/layout.tsx` until first user interaction or `load` + `requestIdleCallback` (`2.5s` fallback).

### Live Lighthouse & Asset Comparison

| Route / Metric | v5.2 Baseline (Dec 27) | Jan 2 Pre-Fix (Live) | **Jan 2 Post-Fix (Live)** | Net Change (Pre → Post) |
| :--- | :---: | :---: | :---: | :--- |
| **`public/` Asset Footprint** | `3.16 MB` | `2.31 MB` | **`2.31 MB`** | **−26.9% vs v5.2** |
| **Brotli HTML (`/`)** | `32.0 KB` br | `31.4 KB` br | **`31.3 KB` br** | **−0.7 KB vs v5.2** |
| **Mobile `/`** | `99` (local) | `76` (`LCP 3.7s`, `TBT 390ms`) | **`85` (`LCP 2.5s`, `A11y 100`, `BP 100`, `SEO 100`, `CLS 0`)** | **+9 Perf, −1.2s LCP** |
| **Desktop `/`** | `100` (local) | `89` (`LCP 1.7s`) | **`89` (`LCP 1.5s`, `BP 100`, `SEO 100`, `CLS 0.001`)** | **−0.2s LCP** |
| **Mobile `/services/printer-rental`** | `100` (local) | `96` (`TBT 150ms`) | **`97` (`LCP 1.9s`, `TBT 120ms`, `A11y 100`, `BP 100`, `SEO 100`)** | **+1 Perf, −30ms TBT** |
| **Desktop `/services/printer-rental`** | `100` (local) | `98` (`TBT 90ms`) | **`95` (`TBT 0ms`, `A11y 100`, `BP 100`, `SEO 100`)** | **−90ms TBT** |
| **Mobile `/services/remanufactured-cartridge`** | `100` (local) | `71` (`LCP 4.1s`, `TBT 270ms`) | **`90` (`LCP 2.7s`, `TBT 160ms`, `A11y 100`, `BP 100`, `SEO 100`)** | **+19 Perf, −1.4s LCP, −110ms TBT** |
| **Desktop `/services/remanufactured-cartridge`** | `100` (local) | `95` (`TBT 0ms`) | **`98` (`LCP 0.8s`, `TBT 0ms`, `BP 100`, `SEO 100`)** | **+3 Perf** |
| **Mobile `/cartridge-finder`** | N/A | `97` (`TBT 160ms`) | **`95` (`LCP 2.0s`, `TBT 150ms`, `A11y 100`, `BP 100`, `SEO 100`)** | **−10ms TBT** |
| **Desktop `/cartridge-finder`** | N/A | `94` (`BP 96`) | **`93` (`TBT 0ms`, `A11y 100`, `BP 100`, `SEO 100`)** | **+4 BP (all 8 runs 100)** |
