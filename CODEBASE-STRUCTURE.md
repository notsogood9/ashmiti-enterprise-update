# Ashmiti Enterprise — Codebase Structure & Section Guide

This document maps every active route, UI section, shared module, and archived file in the Next.js App Router codebase.

---

## 1. High-Level Directory Map

```text
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root HTML shell, fonts, theme bootstrap, JSON-LD, global chrome
│   │   ├── globals.css             # Tailwind v4 theme variables, light/dark tokens, animations, mobile nav styles
│   │   ├── page.tsx                # Homepage route (/) -> renders src/app/pages/home.tsx
│   │   ├── not-found.tsx           # Global 404 fallback page
│   │   ├── manifest.ts             # PWA web app manifest
│   │   ├── robots.ts               # robots.txt rules
│   │   ├── sitemap.ts              # Dynamic XML sitemap generator
│   │   ├── pages/home.tsx          # Composes all homepage sections in render order
│   │   ├── componets/              # Reusable UI sections, navigation, modals, 3D models & Ash bot
│   │   ├── aboutus/page.tsx        # About Us route (/aboutus)
│   │   ├── services/               # Solutions overview (/services) + 4 detail pages + 4 legacy redirects
│   │   ├── blog/                   # Blog listing (/blog) + dynamic article pages (/blog/[id])
│   │   ├── careers/                # Careers route (/careers) + ApplicationForm
│   │   ├── contact/                # Contact route (/contact) + layout metadata
│   │   └── support/                # Help center static pages (/support/faq, /warranty, /returns)
│   └── lib/                        # Central data, business details, SEO helpers & Formspree submission
├── archive/unused-code/            # Preserved unused components excluded from builds/typecheck/lint
├── public/                         # Static images, logos, product cutouts, slider photography, llms.txt
├── scripts/                        # Verification scripts (site, production, enquiry, callback)
├── redirects.json                  # Permanent 301 redirects for legacy /services/service1..4 URLs
├── next.config.ts                  # Security headers, image formats, redirects
├── tsconfig.json                   # TypeScript config (excludes archive/)
└── eslint.config.mjs               # ESLint config (ignores archive/)
```

---

## 2. Global App Shell & Persistent Chrome

Rendered on **every route** by `src/app/layout.tsx`:

| Component / File | Role |
| --- | --- |
| `src/app/layout.tsx` | Loads Google fonts (`Instrument Serif` + `Geist`), injects pre-hydration dark-mode script & `Organization`/`LocalBusiness` JSON-LD, wraps `<Navbar />`, `<main>`, `<Footer />`, `<QuickInfoPopup />`, and `<MobileBottomNav />`. |
| `src/app/globals.css` | Defines `:root` (light) and `html.dark` (midnight slate + Ashmiti blue) tokens, responsive typography scale, card gradients, `.what-we-do-surface`, `.product-stage`, and `.mobile-bottom-nav` / `.mobile-bottom-solutions`. |
| `src/app/componets/Navbar.tsx` | Fixed top navigation bar with logo swap (light/dark/over-hero), desktop Solutions dropdown, night-mode toggle switch, Request Quote / Get Support CTAs, and tablet hamburger overlay (`hidden md:inline-flex`, hidden on mobile). |
| `src/app/componets/MobileBottomNav.tsx` | Mobile-only (`md:hidden`) floating opaque pill bottom navbar (`rounded-full`) with 6 tabs and an interactive upward-opening **Solutions** popover menu. |
| `src/app/componets/QuickInfoPopup.tsx` | Vertical stack of 3 floating spherical buttons (**Ash**, **Wasup**, **Notifications**) with hover slide-in labels, plus the Quick Info / Latest Updates `<dialog>` modal. |
| `src/app/componets/SupportBot.tsx` | **Ash** — compact Help Center assistant with question-mark avatar, interactive FAQs, Help Center links, smart blog-guide recommendations, and a 4-step automated requirement intake form. |
| `src/app/componets/Footer.tsx` | 4-column dark footer with company contact numbers, Google Maps/Review links, Quick Links, Services, Support links, Vadodara/Gujarat service-area strip, and visiting hours. |

