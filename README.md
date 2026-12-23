# Ashmiti Enterprise Website

Production Next.js (App Router) + TypeScript + Tailwind CSS website for **Ashmiti Enterprise** (Vadodara, Gujarat — printing, remanufactured toner cartridges, printer rental, AMC, and IT equipment since 2002).

## Quick Start

```powershell
npm ci
Copy-Item .env.example .env.local
# Set NEXT_PUBLIC_SITE_URL to your public https:// domain before production builds
npm run dev
```

## Verification Commands

```powershell
npm run lint
npm run typecheck
npm run test:enquiry
node scripts/verify-callback.mjs
$env:NEXT_PUBLIC_SITE_URL="https://your-domain.com"; npm run build
```

## Project Architecture

### App Routes (`src/app/`)
- `/` (`page.tsx` → `pages/home.tsx`): Homepage with Hero, About, Stats, Offerings, Featured Products, Industries, Google Reviews (`GoogleReviewsSection`), Blogs, and CTA.
- `/aboutus`: About Us page with `AboutHero`, Credentials Strip (GST, MSME, BITA, Gujarat Govt.), Proprietor Story, `CartridgeTestingProcess` (4-step per-card animations), Facility Photos, `WhatWeDo`, `MissionVision` (Values + Mission/Vision), `TimelineSection`, `TeamSection`, `AddressLocation`, `ServiceAreas` (animated India map), `ClienteleSection`, and `TestimonialSection`.
- `/services`: Main Our Offerings directory + 4 detail pages (`remanufactured-cartridge`, `refurbished-products`, `printer-it-equipment`, `printer-amc`) sharing `OfferingHero` and `ServiceDetails`. Legacy `/services/service1`–`service4` permanently redirect (`308`) via `redirects.json`.
- `/careers`: Entry-level (`0–1 Year`) Vadodara job openings with `JobPosting` JSON-LD and `ApplicationForm`.
- `/contact`: Contact page with `ContactPage` JSON-LD, direct NAP/Maps/Review links, and structured `EnquiryForm`.
- `/blog` & `/blog/[id]`: Local printing & toner guides (`BlogPosting` JSON-LD).
- `/support/faq`, `/support/warranty`, `/support/returns`: Support pages (`FAQPage` JSON-LD on `/support/faq`).
- Technical SEO routes: `sitemap.ts`, `robots.ts`, `manifest.ts`.

### Shared Modules (`src/lib/`)
- `business.ts`: Single source of truth for NAP, Google Place ID, `mapUrl`, `reviewUrl`, `geo` coordinates, `vadodaraAreas`, hours, social links, and Formspree endpoint.
- `seo.ts`: Canonical `siteUrl`, `absoluteUrl`, `pageMetadata` (OpenGraph + Twitter cards), and safe `jsonLd` serializer.
- `callback.ts` & `submit-enquiry.ts`: IST callback slot scheduling and Formspree submission with validation/timeout handling.
- `blog-posts.ts` & `service-details.ts`: Structured article and service copy.

### Static Assets (`public/`)
- `public/aboutImages/`: Hero workstation photo, proprietor/facility photos, and styled `india-outline.svg`.
- `public/credentials/`: Official GST, MSME, BITA, and Gujarat Govt. symbols.
- `public/clients/`: Client logos (DMart, L&T, Sisecam, Torrent Power, ONGC, GAIL, Indian Oil, Essar, ITC Limited, IDMC Limited, EPFO, AMI).
- `public/printer/` & `public/cartdige/`: Product catalog imagery.

See [SETUP-AND-CHANGES.md](SETUP-AND-CHANGES.md) and [VERIFICATION.md](VERIFICATION.md) for deployment notes and historical checks.