---

## 3. Page-by-Page Section Breakdown

### A. Homepage (`/` — `src/app/page.tsx` → `src/app/pages/home.tsx`)
Rendered top-to-bottom (all sections below Hero are wrapped in `ScrollReveal.tsx`):

1. **`Hero` (`hero.tsx`)** — Full-bleed auto-playing 4-slide hero with swipe support, dimmed mobile overlays, eyebrow/heading/subtitle, primary link + `EnquiryDialog` quote modal trigger, and slide progress bar.
2. **`HomeWhatWeDo` (`HomeWhatWeDo.tsx`)** — Soft mint/light-gradient editorial overview (`.what-we-do-surface`) with an animated SVG laser printer illustration and 3 value pillars.
3. **`Stats` (`stats.tsx`)** — 4-column highlight band (`24+` Years of Excellence, `10+` Team Members, `1000+` Service Clients, `5+` States Served).
4. **`ServicesOverview` (`service.tsx`)** — Core solutions showcase featuring interactive 3D/visual service models (`ServiceModel.tsx`, `CartridgeModel.tsx`, `OfficeModels.tsx`, `CartridgeModel.module.css`).
5. **`FeaturedProducts` (`featured.tsx`)** — Rental & supply plan cards (`PlanCard.tsx`, `featured.module.css`).
6. **`AboutUs` (`about.tsx`)** — Homepage company introduction bridging to `/aboutus`.
7. **`Industries` (`industries.tsx`)** — Sectors served across Vadodara, GIDC estates, and Gujarat.
8. **`GoogleReviewsSection` (`GoogleReviewsSection.tsx`)** — Customer reviews & Google Business rating link (`GoogleBrandIcons.tsx`).
9. **`HomeClienteleMarquee` (`HomeClienteleMarquee.tsx`)** — Continuous dual-row client logo marquee.
10. **`Blogs` (`blogs.tsx`)** — Featured recent blog posts pulled from `src/lib/blog-posts.ts`.
11. **`CTA` (`cta.tsx`)** — Closing call-to-action band before the footer.

### B. Solutions & Service Detail Pages (`/services/*`)
- **`/services` (`src/app/services/page.tsx`)** renders in order:
  1. `ServiceHero` (`serviceHero.tsx`)
  2. `ServicesOverview` (`servicesOverview.tsx`)
  3. Inline **Corporate & Bulk Supply** section (`#products`)
  4. `CartridgeServices` (`cartridgeServices.tsx`) — uses `ProductImage.tsx` & `ProductEnquiryModal.tsx`
  5. `PrinterServices` (`printerServices.tsx`) — uses `ProductImage.tsx` & `ProductEnquiryModal.tsx`
  6. `ComputerLaptopServices` (`computerLaptopServices.tsx`)
  7. `ServiceCTA` (`serviceCTA.tsx`) — uses `becomeClientModal.tsx`
- **4 Dedicated Service Detail Routes**:
  - `/services/remanufactured-cartridge` (`page.tsx`)
  - `/services/printer-it-equipment` (`page.tsx`)
  - `/services/refurbished-products` (`page.tsx`)
  - `/services/printer-amc` (`page.tsx`)
  - Each composes `OfferingHero.tsx` (with `serviceHeroCTA.tsx`), `ServiceDetails.tsx` (driven by `src/lib/service-details.ts`), optional catalog sections, and `ServiceCTA.tsx`.
- **4 Legacy Redirect Routes** (`service1`–`service4`): `permanentRedirect(...)` fallbacks paired with `redirects.json` to preserve old URLs.

### C. About Us (`/aboutus` — `src/app/aboutus/page.tsx`)
Rendered top-to-bottom:
1. `AboutHero` (`aboutHero.tsx`) — includes `SocialLinks.tsx`
2. Inline **Credentials Strip** (GST, MSME, GeM, BITA, Gujarat Govt.)
3. Inline **Proprietor Story** + `CartridgeTestingProcess` (`CartridgeTestingProcess.tsx`)
4. Inline **5 Real Office & Facility Photos**
5. `TimelineSection` (`timelineSection.tsx`)
6. `TeamSection` (`teamSection.tsx`)
7. `ServiceAreas` (`serviceAreas.tsx`)
8. `ClienteleSection` (`clienteleSection.tsx`)
9. `OurPromises` (`ourPromises.tsx`)
10. `AddressLocation` (`addressLocation.tsx`) — includes `GoogleBrandIcons.tsx`
11. `TestimonialSection` (`testimonialSection.tsx`)

### D. Blog (`/blog` & `/blog/[id]`)
- `src/app/blog/layout.tsx` & `blog.module.css` — Blog layout wrapper and typography styles.
- `src/app/blog/page.tsx` → `BlogList.tsx` + `BlogCard.tsx` — Category-filterable listing of all 12 guides from `src/lib/blog-posts.ts`.
- `src/app/blog/[id]/page.tsx` + `ShareButtons.tsx` + `not-found.tsx` — Static article pages with structured sections, steps, tips, and related posts.

### E. Careers (`/careers`)
- `src/app/careers/page.tsx` — Header, open-positions count badge, and `JobPosting` JSON-LD schema.
- `src/app/careers/ApplicationForm.tsx` — Interactive job opening cards (including **Tally Accountant** linked to Indeed) + Google Drive/Docs résumé validation & Formspree application form.

### F. Contact & Support (`/contact`, `/support/*`)
- `src/app/contact/page.tsx` + `layout.tsx` — Contact cards, phone lines (Sales, Tech Support, Bulk Enquiry), Google Maps/Reviews links, `SocialLinks.tsx`, and `EnquiryForm.tsx`.
- `src/app/support/faq/page.tsx` — 6 official service FAQs + `FAQPage` JSON-LD.
- `src/app/support/warranty/page.tsx` — Warranty coverage & terms.
- `src/app/support/returns/page.tsx` — Returns & replacement policy.

---

## 4. Shared Library Modules (`src/lib/`)

| Module | Responsibility |
| --- | --- |
| `src/lib/business.ts` | Single source of truth for phone numbers, WhatsApp helpers, emails, Vadodara address, hours, service areas, Formspree endpoint, Google Maps/Review URLs, and social links. |
| `src/lib/blog-posts.ts` | Full content store for all 12 blog/guide articles + `findPost(id)` helper (also consumed by Ash Help Bot). |
| `src/lib/service-details.ts` | Structured content data for the 4 `/services/*` detail pages. |
| `src/lib/seo.ts` | `siteUrl`, `absoluteUrl`, `pageMetadata`, and safe `jsonLd` serializer. |
| `src/lib/submit-enquiry.ts` | Shared Formspree POST helper with timeout and error handling. |
| `src/lib/callback.ts` | Callback request helper utilities. |

---

## 5. Unused Code & Cleanup Audit

### Archived & Removed from Active `src/`
Moved to `archive/unused-code/` (excluded from `tsconfig.json` and `eslint.config.mjs`) so they are preserved for future reuse without cluttering `src/`:
- `archive/unused-code/missionVision.tsx` (was `src/app/componets/missionVision.tsx`)
- `archive/unused-code/whatWeDo.tsx` (was `src/app/componets/whatWeDo.tsx`)

### Optional Future Cleanup Note
- `leaflet`, `react-leaflet`, and `@types/leaflet` in `package.json` have zero imports in `src/` (maps currently link out to Google Maps directly). They can be uninstalled later if you do not plan to embed an interactive Leaflet map.
