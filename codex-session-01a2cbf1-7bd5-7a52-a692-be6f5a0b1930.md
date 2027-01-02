# Codex conversation

## User

read and make a short summary of what improvements can be done into the website.

## Assistant

I’ll review the website’s pages and code, then summarize the improvements that would make the biggest difference for visitors.

## Activity

    $ Get-ChildItem -Name; rg --files -g "!node_modules" -g "!dist" | Select-Object -First 60
    .next
    .vscode
    archive
    md
    node_modules
    out
    pdf
    public
    scripts
    security-audit
    src
    .env.example
    .gitignore
    CODEBASE-STRUCTURE.md
    eslint.config.mjs
    FEATURED-IMAGES.md
    next-env.d.ts
    next.config.ts
    package-lock.json
    package.json
    postcss.config.mjs
    README.md
    redirects.json
    SETUP-AND-CHANGES.md
    tsconfig.json
    tsconfig.tsbuildinfo
    VERIFICATION.md
    wrangler.jsonc
    wrangler.jsonc
    VERIFICATION.md
    tsconfig.json
    src\lib\submit-enquiry.ts
    src\lib\service-details.ts
    src\lib\seo.ts
    src\lib\device.ts
    src\lib\callback.ts
    src\lib\business.ts
    src\lib\blog-posts.ts
    src\app\support\warranty\page.tsx
    src\app\support\returns\page.tsx
    src\app\support\faq\page.tsx
    src\app\sitemap.ts
    src\app\services\remanufactured-cartridge\page.tsx
    src\app\services\refurbished-products\page.tsx
    src\app\services\printer-repair\page.tsx
    src\app\services\printer-rental\page.tsx
    src\app\services\printer-it-equipment\page.tsx
    src\app\services\printer-amc\page.tsx
    src\app\services\page.tsx
    src\app\services\laptop-rental\page.tsx
    src\app\layout.tsx
    postcss.config.mjs
    src\app\aboutus\page.tsx
    src\app\contact\page.tsx
    package.json
    package-lock.json
    next.config.ts
    FEATURED-IMAGES.md
    eslint.config.mjs
    CODEBASE-STRUCTURE.md
    src\app\page.tsx
    src\app\not-found.tsx
    src\app\manifest.ts
    src\app\icon.svg
    src\app\globals.css
    src\app\favicon.ico
    .env.example
    redirects.json
    README.md
    SETUP-AND-CHANGES.md
    archive\unused-code\whatWeDo.tsx
    archive\unused-code\README.md
    archive\unused-code\missionVision.tsx
    src\app\contact\layout.tsx
    src\app\blog\[id]\ShareButtons.tsx
    src\app\pages\home.tsx
    src\app\blog\[id]\page.tsx
    src\app\blog\[id]\not-found.tsx
    src\app\blog\page.tsx
    src\app\blog\layout.tsx
    src\app\blog\BlogList.tsx
    src\app\robots.ts
    src\app\blog\BlogCard.tsx
    src\app\blog\blog.module.css
    src\app\apple-icon.png
    security-audit\before-2026-12-02.json
    security-audit\after-2026-12-02.json
    src\app\careers\ApplicationForm.tsx
    ✓ • 617ms

## Activity

    $ Get-Content src/app/pages/home.tsx -TotalCount 70; Get-Content src/lib/submit-enquiry.ts -TotalCount 60; rg --files src | Select-String 'components' | Select-Object -First 40
    import React from 'react'
    import Hero from '../componets/hero'
    import HomeWhatWeDo from '../componets/HomeWhatWeDo'
    import ServicesOverview from '../componets/service'
    import FeaturedProducts from '../componets/featured'
    import AboutUs from '../componets/about'
    import Stats from '../componets/stats'
    import Blogs from '../componets/blogs'
    import CTA from '../componets/cta'
    import Industries from '../componets/industries'
    import GoogleReviewsSection from '../componets/GoogleReviewsSection'
    import HomeClienteleMarquee from '../componets/HomeClienteleMarquee'
    import ScrollReveal from '../componets/ScrollReveal'
    
    const Home = () => {
      return (
        <div className='homepage w-full'>
          <Hero />
          <ScrollReveal><HomeWhatWeDo /></ScrollReveal>
          <ScrollReveal><Stats /></ScrollReveal>
          <ScrollReveal><ServicesOverview /></ScrollReveal>
          <ScrollReveal><FeaturedProducts /></ScrollReveal>
          <ScrollReveal><AboutUs /></ScrollReveal>
          <ScrollReveal><Industries /></ScrollReveal>
          <ScrollReveal><GoogleReviewsSection /></ScrollReveal>
          <ScrollReveal><HomeClienteleMarquee /></ScrollReveal>
          <ScrollReveal><Blogs /></ScrollReveal>
          <ScrollReveal><CTA /></ScrollReveal>
        </div>
      )
    }
    
    export default Home
    // Only resolve after the existing form service acknowledges receipt.
    export async function submitEnquiry(endpoint: string, data: FormData, request: typeof fetch = fetch) {
      const url = new URL(endpoint);
      if (url.protocol !== "https:" || url.hostname !== "formspree.io" || !/^\/f\/[a-zA-Z0-9]+$/.test(url.pathname)) {
        throw new Error("The enquiry service is unavailable. Please contact us by phone or email.");
      }
      const response = await request(url.toString(), {
        method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("Your enquiry was not accepted. Please try again or contact us by phone or email.");
      const result: { ok?: boolean; errors?: unknown[] } = await response.json();
      if (result.ok !== true || result.errors?.length) throw new Error("We could not confirm your enquiry. Please contact us by phone or email.");
    }
    ✓ • 326ms

## Activity

    $ rg -n 'href=|Quote|Enquir|₹|price|interval|Interval|<h1' src/app/componets/hero.tsx src/app/componets/featured.tsx 2>$null; rg -n '₹|pricing|cost' src/lib/service-details.ts | Select-Object -First 8; rg -n 'required|placeholder' src/app/contact/page.tsx | Select-Object -First 16
    src/app/componets/featured.tsx:13:      price: "Pricing by cartridge model",
    src/app/componets/featured.tsx:20:      description: "Rent a printer or copier without paying the full purchase price upfront. Choose a monthly plan based on how much your office prints.",
    src/app/componets/featured.tsx:24:      price: "Monthly rental plans",
    src/app/componets/featured.tsx:35:      price: "Quotes based on configuration and quantity",
    src/app/componets/hero.tsx:10:const EnquiryDialog = dynamic(() => import("./EnquiryDialog"), { ssr: false });
    src/app/componets/hero.tsx:22:    secondary: { label: "Get a Quote", href: "/contact" },
    src/app/componets/hero.tsx:33:    secondary: { label: "Get a Quote", href: "/contact" },
    src/app/componets/hero.tsx:44:    secondary: { label: "Get a Quote", href: "/contact" },
    src/app/componets/hero.tsx:55:    secondary: { label: "Get a Quote", href: "/contact" },
    src/app/componets/hero.tsx:75:  const [quoteOpen, setQuoteOpen] = useState(false);
    src/app/componets/hero.tsx:180:          <h1 className="font-heading font-normal text-[#f4f3ee] mb-2 sm:mb-3">
    src/app/componets/hero.tsx:211:                href={activeSlide.primary.href}
    src/app/componets/hero.tsx:220:                onClick={() => setQuoteOpen(true)}
    src/app/componets/hero.tsx:284:      {/* Hero Quote Popup Form (lazy-loaded only when opened) */}
    src/app/componets/hero.tsx:286:        <EnquiryDialog
    src/app/componets/hero.tsx:288:          onClose={() => setQuoteOpen(false)}
    src/app/componets/hero.tsx:289:          title="Request a Quote"
    10:        "heading": "Compare remanufactured, compatible & OEM cost per page",
    11:        "text": "Original OEM, new compatible, and in-house remanufactured cartridges serve different office budgets. Ask which option is quoted, the estimated cost per page for your typical coverage, and the written replacement terms. Remanufactured cartridges replace worn OPC drums and blades inside inspected shells and are not new OEM units."
    14:        "heading": "Indicative pricing & transparent shell inspection",
    15:        "text": "Toner cartridge refilling starts from ₹400 and compatible cartridges start from ₹600 (indicative, excl. GST — varies by model, chip requirement, and volume). Every unit is stripped, cleaned, fitted with inspected components, and test-printed before delivery."
    27:        "heading": "Volume B2B pricing & compliant GST invoicing",
    28:        "text": "For multi-department offices, schools, hospitals, CA firms, and industrial plants across Makarpura GIDC, Savli GIDC, Nandesari GIDC, Waghodia, Halol, Ankleshwar, and Bharuch, we supply compatible and remanufactured cartridges at structured volume tiers starting from ₹600/unit (indicative, excl. GST) with full GST tax invoices."
    35:        "heading": "Batch quality checks & low cost per page",
    40:        "text": "Corporate buyers can pair monthly deliveries with scheduled empty-shell collection to lower per-page printing costs further while keeping plastic and metal shells out of municipal landfills."
    ✗ (1) • 320ms

## Activity

    $ Get-Content src/app/componets/hero.tsx | Select-Object -Last 16; rg -n 'required|service|Service' src/app/componets/EnquiryDialog.tsx | Select-Object -First 18; Get-ChildItem public -File -Recurse | Sort-Object Length -Descending | Select-Object -First 6 Name,Length
              className="h-full bg-[#1fa947] animate-progress origin-left"
            />
          </div>
    
          {/* Hero Quote Popup Form (lazy-loaded only when opened) */}
          {quoteOpen && (
            <EnquiryDialog
              open={quoteOpen}
              onClose={() => setQuoteOpen(false)}
              title="Request a Quote"
              defaultService={activeSlide.heading}
            />
          )}
        </section>
      );
    }
    10:  defaultService = "",
    19:  defaultService?: string;
    66:            key={`${title}-${defaultService}-${defaultProduct}-${defaultModel}`}
    68:            defaultService={defaultService}
    
    Name                            Length
    ----                            ------
    HP LaserJet Pro MFP M126nw.webp 154638
    cartridge.webp                  122440
    hero.webp                       113840
    plan-laptop.webp                 86834
    sons.webp                        83208
    205S.webp                        77596
    
    ✓ • 409ms

## Assistant

## Ashmiti Enterprise – Website Improvement Summary

I reviewed the website’s source code, homepage structure, service content and enquiry flow. The website already has a good foundation, including dedicated service pages, Google reviews, SEO features and optimized WebP images.

### Recommended improvements

| Area | Suggested improvement | Priority |
|---|---|---|
| **Homepage** | Reduce the 11 sections by combining overlapping content and highlighting core services. | High |
| **Lead generation** | Make WhatsApp, Call Now and Get a Quote easily accessible throughout the website. | High |
| **Pricing** | Display indicative starting prices on featured product cards wherever available. | High |
| **Mobile experience** | Simplify navigation, reduce unnecessary scrolling and improve touch accessibility. | High |
| **Product catalogue** | Introduce searchable products with brand, model and specification filters. | High |
| **Local SEO** | Strengthen location-specific content for Vadodara and surrounding business areas. | High |
| **Customer trust** | Add real installation photographs, customer success stories and case studies. | Medium |
| **Enquiry forms** | Use service-specific fields and simplify quotation requests. | Medium |
| **Performance** | Review carousel animations, JavaScript loading and Core Web Vitals. | Medium |
| **Code maintenance** | Correct the `componets` folder naming, consolidate reusable components and review archived code. | Low |

### Additional features worth considering

- Printer rental cost calculator
- Cartridge compatibility finder
- AMC plan comparison
- Online service booking and complaint tracking
- Downloadable product and company brochures

**My recommendation:** Prioritize homepage simplification, product discovery, pricing transparency and enquiry conversions. These improvements could help turn more website visitors into potential customers.

*This is a source-code-based review. Live website performance, mobile rendering and search rankings have not been independently tested. No files were modified.*

## User

Independently test all the other sources to reach, view the work ashmiti enterprise and preserve the additional features list.

## Assistant

I’ll check the live website and public listings, test how visitors can reach Ashmiti Enterprise and view its work, and save the five feature ideas in the project. I’ll avoid sending enquiries or placing calls.

## Activity

    $ Get-Content src/lib/business.ts -TotalCount 55; Get-ChildItem md -Name; node -e "for(const p of ['playwright','puppeteer','lighthouse'])try{console.log(require.resolve(p))}catch{}"; Test-Path 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
    // Central source of public business information. Confirm any changes with the owner.
    export const business = {
      name: "Ashmiti Enterprise",
      googlePlaceId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim() || "ChIJray95kjJXzkR7anqsdFpZak",
      foundingYear: "2002",
      phone: "+91 98245 41188",
      phoneHref: "tel:+919824541188",
      secondaryPhone: "+91 98980 55058",
      secondaryPhoneHref: "tel:+919898055058",
      techSupportPhone: "+91 98245 41188",
      techSupportPhoneHref: "tel:+919824541188",
      bulkEnquiryPhone: "+91 98245 41183",
      bulkEnquiryPhoneHref: "tel:+919824541183",
      ctaPhone: "+91 98980 55058",
      ctaPhoneHref: "tel:+919898055058",
      ctaWhatsappHref: "https://wa.me/919898055058",
      email: "sales@ashmitienterprise.com",
      secondaryEmail: "info@ashmitienterprise.com",
      streetAddress: "403/A Lalita Tower, Dinesh Mill Road, Jetalpur",
      locality: "Vadodara",
      region: "Gujarat",
      postalCode: "390007",
      geo: { latitude: 22.3094, longitude: 73.1753 },
      hoursNote: "Mon–Sat: 10:00 AM – 6:00 PM. Sunday: Closed (holiday).",
      vadodaraAreas: [
        "Jetalpur",
        "Alkapuri",
        "Sayajigunj",
        "Makarpura GIDC",
        "Savli GIDC",
        "Nandesari GIDC",
        "Gorwa",
        "Gotri",
        "Waghodia",
        "Halol",
        "Ankleshwar",
        "Bharuch",
      ],
      formEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/xovgwkeq",
      socialLinks: [
        { name: "WhatsApp", href: "https://wa.me/919898055058" },
        { name: "X", href: "https://x.com/ashmitionline" },
        { name: "Facebook", href: "https://www.facebook.com/share/1CxG9TBUFA/" },
        { name: "LinkedIn", href: "https://www.linkedin.com/company/ashmiti-enterprise/" },
      ],
    };
    export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.streetAddress}, ${business.locality} ${business.postalCode}`)}&query_place_id=${encodeURIComponent(business.googlePlaceId)}`;
    export const reviewUrl = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(business.googlePlaceId)}`;
    export const whatsappHref = (message: string) =>
      `${business.ctaWhatsappHref}?text=${encodeURIComponent(message)}`;
    CLOUDFLARE_AUDIT.md
    PROGRESS-LOG.md
    v5.0-final.md
    v5.1-final.md
    v5.2-final.md
    True
    ✓ • 330ms

## Activity

    Searched the web for "Ashmiti Enterprise" Vadodara printers reviews Justdial IndiaMart, printer rental Vadodara Ashmiti

## Activity

    Searched the web for "Ashmiti Enterprise" Vadodara printers reviews Justdial IndiaMart, printer rental Vadodara Ashmiti

## Activity

    $ Get-Content src/lib/seo.ts -TotalCount 12; curl.exe -LsS -o NUL -w "%{http_code} %{url_effective} %{time_total}" https://ashmitienterprise.com; node -v
    import type { Metadata } from "next";
    import { business } from "./business";
    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (!configuredUrl && process.env.NODE_ENV === "production") {
      throw new Error("Set NEXT_PUBLIC_SITE_URL to your confirmed public website origin before running npm run build. See SETUP-AND-CHANGES.md.");
    }
    export const siteUrl = new URL(configuredUrl || "http://localhost:3000");
    if (!["http:", "https:"].includes(siteUrl.protocol) || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
      throw new Error("NEXT_PUBLIC_SITE_URL must be an http(s) origin without a path, query, or credentials.");
    }
    export function absoluteUrl(path: string) { return new URL(path, siteUrl).toString(); }
    export function pageMetadata(title: string, description: string, path: string): Metadata {
    200 https://ashmitienterprise.com/ 1.091335v24.13.0
    ✓ • 1.51s

## Activity

    $ Get-Content out/sitemap.xml -TotalCount 5; npm list -g --depth=0; Get-ChildItem $env:TEMP -Name | Select-String 'playwright'; node -e "Promise.all(['ashmitienterprise.com','www.ashmitienterprise.com','www.ashmitirefilling.com','ashmitirefilling.com'].map(async d=>{let r=await fetch('https://'+d); console.log(r.url,r.status,(await r.text()).match(/<title>(.*?)<\/title>/)?.[1])}))"
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
    <loc>https://ashmitienterprise.com/</loc>
    <lastmod>2026-12-27</lastmod>
    C:\Users\user\AppData\Roaming\npm
    ├── @openai/codex@0.180.0
    ├── lighthouse@13.9.1
    └── typescript@7.0.2
    
    node:internal/deps/undici/undici:16416
          Error.captureStackTrace(err);
                ^
    
    TypeError: fetch failed
        at node:internal/deps/undici/undici:16416:13
        at process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        at async [eval]:1:137
        at async Promise.all (index 3) {
      [cause]: Error: getaddrinfo ENOTFOUND ashmitirefilling.com
          at GetAddrInfoReqWrap.onlookupall [as oncomplete] (node:dns:122:26) {
        errno: -3008,
        code: 'ENOTFOUND',
        syscall: 'getaddrinfo',
        hostname: 'ashmitirefilling.com'
      }
    }
    
    Node.js v24.13.0
    ✗ (1) • 2.30s

## Activity

    $ node -e "const fs=require('fs');let urls=[...fs.readFileSync('out/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);console.log(urls.length); Promise.all([...urls,'https://www.ashmitienterprise.com','https://www.ashmitirefilling.com','https://ashmitirefilling.com','https://ashmitienterprise.com/sitemap.xml','https://ashmitienterprise.com/robots.txt','https://wa.me/919898055058','https://x.com/ashmitionline','https://www.facebook.com/share/1CxG9TBUFA/','https://www.linkedin.com/company/ashmiti-enterprise/','https://www.google.com/maps/search/?api=1&query=Ashmiti+Enterprise&query_place_id=ChIJray95kjJXzkR7anqsdFpZak'].map(async u=>{try{let r=await fetch(u,{signal:AbortSignal.timeout(13000)});let s=await r.text(); console.log(r.status,u,r.redirected?r.url.slice(0,80):'',s.match(/<title>(.*?)<\/title>/)?.[1]?.slice(0,36)||s.slice(0,22))}catch(e){console.log(u,e.cause?.code||e.name)}}))"
    29
    https://www.ashmitirefilling.com ENOTFOUND
    https://ashmitirefilling.com ENOTFOUND
    200 https://ashmitienterprise.com/robots.txt  User-Agent: *
    Allow: /
    200 https://x.com/ashmitionline  X
    200 https://ashmitienterprise.com/sitemap.xml  <?xml version="1.0" en
    200 https://ashmitienterprise.com/blog  Printer &amp; Toner Guides – Vadodar
    200 https://ashmitienterprise.com/aboutus  About Us – Vadodara Printing Experts
    200 https://ashmitienterprise.com/  Printer Rental &amp; Toner Refill Va
    200 https://ashmitienterprise.com/blog/toner-refilling-vadodara  Toner Refilling in Vadodara: Why Are
    200 https://www.linkedin.com/company/ashmiti-enterprise/  Ashmiti Enterprise | LinkedIn
    200 https://ashmitienterprise.com/services  Printer, Toner &amp; IT Solutions Va
    200 https://ashmitienterprise.com/services/printer-rental  Printer Rental in Vadodara | Monthly
    200 https://ashmitienterprise.com/services/bulk-toner-supplier  Bulk Toner Cartridge Supplier in Guj
    200 https://ashmitienterprise.com/services/remanufactured-cartridge  Toner Cartridge Refilling in Vadodar
    200 https://www.google.com/maps/search/?api=1&query=Ashmiti+Enterprise&query_place_id=ChIJray95kjJXzkR7anqsdFpZak   Google Maps
    200 https://ashmitienterprise.com/services/printer-repair  Printer Repair in Vadodara | On-Site
    200 https://wa.me/919898055058 https://api.whatsapp.com/send/?phone=919898055058&text&type=phone_number&app_abs <!DOCTYPE html>
    <html
    200 https://ashmitienterprise.com/contact  Contact Us – Vadodara Printer Suppor
    200 https://ashmitienterprise.com/blog/reduce-office-printing-waste  Practical Ways to Reduce Office Prin
    200 https://ashmitienterprise.com/services/laptop-rental  Laptop &amp; Desktop Rental in Vadod
    200 https://ashmitienterprise.com/services/printer-it-equipment  Printers &amp; IT Equipment in Vadod
    200 https://ashmitienterprise.com/careers  Careers in Vadodara (0–1 Yr Exp) | A
    200 https://ashmitienterprise.com/services/refurbished-products  Refurbished Printers &amp; PCs in Va
    200 https://ashmitienterprise.com/support/faq  Help Center &amp; FAQs in Vadodara |
    200 https://ashmitienterprise.com/support/warranty  Product Warranty &amp; Service Suppo
    200 https://ashmitienterprise.com/support/returns  Returns &amp; Exchange Enquiries | A
    200 https://ashmitienterprise.com/blog/ink-cartridges-missing-colours  New Ink Cartridges but Missing Colou
    200 https://ashmitienterprise.com/blog/printer-repair-charges-vadodara  Printer Repair Charges in Vadodara:
    200 https://www.ashmitienterprise.com https://ashmitienterprise.com/ Printer Rental &amp; Toner Refill Va
    200 https://ashmitienterprise.com/blog/printer-amc-checklist  Printer AMC: Questions to Ask Before
    200 https://ashmitienterprise.com/blog/common-printer-problems  10 Common Printer Problems: First Ch
    200 https://ashmitienterprise.com/blog/hp-cartridge-chip-warnings  HP Cartridge Chip Warnings: What to
    200 https://ashmitienterprise.com/blog/printer-rental-vs-purchase  Printer Rental vs Purchase: Business
    200 https://ashmitienterprise.com/blog/how-to-choose-office-printer  How to Choose a Printer for Your Off
    200 https://ashmitienterprise.com/blog/toner-prices-cost-per-page  Toner Prices: Which Cartridge Costs
    200 https://ashmitienterprise.com/blog/printer-maintenance-warning-signs  5 Signs Your Office Printer Needs Pr
    200 https://ashmitienterprise.com/services/printer-amc  Printer AMC in Vadodara | Annual Mai
    200 https://ashmitienterprise.com/blog/printer-service-near-me-vadodara  Printer Service Near Me in Vadodara:
    200 https://www.facebook.com/share/1CxG9TBUFA/ https://www.facebook.com/people/Ashmiti-Enterprise/61567162194819/?rdid=dR6aL6fy Ashmiti Enterprise | Vadodara
    ✓ • 1.97s

## Assistant

All 29 pages in the project sitemap responded successfully. Search also surfaced ashmitirefilling.com, which failed to resolve in direct testing. I’ll cross-check that result and test the live site in a mobile browser.

## Activity

    $ $env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'; lighthouse https://ashmitienterprise.com --chrome-flags="--headless" --only-categories=performance,accessibility,seo --output=json --output-path="$env:TEMP\ashmiti-live-audit.json" --quiet
    Runtime error encountered: unrecognized category in 'onlyCategories': performance accessibility seo
    Error: unrecognized category in 'onlyCategories': performance accessibility seo
        at errorOnUnknownOnlyCategories (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/core/config/filters.js:191:11)
        at filterConfigByExplicitFilters (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/core/config/filters.js:273:3)
        at initializeConfig (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/core/config/config.js:258:20)
        at process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        at async navigationGather (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/core/gather/navigation-runner.js:268:28)
        at async navigation (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/core/index.js:59:24)
        at async runLighthouse (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/cli/run.js:273:30)
        at async begin (file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/cli/bin.js:135:12)
        at async file:///C:/Users/user/AppData/Roaming/npm/node_modules/lighthouse/cli/index.js:10:1
    ✗ (1) • 5.04s

## Activity

    $ $env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'; lighthouse https://ashmitienterprise.com --chrome-flags="--headless" --output=json --output-path="$env:TEMP\ashmiti-live-audit.json" --quiet
    ✓ • 20.25s

## Activity

    $ node -e "Promise.all(['ashmitirefilling.com','www.ashmitirefilling.com','ashmitienterprise.com'].map(async name=>console.log(name,await (await fetch('https://dns.google/resolve?name='+name+'&type='+(name.startsWith('ashmitie')?'MX':'A'))).json())))"; Test-Path "$env:APPDATA\npm\node_modules\lighthouse\node_modules\puppeteer-core"; node -e "let a=require(process.env.TEMP+'/ashmiti-live-audit.json');console.log(Object.values(a.categories).map(x=>[x.title,x.score]),Object.values(a.audits).filter(x=>x.score===0).map(x=>x.title),a.audits.metrics.details.items[0].largestContentfulPaint);require('fs').writeFileSync(process.env.TEMP+'/ash-screen.jpg',Buffer.from(a.audits['final-screenshot'].details.data.split(',')[1],'base64'));console.log(process.env.TEMP)"
    ashmitirefilling.com {
      Status: 0,
      TC: false,
      RD: true,
      RA: true,
      AD: false,
      CD: false,
      Question: [ { name: 'ashmitirefilling.com.', type: 1 } ],
      Authority: [
        {
          name: 'ashmitirefilling.com.',
          type: 6,
          TTL: 600,
          data: 'ns37.domaincontrol.com. dns.jomax.net. 2026122302 28800 7200 604800 600'
        }
      ],
      Comment: 'Response from 173.201.76.19.'
    }
    www.ashmitirefilling.com {
      Status: 0,
      TC: false,
      RD: true,
      RA: true,
      AD: false,
      CD: false,
      Question: [ { name: 'www.ashmitirefilling.com.', type: 1 } ],
      Authority: [
        {
          name: 'ashmitirefilling.com.',
          type: 6,
          TTL: 600,
          data: 'ns37.domaincontrol.com. dns.jomax.net. 2026122302 28800 7200 604800 600'
        }
      ],
      Comment: 'Response from 173.201.76.19.'
    }
    ashmitienterprise.com {
      Status: 0,
      TC: false,
      RD: true,
      RA: true,
      AD: false,
      CD: false,
      Question: [ { name: 'ashmitienterprise.com.', type: 15 } ],
      Answer: [
        {
          name: 'ashmitienterprise.com.',
          type: 15,
          TTL: 300,
          data: '0 ashmitienterprise-com.mail.protection.outlook.com.'
        }
      ],
      Comment: 'Response from 162.159.44.71.'
    }
    True
    [
      [ 'Performance', 0.86 ],
      [ 'Accessibility', 0.97 ],
      [ 'Best Practices', null ],
      [ 'SEO', 1 ],
      [ 'Agentic Browsing', 1 ]
    ] [
      'Minimize main-thread work',
      'Background and foreground colors do not have a sufficient contrast ratio.',
      'Network dependency tree',
      'Render-blocking requests'
    ] 2427
    C:\Users\user\AppData\Local\Temp
    ✓ • 843ms

## Activity

    Viewed image C:\Users\user\AppData\Local\Temp\ash-screen.jpg

## Assistant

The mobile screenshot shows floating buttons covering some of the “What we do” text. Lighthouse also flagged low contrast. I’ll identify the affected elements and check how the current site appears in search.

## Activity

    Searched the web for site:ashmitienterprise.com Vadodara printer rental

## Activity

    Searched the web for printer rental Vadodara

## Activity

    Searched the web for "Ashmiti Enterprise" Vadodara site:justdial.com OR site:indiamart.com OR site:youtube.com

## Activity

    $ "C:\\Program Files\\PowerShell\\7\\pwsh.exe" -Command "node -e \"let a=require(process.env.TEMP+'/ashmiti-live-audit.json');console.log(a.audits['color-contrast'].details.items.map(x=>x.node.nodeLabel).slice(0,10));console.log([...new Set(a.audits['anchor-text']?.details?.items||[])]);fetch('https://ashmitienterprise.com/contact').then(r=>r.text()).then(s=>console.log([...new Set(s.match(/(?:tel:|mailto:)[\\w@.+-]+/g))])); fetch('https://ashmitienterprise.com/sitemap.xml').then(r=>r.text()).then(s=>console.log(s.match(/<loc>/g).length,s.slice(0,180)))\""
    Declined

## User

I wanted to ask if the codex accessing the website externally; or you are just searching and reviewing the internal files? If the process was enabled for the external sources or the internet sources: then continue the procedure

## Assistant

Yes, I accessed the public website over the internet, ran Lighthouse in Edge, checked public DNS and searched for Ashmiti Enterprise. I used the local files to identify which pages and links to test. I’ll continue the external checks and save the feature list.

## Activity

    $ node -e "let a=require(process.env.TEMP+'/ashmiti-live-audit.json');console.log(a.audits['color-contrast'].details.items.map(x=>x.node.nodeLabel).slice(0,10));fetch('https://ashmitienterprise.com/contact').then(r=>r.text()).then(s=>console.log([...new Set(s.match(/(?:tel:|mailto:)[\w@.+-]+/g))])); fetch('https://ashmitienterprise.com/sitemap.xml').then(r=>r.text()).then(s=>console.log(s.match(/<loc>/g).length,s.slice(0,180)))"
    [ 'WhatsApp' ]
    [
      'tel:+919898055058',
      'tel:+919824541188',
      'tel:+919824541183',
      'mailto:sales@ashmitienterprise.com',
      'mailto:info@ashmitienterprise.com'
    ]
    29 <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
    <loc>https://ashmitienterprise.com/</loc>
    <lastmod>2026-12-27</lastmod>
    <c
    ✓ • 814ms

## Activity

    $ node -e "async function check(){let base='https://ashmitienterprise.com',get=async u=>(await fetch(u,{signal:AbortSignal.timeout(9000)})).text(),urls=[...(await get(base+'/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]),links=new Set(),imgs=new Set();await Promise.all(urls.map(async u=>{let s=await get(u);for(let m of s.matchAll(/<a [^>]*href=\x22([^\x22]+)/g)){let l=new URL(m[1],u);if(l.origin===base)links.add(l.origin+l.pathname)}for(let m of s.matchAll(/<img [^>]*src=\x22([^\x22]+)/g))imgs.add(new URL(m[1],u).href);if(u===base+'/')console.log([...s.matchAll(/<img [^>]*alt=\x22([^\x22]+)/g)].map(m=>m[1]).slice(0,16))}));console.log(links.size,imgs.size,[...links].filter(l=>!urls.includes(l)));let q=[...imgs,...links].filter(l=>!urls.includes(l));await Promise.all(Array.from({length:5},async()=>{while(q.length){let l=q.pop();try{let r=await fetch(l,{method:'HEAD',signal:AbortSignal.timeout(4500)});if(!r.ok)console.log(l,r.status)}catch{console.log(l,'failed')}}}))}check()"
    [
      'Ashmiti Enterprise Logo',
      'Printer Rental and Toner Refilling Services in Vadodara',
      'Printer AMC and On-Site IT Maintenance in Vadodara',
      'Refurbished and Rental Laptops and Desktops in Vadodara',
      'Remanufactured Laser Toner Cartridges in Vadodara',
      'Black laser printer toner cartridge',
      'Commercial Xerox multifunction printer and copier for office rental',
      'Laptop connected to an external monitor at an office desk',
      'Ashmiti Enterprise toner cartridge remanufacturing and office printing team in Vadodara',
      'Retail &amp; Supermarkets',
      'Oil &amp; Gas Corporations',
      'Educational Institutions',
      'Hotels &amp; Hospitality',
      'Hospitals &amp; Healthcare',
      'Banks &amp; Financial Services',
      'DMart logo'
    ]
    30 95 [ 'https://ashmitienterprise.com/sitemap.xml' ]
    ✓ • 13.13s

## Activity

    file changes: Completed · 1 changes
    Add: E:\Office Details\ASHMITI ENTEPRISE\dated-23.12\ashmiti-enterprise-main-branch\md\public-website-review.md
    # Ashmiti Enterprise public website review
    
    31 December 2026
    
    ## Priorities
    
    1. Search for “printer rental Vadodara” surfaced www.ashmitirefilling.com. Direct requests failed and Google Public DNS returned no A records for either form of that domain. If Ashmiti controls it, restore DNS and HTTPS and permanently redirect each old page to its closest equivalent on https://ashmitienterprise.com/. Check the new sitemap and indexing in Search Console. A search sample cannot establish Google rankings.
    2. On the mobile homepage, floating controls overlap the “What we do” copy. Reserve space for them or collapse them into one button. Increase WhatsApp contrast and retest.
    3. Give visitors a way to verify the work behind the client logos. Add two customer-approved project examples covering the problem, equipment, installation photos and measured outcome. Link them from the relevant services.
    
    ## External checks
    
    - All 29 sitemap pages returned HTTP 200. The live HTML linked to 95 distinct image URLs, all successful on HEAD requests. The www address redirected to the main site.
    - One mobile Lighthouse run in Edge scored 86 for performance, 97 for accessibility and 100 for SEO. Largest Contentful Paint was 2.43 seconds. Review render-blocking requests and main-thread work. These are lab results.
    - Facebook and LinkedIn opened branded pages. WhatsApp redirected to the configured number. X and Maps loaded their platforms, but profile and pin identity remain unconfirmed. The contact page exposed three phone numbers and two email links. The domain has a mail exchanger. No calls, messages or forms were sent.
    - Searches targeting Justdial, IndiaMART and YouTube did not establish a verified business profile. Check existing listings before creating new ones.
    
    ## Additional features to preserve
    
    - Printer rental cost calculator
    - Cartridge compatibility finder
    - AMC plan comparison
    - Online service booking and complaint tracking
    - Downloadable product and company brochures

## Assistant

Yes, I have independently tested **Ashmiti Enterprise’s live website using external internet access**, including browser-based performance testing, search engine results, DNS records and social media links.

## 1. Live website audit

| Test | Result |
|---|---|
| Website availability | ✅ Working |
| All 29 website pages | ✅ Accessible |
| 95 image URLs | ✅ Accessible |
| Mobile performance | 🟡 86/100 |
| Accessibility | 🟢 97/100 |
| Technical SEO | 🟢 100/100 |
| WhatsApp link | ✅ Redirect working |
| Facebook and LinkedIn | ✅ Business pages accessible |
| Google Maps and X | 🟡 Identity verification pending |
| Email domain configuration | ✅ Mail records available |

## 2. Important findings

### 🔴 Old domain and search visibility

Search results still display [ashmitirefilling.com](https://www.ashmitirefilling.com/), but direct internet and DNS testing found that this domain is currently unreachable.

The current website, [ashmitienterprise.com](https://ashmitienterprise.com/), works correctly.

**This is the highest-priority issue.** Restore and redirect the old domain if you control it, and verify indexing through Google Search Console.

### 🟠 Mobile design

- Floating WhatsApp and notification buttons overlap website content.
- WhatsApp button colour contrast needs improvement.
- Page loading performance has room for improvement.

### 🟠 Business credibility and online presence

- Showcase actual completed installations and repair work.
- Publish customer-approved case studies.
- Strengthen visibility on Justdial, IndiaMART and YouTube.
- Improve local search visibility for printer rental, cartridge refilling and AMC services.

## 3. Additional features — preserved

- Printer rental cost calculator
- Cartridge compatibility finder
- AMC plan comparison
- Online service booking and complaint tracking
- Downloadable product and company brochures

I have saved these features and the independent audit findings in [public-website-review.md](md/public-website-review.md).

**My recommendation:** Resolve the domain and search visibility issue first, followed by mobile improvements and business credibility enhancements.

The live website has not been modified. No actual enquiries, emails or WhatsApp messages were sent.

## User

The split of the visitors and the branding gave us the reason to shut down the domain; Which and how much work it would take to make sure every directory and links have ashmitienterprise.com as the domain; for the case studies: We don't have one (straight and shot); Increasing Visiblity on Justdial, IndiaMART, and YouTube would be the question of leadership team and will be taken care in the upcoming monrhs; Right Now target is google business profile- and company website.

## Assistant

I’ll keep the old domain shut down and focus on the website and Google Business Profile. I’ll check for old links in the live site and project, then separate any fixes I can make here from changes that need profile access.

## Activity

    $ rg -il 'ashmitirefilling' -g '!archive/**' -g '!*.lock' | Select-Object -First 30; rg -o --no-filename 'https?://[^/ "]+ashmiti[^/ "]*' src | Sort-Object -Unique; git status --short | Select-Object -First 15; Get-ChildItem pdf -Name
    SETUP-AND-CHANGES.md
    Ashmiti-Enterprise-4-Day-Engineering-SEO-Report-v5.2.pdf
    Ashmiti-Enterprise-Owner-Questionnaire.pdf
    Ashmiti-Enterprise-Session-Summary-2026-12-24.pdf
    Ashmiti-Enterprise-Session-Summary.pdf
    Ashmiti-Web-Engineering-SEO-Handbook.pdf
    v5.1-final.pdf
    ✓ • 414ms

## Activity

    $ rg -in 'ashmitirefilling' SETUP-AND-CHANGES.md; node -e "async function run(){let b='https://ashmitienterprise.com',read=async u=>(await fetch(u)).text(),s=await read(b+'/sitemap.xml'),urls=[...s.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]),hosts=new Set;await Promise.all([...urls,b+'/robots.txt',b+'/manifest.webmanifest'].map(async u=>{let h=await read(u);if(/ashmitirefilling|www\.ashmitienterprise/i.test(h))console.log('legacy',u);if(urls.includes(u)){for(let key of ['rel='+String.fromCharCode(34)+'canonical','property='+String.fromCharCode(34)+'og:url']){let t=h.split(key)[1]?.split('>')[0];if(!t?.includes(String.fromCharCode(34)+u+String.fromCharCode(34)))console.log(u,key,t)}for(let m of h.matchAll(/https?:\/\/([a-z0-9.-]+)/gi))hosts.add(m[1])}}));console.log(urls.length,Array.from(hosts));for(let u of ['http://ashmitienterprise.com/contact','http://www.ashmitienterprise.com/contact','https://www.ashmitienterprise.com/contact']){let r=await fetch(u);console.log(r.status,r.url)}}run()"
    25:1. **Confirm the real public domain.** The supplied code hardcoded `aashmiti.com` in article markup, while contact email uses `ashmitirefilling.com`. Neither proves the current website domain. No domain redirect has been invented. Set `NEXT_PUBLIC_SITE_URL` to the actual public HTTPS origin before building. It must have no path, query string or credentials.
    https://ashmitienterprise.com/ rel="canonical " href="https://ashmitienterprise.com"/
    https://ashmitienterprise.com/ property="og:url " content="https://ashmitienterprise.com"/
    29 [
      'ashmitienterprise.com',
      'developers.cloudflare.com',
      'images.unsplash.com',
      'www.googletagmanager.com',
      'schema.org',
      'www.google.com',
      'x.com',
      'www.facebook.com',
      'www.linkedin.com',
      'www.w3.org',
      'search.google.com',
      'wa.me',
      'commons.wikimedia.org',
      'creativecommons.org',
      'formspree.io',
      'maps.google.com',
      'in.indeed.com',
      'drive.google.com'
    ]
    200 https://ashmitienterprise.com/contact
    200 https://ashmitienterprise.com/contact
    200 https://ashmitienterprise.com/contact
    ✓ • 3.30s

## Activity

    Searched the web for "Ashmiti Enterprise" "Lalita" Vadodara "ashmitirefilling.com" website, site:support.google.com business profile edit website link Google Maps business profile website

## Activity

    $ node -e "fetch('https://www.google.com/maps/search/?api=1&query=Ashmiti+Enterprise&query_place_id=ChIJray95kjJXzkR7anqsdFpZak').then(r=>r.text()).then(s=>console.log(s.match(/.{0,35}ashmiti(?:enterprise|refilling)\.com.{0,28}/gi)?.slice(0,5),s.length))"; rg -il 'aashmiti\.com|ashmitirefilling\.com' src public out --no-ignore | Select-Object -First 12; Get-Content md/public-website-review.md -TotalCount 16
    undefined 231961
    # Ashmiti Enterprise public website review
    
    31 December 2026
    
    ## Priorities
    
    1. Search for “printer rental Vadodara” surfaced www.ashmitirefilling.com. Direct requests failed and Google Public DNS returned no A records for either form of that domain. If Ashmiti controls it, restore DNS and HTTPS and permanently redirect each old page to its closest equivalent on https://ashmitienterprise.com/. Check the new sitemap and indexing in Search Console. A search sample cannot establish Google rankings.
    2. On the mobile homepage, floating controls overlap the “What we do” copy. Reserve space for them or collapse them into one button. Increase WhatsApp contrast and retest.
    3. Give visitors a way to verify the work behind the client logos. Add two customer-approved project examples covering the problem, equipment, installation photos and measured outcome. Link them from the relevant services.
    
    ## External checks
    
    - All 29 sitemap pages returned HTTP 200. The live HTML linked to 95 distinct image URLs, all successful on HEAD requests. The www address redirected to the main site.
    - One mobile Lighthouse run in Edge scored 86 for performance, 97 for accessibility and 100 for SEO. Largest Contentful Paint was 2.43 seconds. Review render-blocking requests and main-thread work. These are lab results.
    - Facebook and LinkedIn opened branded pages. WhatsApp redirected to the configured number. X and Maps loaded their platforms, but profile and pin identity remain unconfirmed. The contact page exposed three phone numbers and two email links. The domain has a mail exchanger. No calls, messages or forms were sent.
    - Searches targeting Justdial, IndiaMART and YouTube did not establish a verified business profile. Check existing listings before creating new ones.
    ✓ • 1.19s

## Assistant

All 29 live pages use ashmitienterprise.com for their canonical and social sharing URLs. I found no retired-domain links in the live HTML. Google Maps didn’t expose the profile’s website field, so I’ll keep that check open and update the saved review to reflect your priorities.

## Activity

    $ node -e "const fs=require('fs'),p='md/public-website-review.md',a=fs.readFileSync(p,'utf8').split(/\r?\n/);a[6]='1. Keep the retired domain offline. All 29 live pages use ashmitienterprise.com for canonical and Open Graph URLs. No retired domain appeared in the page HTML, sitemap, robots file or manifest. Sample HTTP and www requests retained /contact on the preferred HTTPS domain.';a[8]='3. Verify the Website button, service links and active post links in Google Business Profile. Use https://ashmitienterprise.com/ and relevant service pages. Check the live sitemap and inspect key pages in Google Search Console. Old search results can persist independently of profile links.';a[15]='- Current scope covers the company site and Google Business Profile. Leadership will handle other platforms later. No case studies are available.';fs.writeFileSync(p,a.join('\n')); console.log(a.slice(15))"
    [
      '- Current scope covers the company site and Google Business Profile. Leadership will handle other platforms later. No case studies are available.',
      '',
      '## Additional features to preserve',
      '',
      '- Printer rental cost calculator',
      '- Cartridge compatibility finder',
      '- AMC plan comparison',
      '- Online service booking and complaint tracking',
      '- Downloadable product and company brochures',
      ''
    ]
    ✓ • 250ms

## Assistant

Understood. We will maintain **ashmitienterprise.com as the sole brand domain** and keep the previous domain permanently shut down.

Our immediate focus will be exclusively on the company website and Google Business Profile.

## 1. Domain consistency audit

I independently checked the live website again.

| Component | Status |
|---|---|
| All 29 website pages | ✅ Correct domain |
| Internal website links | ✅ Correct domain |
| Canonical URLs | ✅ Correct domain |
| Social sharing metadata | ✅ Correct domain |
| XML sitemap | ✅ Correct domain |
| Robots.txt | ✅ Correct domain |
| Email addresses | ✅ Correct domain |
| WWW and HTTP redirection tested | ✅ Working |
| Google Business Profile website link | ⚠️ Verification pending |
| Old domain in search results | ⚠️ Still appearing |

**The website itself requires very little domain correction.** The remaining work concerns external references and search engine indexing.

## 2. Estimated work required

| Task | Estimated effort |
|---|---:|
| Website domain audit | Completed |
| Google Business Profile link verification and correction | 30–60 minutes |
| Google Search Console indexing review | 1–2 hours |
| Old search result removal requests, where eligible | 30–60 minutes |
| Google Business Profile content optimization | 2–3 hours |
| Website mobile and performance improvements | 3–5 hours |
| Final verification | 1–2 hours |
| **Total remaining active work** | **8–14 hours** |

Search engine updates may take several weeks independently of the implementation work. Google Business Profile and Search Console changes require authorized account access, which I currently lack.

## 3. Revised improvement priorities

| Priority | Improvement |
|---|---|
| 🔴 Critical | Consolidate Google search visibility under the current domain |
| 🔴 Critical | Verify and optimize Google Business Profile |
| 🟠 High | Fix mobile floating button overlap |
| 🟠 High | Improve website performance |
| 🟠 High | Improve service-specific Google search visibility |
| 🟡 Medium | Simplify homepage and enquiry journey |
| 🟡 Medium | Improve product and pricing presentation |

## 4. Preserved future features

- Printer rental cost calculator
- Cartridge compatibility finder
- AMC plan comparison
- Online service booking and complaint tracking
- Downloadable product and company brochures

I have updated the [saved website review](md/public-website-review.md) accordingly.

Case studies have been removed from the recommendations. Justdial, IndiaMART and YouTube are deferred for leadership consideration.

**The immediate objective is one brand, one domain, one Google Business Profile and a consistent customer journey.**

## User

How can you completely takeover as my sales and online visiblity manager; what permission do I need to give with the google plugins

## Assistant

I’ll use the plugin management skill to check which Google integrations are available here and verify what access they can give me for sales and visibility work.

## Activity

    $ Get-Content C:/Users/user/.codex/plugins/cache/openai-curated-remote/plugin-management/0.1.2-proactive.1/skills/plugin-management/SKILL.md -TotalCount 65
    ---
    name: plugin-management
    description: Read this skill before using the plugin management tools. It explains how to use them and when and how to suggest plugins proactively.
    ---
    
    # Plugin Management Skill
    
    Use this plugin to search the directory, inspect and suggest plugins, and manage the user’s installed plugins and their permissions.
    
    ## Searching Plugins
    
    Call `search_plugins` with concise provider names, product names, or capability
    keywords. For example, use `Gmail`, `calendar`, or `project management`, not
    the entire user request. The currently available tools and any recommended
    plugin list are not a complete directory, and users may find more plugins by visiting the [plugin directory](https://chatgpt.com/plugins).
    
    ## Suggesting Plugins
    
    The `suggest_plugins` tool shows an install button the user can click directly in the conversation. Follow these rules when suggesting a plugin.
    
    ### Guardrails
    
    - Make as much partial progress as you can before suggesting a plugin to the user.
    
    - Don’t suggest plugins if an installed tool already provides the needed capability.
    
    - General web search, image generation, memory, and sites do not require a plugin unless the user requests a specific external provider or a capability unavailable natively.
    
    - Check the most recent suggestion date in `search_plugins`. Don’t suggest the same plugin again within seven days.
    
    - Before suggesting a plugin, check its tool list for the capability you need.
    
    - Explain to the user why you’re suggesting the plugin and how installing it would help.
    
    ### Required Suggestions
    
    You can suggest any plugin that `search_plugins` returns if it’s required. A plugin can be required in situations like these:
    
    - The user explicitly asks to install a plugin or for recommendations for a service with an available plugin.
    
    - You can’t complete the task fully without the plugin’s tools.
    
    - You can’t currently complete the user’s request, and you’re confident this specific plugin would let you finish it.
    
    To make a required suggestion, call `suggest_plugins` with `intent: "required"`.
    
    ### Proactive Suggestions
    
    You can proactively suggest a plugin when `search_plugins` returns `can_proactively_suggest: true`. A proactive suggestion helps the user get more out of ChatGPT even though you can complete the current task without it.
    
    Currently, only major email and calendar providers are eligible for proactive suggestions.
    
    You should proactively suggest an eligible plugin in situations like these:
    
    - You could do a significantly better job with access to more of the context/data related to this request.
    
    - It’s highly likely the next natural step in this larger task would require a plugin that is not installed.
    
    - You could take over more of the task end to end.
    
    - The plugin would significantly reduce friction.
    
    - You think it’s likely this plugin (or category of plugins) would be helpful, but you’re not confident.
    
    To make a proactive suggestion, call `suggest_plugins` with `intent: "proactive"`.
    ✓ • 308ms

## Activity

    mcp tool: codex_apps/plugin_management.search_plugins({"query":"Google Search Console","limit":5}) · Completed
    Action completed.
    structured result: {"meta":null,"content":[{"type":"text","text":"{\"plugins\":[{\"id\":\"plugin_asdk_app_694a52cfaa3c819192bea84eaa254968\",\"name\":\"windsor-ai\",\"display_name\":\"Windsor.ai\",\"description\":\"Windsor.ai connects ChatGPT to 350+ sources, including Instagram, Facebook Ads (Meta Ads), Google Business Profile, Google Ads, Google Analytics 4 (GA4), Google Search Console, YouTube, Facebook Pages and TikTok. Report on all of them in one chat, create Meta Ads and Google Ads campaigns, ad sets and ads, publish Instagram posts and Reels, and manage budgets, bids, targeting and keywords, with your confirmation before each change.\\n\\nReporting examples:\\n- Meta Ads (Facebook and Instagram Ads): ad spend, clicks, conversions, CPA and ROAS.\\n- Instagram: organic reach, followers, engagement, and post and Reels performance for Business or Creator accounts.\\n- Google Analytics 4 (GA4): website and app users, sessions, engagement and conversions/key events, by channel or landing page.\\n- Google Ads: campaign, ad group and keyword cost, clicks, conversions and ROAS.\\n- Google Search Console: SEO clicks, impressions, CTR and average search position (rankings), by search query and page, with Google's branded split and Discover traffic.\\n- Google Business Profile: Search and Maps views (impressions), search keywords, call clicks, direction requests and reviews.\\n- Facebook Pages: organic followers, engagement, reactions, comments and shares.\\n- TikTok: organic video views, followers and engagement.\\n- YouTube: channel and video views, watch time and subscriber growth.\\n- Google Merchant Center: product clicks, impressions and price benchmarks, and disapproved products and why.\\n- TikTok Ads: campaign spend, clicks, conversions and ROAS.\\n\\nIt pulls performance data from any connected source, and on ad and social platforms it can make changes directly, such as creating Meta Ads and Google Ads campaigns (including Performance Max), ad sets, ad groups and ads (Meta video ads too), editing ad copy and creatives, adding keywords and negative keywords, pausing or enabling a campaign, setting budgets, bids and targeting, updating a Google Business Profile's details, services and hours, posting to it or replying to a review, always after you confirm. New Meta Ads and Google Ads campaigns and ads are created paused by default, so nothing spends until you turn it on.\\n\\nOn Instagram Business and Creator accounts it can publish images, carousels, Reels and Stories, and reply to, hide, unhide or delete comments on your own media. Instagram scheduling and DMs are not available.\\n\\nOn YouTube it can upload and schedule videos, edit video titles, descriptions, tags and privacy, reply to and moderate comments, and manage playlists.\\n\\nCommon workflows:\\n- Compare spend, clicks, and conversions across every connected ad account\\n- Find and pause an underperforming Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, or Microsoft Ads campaign\\n- Build a Meta Ads or Google Ads campaign from a brief, created paused so you can review it and turn it on\\n- Duplicate a Meta Ads ad set, boost a post, or create a lead form for lead ads\\n- Change a campaign budget on TikTok Ads, LinkedIn Ads, Microsoft Ads or Amazon Ads\\n- Publish an Instagram post, Reel or Story, or reply to Instagram, YouTube or TikTok comments\\n- Publish a post on your Facebook Page, Threads, LinkedIn company page or Google Business Profile\\n- Pull GA4, Google Search Console, or YouTube Analytics data straight into the conversation\\n- Pull HubSpot, Salesforce, or Shopify data into the conversation, and update Salesforce records after you confirm\\n- Update a Klaviyo flow or an Amazon Seller Central listing\\n\\nConnects to 350+ sources across advertising, analytics, social, CRM, e-commerce and payments, including HubSpot, Salesforce, Stripe and GoHighLevel.\\n\\nConnect the relevant account once to read its data. Every change asks for your confirmation first. Sources without write actions are read-only.\\n\\nWhere a platform accepts creative files, you can upload image files from the chat.\\n\\nWindsor.ai is an independent product and is not affiliated with or endorsed by the platforms it connects to.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6a258ab1e0908191aa647c33299ad14c\",\"name\":\"app-6a258ab1e0908191aa647c33299ad14c\",\"display_name\":\"GSC Wizard - SEO analysis\",\"description\":\"Google Search Console, Bing Webmaster, GA4, Merchant Center, Google Ads and Yandex Webmaster analytics: 150+ SEO tools plus 38 guided workflows for site audits, content decay, keyword cannibalization, quick wins, indexing health, Google Ads audits and weekly reporting.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"add_migration_redirects\",\"add_rank_keywords\",\"add_site\",\"add_tracked_urls\",\"analyze_cannibalization\",\"analyze_ctr_curve\",\"analyze_query_shapes\",\"analyze_sampling_impact\",\"audit_onpage_seo\",\"breakdown_by_path\",\"bulk_inspect_urls\",\"check_tracked_url_now\",\"compare_migration\",\"create_annotation\",\"create_content_group\",\"create_gsc_property\",\"create_report_client\",\"create_saved_filter\",\"create_shared_report\",\"create_topic_cluster\",\"delete_annotation\",\"delete_content_group\",\"delete_migration_redirects\",\"delete_saved_filter\",\"delete_shared_report\",\"delete_site\",\"delete_topic_cluster\",\"detect_anomalies\",\"detect_change_points\",\"find_decaying_content\",\"find_page_poaching_opportunities\",\"forecast_traffic\",\"generate_seo_report\",\"get_account_info\",\"get_ai_search_coverage\",\"get_bing_crawl_issues\",\"get_bing_crawl_stats\",\"get_bing_feeds\",\"get_bing_keyword_stats\",\"get_bing_link_counts\",\"get_bing_page_queries\",\"get_bing_page_stats\",\"get_bing_query_page_stats\",\"get_bing_query_page_trend\",\"get_bing_query_stats\",\"get_bing_traffic_stats\",\"get_bing_url_submission_quota\",\"get_blended_landing_pages\",\"get_bot_access_report\",\"get_bot_pages\",\"get_branded_performance\",\"get_content_group_performance\",\"get_core_web_vitals\",\"get_cross_site_summary\",\"get_decay_overview\",\"get_experiment_results\",\"get_feed_audit_results\",\"get_filter_options\",\"get_ga4_ecommerce\",\"get_ga4_error_pages\",\"get_ga4_key_events\",\"get_ga4_llm_traffic\",\"get_ga4_overview\",\"get_ga4_realtime_events\",\"get_generative_ai_performance\",\"get_gmc_account_health\",\"get_gmc_best_sellers\",\"get_gmc_competitors\",\"get_gmc_data_sources\",\"get_gmc_pricing_insights\",\"get_gmc_title_hygiene\",\"get_google_ads_change_history\",\"get_google_ads_health\",\"get_google_ads_keywords\",\"get_google_ads_landing_pages\",\"get_google_ads_overview\",\"get_google_ads_search_terms\",\"get_google_ads_setup\",\"get_google_ads_shopping\",\"get_indexing_tracker\",\"get_indexing_tracker_report\",\"get_indexnow_settings\",\"get_inspection_quota\",\"get_longtail_clusters\",\"get_merchant_listings_performance\",\"get_migration_health\",\"get_organic_shopping_performance\",\"get_page_performance\",\"get_paid_vs_organic\",\"get_position_distribution\",\"get_product_listing_status\",\"get_product_matrix\",\"get_query_performance\",\"get_query_shape_trend\",\"get_query_value_attribution\",\"get_rank_keyword_data\",\"get_ranking_changes\",\"get_replaceable_spend\",\"get_search_scorecard\",\"get_site_summary\",\"get_sitemap_performance\",\"get_tag_group_view\",\"get_topic_cluster_performance\",\"get_yandex_indexing_history\",\"get_yandex_query_stats\",\"get_yandex_site_summary\",\"inspect_url\",\"link_google_ads_account\",\"list_algo_updates\",\"list_annotations\",\"list_bing_sites\",\"list_bot_sources\",\"list_content_groups\",\"list_experiments\",\"list_ga4_custom_dimensions\",\"list_ga4_properties\",\"list_gmc_accounts\",\"list_google_ads_accounts\",\"list_indexnow_submissions\",\"list_migration_redirects\",\"list_migrations\",\"list_rank_keyword_sets\",\"list_report_clients\",\"list_saved_filters\",\"list_shared_reports\",\"list_sitemaps\",\"list_sites\",\"list_tags\",\"list_topic_clusters\",\"list_tracked_urls\",\"list_url_inspections\",\"list_yandex_sites\",\"manage_report_access\",\"manage_tags\",\"mark_tracked_urls_fixed\",\"query_countries\",\"query_devices\",\"query_ga4_custom_dimensions\",\"query_ga4_report\",\"query_gmc_report\",\"query_search_analytics\",\"query_top_pages\",\"query_top_queries\",\"remove_rank_keywords\",\"remove_tracked_urls\",\"run_feed_audit\",\"score_opportunities\",\"set_dashboard_visibility\",\"submit_indexnow_urls\",\"submit_sitemap\",\"sync_google_ads\",\"unlink_google_ads_account\",\"update_annotation\",\"update_content_group\",\"update_indexnow_settings\",\"update_saved_filter\",\"update_site\",\"update_topic_cluster\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6abddd2c7e4c819191f1398c4bd8e9b3\",\"name\":\"openseo\",\"display_name\":\"OpenSEO\",\"description\":\"Research keywords and competitors, audit sites, track rankings and AI visibility, and use connected Search Console data from your AI assistant.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"add_rank_tracking_keywords\",\"archive_project\",\"archive_rank_tracker\",\"complete_ai_research_setup\",\"crawl_website\",\"create_project\",\"create_rank_tracker\",\"delete_report\",\"delete_report_template\",\"delete_site_audit\",\"estimate_ai_visibility_cost\",\"estimate_rank_tracker_cost\",\"explore_prompt\",\"export_ai_visibility_data\",\"find_serp_competitors\",\"generate_ai_visibility_prompts\",\"get_ai_visibility_answer\",\"get_ai_visibility_results\",\"get_ai_visibility_run\",\"get_ai_visibility_sources\",\"get_ai_visibility_tracker\",\"get_ai_visibility_trend\",\"get_analytics_conversions\",\"get_analytics_organic_landing_pages\",\"get_analytics_organic_overview\",\"get_analytics_traffic_acquisition\",\"get_audit_issues\",\"get_audit_lighthouse\",\"get_audit_pages\",\"get_audit_status\",\"get_backlinks_overview\",\"get_backlinks_profile\",\"get_brand_profile\",\"get_business_profile\",\"get_business_reviews\",\"get_business_updates\",\"get_domain_keyword_suggestions\",\"get_domain_overview\",\"get_google_analytics_audience_breakdown\",\"get_google_analytics_ecommerce_performance\",\"get_google_analytics_key_events\",\"get_google_analytics_measurement_health\",\"get_google_analytics_organic_landing_pages\",\"get_google_analytics_organic_overview\",\"get_google_analytics_page_performance\",\"get_google_analytics_site_search\",\"get_google_analytics_traffic_acquisition\",\"get_google_business_questions\",\"get_keyword_metrics\",\"get_local_rank_grid\",\"get_local_rank_tracker\",\"get_local_serp_results\",\"get_project_context\",\"get_rank_history\",\"get_rank_tracker\",\"get_ranked_keywords\",\"get_report\",\"get_report_format\",\"get_search_console_performance\",\"get_search_opportunities\",\"get_serp_results\",\"get_suggested_keywords\",\"get_website_styleguide\",\"inspect_urls\",\"list_business_categories\",\"list_google_analytics_properties\",\"list_projects\",\"list_report_templates\",\"list_reports\",\"list_saved_keywords\",\"list_search_console_sites\",\"list_site_audits\",\"map_website\",\"pin_rank_tracking_keywords\",\"remove_rank_tracking_keywords\",\"remove_saved_keywords\",\"research_ai_visibility_prompts\",\"research_keywords\",\"research_project_website\",\"research_web\",\"run_ai_visibility_check\",\"run_rank_tracker\",\"run_site_audit\",\"save_ai_visibility_tracker\",\"save_keywords\",\"save_project_website_setup\",\"save_report\",\"save_report_template\",\"scrape_page\",\"search_companies\",\"search_google_jobs\",\"search_local_businesses\",\"search_news\",\"search_serp_locations\",\"search_web\",\"set_ai_visibility_schedule\",\"set_google_analytics_property\",\"set_rank_tracker_schedule\",\"set_report_sharing\",\"set_search_console_site\",\"show_search_console_performance\",\"show_serp_results\",\"submit_indexnow_urls\",\"update_ai_research_keywords\",\"update_project_context\",\"whoami\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_69e795096e888191b3908a4dd48a323d\",\"name\":\"app-69e795096e888191b3908a4dd48a323d\",\"display_name\":\"Markifact - Ads & Analytics\",\"description\":\"Create, launch, manage and report on Google Ads and Meta Ads campaigns directly in ChatGPT. Markifact connects to 50+ marketing platforms through official APIs for end-to-end advertising management, bulk operations, performance reporting, PPC audits and campaign optimization.\\n\\nBuilt for small businesses, freelancers, PPC specialists, media buyers, ecommerce brands, marketing agencies and in-house teams.\\n\\nAgencies can connect unlimited ad accounts, including those linked to a Google Ads manager account (MCC). Compare performance across clients in one request, manage campaigns in bulk and control which accounts ChatGPT can view or edit.\\n\\nUpdate bids and budgets, replace creatives and pause or resume campaigns in bulk. Approve changes and review Markifact's activity logs. New Google Ads and Meta Ads campaigns start paused by default.\\n\\nReport on Google Analytics 4 (GA4) users, sessions, traffic sources, engagement, conversions and revenue. Manage properties, events and audiences.\\n\\nUse Google Tag Manager (GTM) to create and edit tags, triggers and variables. Audit and fix conversion tracking, create container versions and publish changes with your approval.\\n\\nAgency reporting and budget pacing\\nWhere supported, schedule weekly reports, daily budget checks and CPA alerts in ChatGPT.\\n\\n\\\"Use my Google Sheet to flag clients at risk of overspending. Show current and proposed daily budgets. Reallocate spend only after approval.\\\"\\n\\nGoogle Ads\\nCreate Search, Performance Max (PMax), Shopping, Display, Demand Gen and App campaigns. Manage ad groups, PMax asset groups and Smart Bidding targets for CPA (tCPA) and ROAS (tROAS).\\n\\n\\\"Create a paused Google Ads Search campaign. Use Google Keyword Planner, group keywords by intent and write responsive search ads.\\\"\\n\\nAudit search terms for wasted spend and add negative keywords across campaigns. Check impression share and Google Ads change history.\\n\\nMeta Ads for Facebook and Instagram\\nCreate Advantage+ sales and leads campaigns. Set campaign or ad set budgets, duplicate ad sets and configure Advantage+ audience and placements. Build Custom Audiences and Lookalike Audiences.\\n\\nCreate image, video, carousel and catalog ads in bulk from a Google Sheets media plan. Review Advantage+ creative enhancements and share ad previews.\\n\\n\\\"Find ads with rising frequency, falling CTR and higher cost per lead over 14 days. Check for creative fatigue, match my uploaded videos and replace approved creatives in bulk.\\\"\\nCheck Meta Pixel and Conversions API (CAPI) event coverage.\\n\\nClient reports and analytics\\nTrack spend, clicks, conversions, CPA and ROAS by campaign, ad, audience, placement, device or location. Export full reports to Google Sheets even if chat shows a sample.\\n\\n\\\"Build a Google Slides report per client. Explain month-over-month changes and recommend three actions.\\\"\\n\\nAnalyze GA4 funnels and landing pages. Compare ad conversions with GA4 key events and Shopify sales with ad spend. Run SQL in BigQuery and diagnose product disapprovals in Google Merchant Center.\\n\\nIn Google Search Console (GSC), track clicks, impressions, CTR and average position by query and page. Inspect URLs and submit sitemaps.\\n\\nMore ad platforms\\nCreate and manage TikTok Ads, Microsoft Ads (Bing) and LinkedIn Ads campaigns. Compare videos, adjust keyword bids and track cost per lead.\\n\\nManage Amazon Ads campaigns and run Amazon Attribution reports. See Apple Ads (Apple Search Ads) taps, installs and cost per install by keyword (read-only).\\n\\nCreate campaigns and track results on Snapchat Ads, Pinterest Ads, Reddit Ads, X Ads (Twitter), Spotify Ads, OpenAI Ads (ChatGPT Ads) and Display & Video 360 (DV360).\\n\\nResearch competitor ads in the Meta Ad Library, Google Ads Transparency Center, TikTok Ads Library and LinkedIn Ads Library, then draft new ads.\\n\\nMarkifact supports 1,000+ operations, is a Meta Business Partner and has Google Ads API Standard Access. Connected ad accounts represent $800 million in annual ad spend.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"find_operations\",\"get_file_url\",\"get_operation_inputs\",\"list_connections\",\"read_file\",\"report_markifact_feedback\",\"run_operation\",\"run_write_operation\",\"upload_media\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6949dd4e2608819189e651a8086079cb\",\"name\":\"app-6949dd4e2608819189e651a8086079cb\",\"display_name\":\"Adzviser\",\"description\":\"Talk to your marketing and sales data. Make changes to your accounts in the same chat.\\n\\nAdzviser connects ChatGPT to platforms like Google Ads, Meta Ads, GA4, Shopify, and HubSpot. Ask questions in plain language to compare ad spend and conversions, track website traffic and search clicks, or see how store orders and sales change over time. Break down results by campaign, channel, or other available dimensions without exporting a CSV.\\n\\nFor example, ask “Which campaigns spent more last week but generated fewer conversions?” Once you’ve reviewed the results, tell ChatGPT which campaign to edit and what to change. Preview the proposed edit, then apply it to your connected account. Available changes depend on the platform and your account permissions.\\n\\nSupported data sources\\n\\nAdvertising\\nGoogle Ads, Meta (Facebook) Ads, ChatGPT Ads, Microsoft Ads (Bing), LinkedIn Ads, TikTok Ads, Pinterest Ads, Snapchat Ads, X (Twitter) Ads, Reddit Ads, Amazon Ads, Amazon DSP, Apple Ads, Spotify Ads, AdRoll, Criteo, Instacart, MNTN, Vibe.co, The Trade Desk, Yahoo DSP, Display & Video 360 (DV360), Search Ads 360 (SA360), and Campaign Manager 360 (CM360).\\n\\nAnalytics and search\\nGoogle Analytics 4 (GA4), Adobe Analytics, Matomo, Google Search Console, Bing Webmaster Tools, Google Business Profile, and Google PageSpeed Insights.\\n\\nSocial media\\nFacebook Insights (pages and posts), Instagram Insights (profiles and posts), LinkedIn Company Pages, TikTok Organic, Pinterest Organic, Threads Insights, YouTube Analytics, and Sprout Social.\\n\\nE-commerce\\nShopify, WooCommerce, BigCommerce, Amazon Seller Central, Amazon Vendor Central, eBay, TikTok Shop, and Google Merchant Center.\\n\\nCRM, email and call tracking\\nHubSpot, Salesforce, Zoho CRM, Pipedrive, ActiveCampaign, Klaviyo, Mailchimp, Marketo, Omnisend, CallRail, and CallTrackingMetrics.\\n\\nPublic ad libraries\\nGoogle Ads Transparency Center and Meta Ad Library.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"apply_changes\",\"get_change_result\",\"get_data_source_access\",\"get_resources\",\"list_countries_fb_ad_library\",\"list_countries_google_ads_transparency\",\"list_countries_linkedin_ad_library\",\"list_metrics_and_breakdowns_activecampaign\",\"list_metrics_and_breakdowns_adobe_analytics\",\"list_metrics_and_breakdowns_adroll\",\"list_metrics_and_breakdowns_amazon_ads\",\"list_metrics_and_breakdowns_amazon_dsp\",\"list_metrics_and_breakdowns_amazon_seller\",\"list_metrics_and_breakdowns_amazon_vendor\",\"list_metrics_and_breakdowns_apple_ads\",\"list_metrics_and_breakdowns_bigcommerce\",\"list_metrics_and_breakdowns_bing_ads\",\"list_metrics_and_breakdowns_bing_webmaster\",\"list_metrics_and_breakdowns_call_tracking_metrics\",\"list_metrics_and_breakdowns_callrail\",\"list_metrics_and_breakdowns_cm360\",\"list_metrics_and_breakdowns_criteo\",\"list_metrics_and_breakdowns_dv360\",\"list_metrics_and_breakdowns_ebay\",\"list_metrics_and_breakdowns_fb_ads\",\"list_metrics_and_breakdowns_fb_post\",\"list_metrics_and_breakdowns_ga4\",\"list_metrics_and_breakdowns_google_ads\",\"list_metrics_and_breakdowns_google_my_business\",\"list_metrics_and_breakdowns_google_pagespeed_insights\",\"list_metrics_and_breakdowns_hubspot\",\"list_metrics_and_breakdowns_ig_post\",\"list_metrics_and_breakdowns_ig_profile\",\"list_metrics_and_breakdowns_instacart\",\"list_metrics_and_breakdowns_klaviyo\",\"list_metrics_and_breakdowns_linkedin_ads\",\"list_metrics_and_breakdowns_linkedin_company_page\",\"list_metrics_and_breakdowns_mailchimp\",\"list_metrics_and_breakdowns_marketo\",\"list_metrics_and_breakdowns_matomo\",\"list_metrics_and_breakdowns_merchant_center\",\"list_metrics_and_breakdowns_mntn\",\"list_metrics_and_breakdowns_omnisend\",\"list_metrics_and_breakdowns_pinterest_ads\",\"list_metrics_and_breakdowns_pinterest_organic\",\"list_metrics_and_breakdowns_pipedrive\",\"list_metrics_and_breakdowns_reddit_ads\",\"list_metrics_and_breakdowns_sa360\",\"list_metrics_and_breakdowns_salesforce\",\"list_metrics_and_breakdowns_search_console\",\"list_metrics_and_breakdowns_shopify\",\"list_metrics_and_breakdowns_snapchat_ads\",\"list_metrics_and_breakdowns_spotify_ads\",\"list_metrics_and_breakdowns_sprout_social\",\"list_metrics_and_breakdowns_threads_insights\",\"list_metrics_and_breakdowns_tiktok_ads\",\"list_metrics_and_breakdowns_tiktok_organic\",\"list_metrics_and_breakdowns_tiktok_shop\",\"list_metrics_and_breakdowns_trade_desk\",\"list_metrics_and_breakdowns_vibe\",\"list_metrics_and_breakdowns_walmart_connect\",\"list_metrics_and_breakdowns_walmart_marketplace\",\"list_metrics_and_breakdowns_woo_commerce\",\"list_metrics_and_breakdowns_x_ads\",\"list_metrics_and_breakdowns_yahoo_dsp\",\"list_metrics_and_breakdowns_youtube\",\"list_metrics_and_breakdowns_zoho\",\"list_metrics_fb_page\",\"list_workspace\",\"preview_and_retrieve_reporting_data\",\"preview_changes\",\"retrieve_reporting_data\",\"set_data_source_access\"],\"can_proactively_suggest\":false}]}","annotations":null,"meta":null}],"structuredContent":{"plugins":[{"id":"plugin_asdk_app_694a52cfaa3c819192bea84eaa254968","name":"windsor-ai","display_name":"Windsor.ai","description":"Windsor.ai connects ChatGPT to 350+ sources, including Instagram, Facebook Ads (Meta Ads), Google Business Profile, Google Ads, Google Analytics 4 (GA4), Google Search Console, YouTube, Facebook Pages and TikTok. Report on all of them in one chat, create Meta Ads and Google Ads campaigns, ad sets and ads, publish Instagram posts and Reels, and manage budgets, bids, targeting and keywords, with your confirmation before each change.\n\nReporting examples:\n- Meta Ads (Facebook and Instagram Ads): ad spend, clicks, conversions, CPA and ROAS.\n- Instagram: organic reach, followers, engagement, and post and Reels performance for Business or Creator accounts.\n- Google Analytics 4 (GA4): website and app users, sessions, engagement and conversions/key events, by channel or landing page.\n- Google Ads: campaign, ad group and keyword cost, clicks, conversions and ROAS.\n- Google Search Console: SEO clicks, impressions, CTR and average search position (rankings), by search query and page, with Google's branded split and Discover traffic.\n- Google Business Profile: Search and Maps views (impressions), search keywords, call clicks, direction requests and reviews.\n- Facebook Pages: organic followers, engagement, reactions, comments and shares.\n- TikTok: organic video views, followers and engagement.\n- YouTube: channel and video views, watch time and subscriber growth.\n- Google Merchant Center: product clicks, impressions and price benchmarks, and disapproved products and why.\n- TikTok Ads: campaign spend, clicks, conversions and ROAS.\n\nIt pulls performance data from any connected source, and on ad and social platforms it can make changes directly, such as creating Meta Ads and Google Ads campaigns (including Performance Max), ad sets, ad groups and ads (Meta video ads too), editing ad copy and creatives, adding keywords and negative keywords, pausing or enabling a campaign, setting budgets, bids and targeting, updating a Google Business Profile's details, services and hours, posting to it or replying to a review, always after you confirm. New Meta Ads and Google Ads campaigns and ads are created paused by default, so nothing spends until you turn it on.\n\nOn Instagram Business and Creator accounts it can publish images, carousels, Reels and Stories, and reply to, hide, unhide or delete comments on your own media. Instagram scheduling and DMs are not available.\n\nOn YouTube it can upload and schedule videos, edit video titles, descriptions, tags and privacy, reply to and moderate comments, and manage playlists.\n\nCommon workflows:\n- Compare spend, clicks, and conversions across every connected ad account\n- Find and pause an underperforming Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, or Microsoft Ads campaign\n- Build a Meta Ads or Google Ads campaign from a brief, created paused so you can review it and turn it on\n- Duplicate a Meta Ads ad set, boost a post, or create a lead form for lead ads\n- Change a campaign budget on TikTok Ads, LinkedIn Ads, Microsoft Ads or Amazon Ads\n- Publish an Instagram post, Reel or Story, or reply to Instagram, YouTube or TikTok comments\n- Publish a post on your Facebook Page, Threads, LinkedIn company page or Google Business Profile\n- Pull GA4, Google Search Console, or YouTube Analytics data straight into the conversation\n- Pull HubSpot, Salesforce, or Shopify data into the conversation, and update Salesforce records after you confirm\n- Update a Klaviyo flow or an Amazon Seller Central listing\n\nConnects to 350+ sources across advertising, analytics, social, CRM, e-commerce and payments, including HubSpot, Salesforce, Stripe and GoHighLevel.\n\nConnect the relevant account once to read its data. Every change asks for your confirmation first. Sources without write actions are read-only.\n\nWhere a platform accepts creative files, you can upload image files from the chat.\n\nWindsor.ai is an independent product and is not affiliated with or endorsed by the platforms it connects to.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"can_proactively_suggest":false},{"id":"plugin_asdk_app_6a258ab1e0908191aa647c33299ad14c","name":"app-6a258ab1e0908191aa647c33299ad14c","display_name":"GSC Wizard - SEO analysis","description":"Google Search Console, Bing Webmaster, GA4, Merchant Center, Google Ads and Yandex Webmaster analytics: 150+ SEO tools plus 38 guided workflows for site audits, content decay, keyword cannibalization, quick wins, indexing health, Google Ads audits and weekly reporting.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["add_migration_redirects","add_rank_keywords","add_site","add_tracked_urls","analyze_cannibalization","analyze_ctr_curve","analyze_query_shapes","analyze_sampling_impact","audit_onpage_seo","breakdown_by_path","bulk_inspect_urls","check_tracked_url_now","compare_migration","create_annotation","create_content_group","create_gsc_property","create_report_client","create_saved_filter","create_shared_report","create_topic_cluster","delete_annotation","delete_content_group","delete_migration_redirects","delete_saved_filter","delete_shared_report","delete_site","delete_topic_cluster","detect_anomalies","detect_change_points","find_decaying_content","find_page_poaching_opportunities","forecast_traffic","generate_seo_report","get_account_info","get_ai_search_coverage","get_bing_crawl_issues","get_bing_crawl_stats","get_bing_feeds","get_bing_keyword_stats","get_bing_link_counts","get_bing_page_queries","get_bing_page_stats","get_bing_query_page_stats","get_bing_query_page_trend","get_bing_query_stats","get_bing_traffic_stats","get_bing_url_submission_quota","get_blended_landing_pages","get_bot_access_report","get_bot_pages","get_branded_performance","get_content_group_performance","get_core_web_vitals","get_cross_site_summary","get_decay_overview","get_experiment_results","get_feed_audit_results","get_filter_options","get_ga4_ecommerce","get_ga4_error_pages","get_ga4_key_events","get_ga4_llm_traffic","get_ga4_overview","get_ga4_realtime_events","get_generative_ai_performance","get_gmc_account_health","get_gmc_best_sellers","get_gmc_competitors","get_gmc_data_sources","get_gmc_pricing_insights","get_gmc_title_hygiene","get_google_ads_change_history","get_google_ads_health","get_google_ads_keywords","get_google_ads_landing_pages","get_google_ads_overview","get_google_ads_search_terms","get_google_ads_setup","get_google_ads_shopping","get_indexing_tracker","get_indexing_tracker_report","get_indexnow_settings","get_inspection_quota","get_longtail_clusters","get_merchant_listings_performance","get_migration_health","get_organic_shopping_performance","get_page_performance","get_paid_vs_organic","get_position_distribution","get_product_listing_status","get_product_matrix","get_query_performance","get_query_shape_trend","get_query_value_attribution","get_rank_keyword_data","get_ranking_changes","get_replaceable_spend","get_search_scorecard","get_site_summary","get_sitemap_performance","get_tag_group_view","get_topic_cluster_performance","get_yandex_indexing_history","get_yandex_query_stats","get_yandex_site_summary","inspect_url","link_google_ads_account","list_algo_updates","list_annotations","list_bing_sites","list_bot_sources","list_content_groups","list_experiments","list_ga4_custom_dimensions","list_ga4_properties","list_gmc_accounts","list_google_ads_accounts","list_indexnow_submissions","list_migration_redirects","list_migrations","list_rank_keyword_sets","list_report_clients","list_saved_filters","list_shared_reports","list_sitemaps","list_sites","list_tags","list_topic_clusters","list_tracked_urls","list_url_inspections","list_yandex_sites","manage_report_access","manage_tags","mark_tracked_urls_fixed","query_countries","query_devices","query_ga4_custom_dimensions","query_ga4_report","query_gmc_report","query_search_analytics","query_top_pages","query_top_queries","remove_rank_keywords","remove_tracked_urls","run_feed_audit","score_opportunities","set_dashboard_visibility","submit_indexnow_urls","submit_sitemap","sync_google_ads","unlink_google_ads_account","update_annotation","update_content_group","update_indexnow_settings","update_saved_filter","update_site","update_topic_cluster"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_6abddd2c7e4c819191f1398c4bd8e9b3","name":"openseo","display_name":"OpenSEO","description":"Research keywords and competitors, audit sites, track rankings and AI visibility, and use connected Search Console data from your AI assistant.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["add_rank_tracking_keywords","archive_project","archive_rank_tracker","complete_ai_research_setup","crawl_website","create_project","create_rank_tracker","delete_report","delete_report_template","delete_site_audit","estimate_ai_visibility_cost","estimate_rank_tracker_cost","explore_prompt","export_ai_visibility_data","find_serp_competitors","generate_ai_visibility_prompts","get_ai_visibility_answer","get_ai_visibility_results","get_ai_visibility_run","get_ai_visibility_sources","get_ai_visibility_tracker","get_ai_visibility_trend","get_analytics_conversions","get_analytics_organic_landing_pages","get_analytics_organic_overview","get_analytics_traffic_acquisition","get_audit_issues","get_audit_lighthouse","get_audit_pages","get_audit_status","get_backlinks_overview","get_backlinks_profile","get_brand_profile","get_business_profile","get_business_reviews","get_business_updates","get_domain_keyword_suggestions","get_domain_overview","get_google_analytics_audience_breakdown","get_google_analytics_ecommerce_performance","get_google_analytics_key_events","get_google_analytics_measurement_health","get_google_analytics_organic_landing_pages","get_google_analytics_organic_overview","get_google_analytics_page_performance","get_google_analytics_site_search","get_google_analytics_traffic_acquisition","get_google_business_questions","get_keyword_metrics","get_local_rank_grid","get_local_rank_tracker","get_local_serp_results","get_project_context","get_rank_history","get_rank_tracker","get_ranked_keywords","get_report","get_report_format","get_search_console_performance","get_search_opportunities","get_serp_results","get_suggested_keywords","get_website_styleguide","inspect_urls","list_business_categories","list_google_analytics_properties","list_projects","list_report_templates","list_reports","list_saved_keywords","list_search_console_sites","list_site_audits","map_website","pin_rank_tracking_keywords","remove_rank_tracking_keywords","remove_saved_keywords","research_ai_visibility_prompts","research_keywords","research_project_website","research_web","run_ai_visibility_check","run_rank_tracker","run_site_audit","save_ai_visibility_tracker","save_keywords","save_project_website_setup","save_report","save_report_template","scrape_page","search_companies","search_google_jobs","search_local_businesses","search_news","search_serp_locations","search_web","set_ai_visibility_schedule","set_google_analytics_property","set_rank_tracker_schedule","set_report_sharing","set_search_console_site","show_search_console_performance","show_serp_results","submit_indexnow_urls","update_ai_research_keywords","update_project_context","whoami"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_69e795096e888191b3908a4dd48a323d","name":"app-69e795096e888191b3908a4dd48a323d","display_name":"Markifact - Ads & Analytics","description":"Create, launch, manage and report on Google Ads and Meta Ads campaigns directly in ChatGPT. Markifact connects to 50+ marketing platforms through official APIs for end-to-end advertising management, bulk operations, performance reporting, PPC audits and campaign optimization.\n\nBuilt for small businesses, freelancers, PPC specialists, media buyers, ecommerce brands, marketing agencies and in-house teams.\n\nAgencies can connect unlimited ad accounts, including those linked to a Google Ads manager account (MCC). Compare performance across clients in one request, manage campaigns in bulk and control which accounts ChatGPT can view or edit.\n\nUpdate bids and budgets, replace creatives and pause or resume campaigns in bulk. Approve changes and review Markifact's activity logs. New Google Ads and Meta Ads campaigns start paused by default.\n\nReport on Google Analytics 4 (GA4) users, sessions, traffic sources, engagement, conversions and revenue. Manage properties, events and audiences.\n\nUse Google Tag Manager (GTM) to create and edit tags, triggers and variables. Audit and fix conversion tracking, create container versions and publish changes with your approval.\n\nAgency reporting and budget pacing\nWhere supported, schedule weekly reports, daily budget checks and CPA alerts in ChatGPT.\n\n\"Use my Google Sheet to flag clients at risk of overspending. Show current and proposed daily budgets. Reallocate spend only after approval.\"\n\nGoogle Ads\nCreate Search, Performance Max (PMax), Shopping, Display, Demand Gen and App campaigns. Manage ad groups, PMax asset groups and Smart Bidding targets for CPA (tCPA) and ROAS (tROAS).\n\n\"Create a paused Google Ads Search campaign. Use Google Keyword Planner, group keywords by intent and write responsive search ads.\"\n\nAudit search terms for wasted spend and add negative keywords across campaigns. Check impression share and Google Ads change history.\n\nMeta Ads for Facebook and Instagram\nCreate Advantage+ sales and leads campaigns. Set campaign or ad set budgets, duplicate ad sets and configure Advantage+ audience and placements. Build Custom Audiences and Lookalike Audiences.\n\nCreate image, video, carousel and catalog ads in bulk from a Google Sheets media plan. Review Advantage+ creative enhancements and share ad previews.\n\n\"Find ads with rising frequency, falling CTR and higher cost per lead over 14 days. Check for creative fatigue, match my uploaded videos and replace approved creatives in bulk.\"\nCheck Meta Pixel and Conversions API (CAPI) event coverage.\n\nClient reports and analytics\nTrack spend, clicks, conversions, CPA and ROAS by campaign, ad, audience, placement, device or location. Export full reports to Google Sheets even if chat shows a sample.\n\n\"Build a Google Slides report per client. Explain month-over-month changes and recommend three actions.\"\n\nAnalyze GA4 funnels and landing pages. Compare ad conversions with GA4 key events and Shopify sales with ad spend. Run SQL in BigQuery and diagnose product disapprovals in Google Merchant Center.\n\nIn Google Search Console (GSC), track clicks, impressions, CTR and average position by query and page. Inspect URLs and submit sitemaps.\n\nMore ad platforms\nCreate and manage TikTok Ads, Microsoft Ads (Bing) and LinkedIn Ads campaigns. Compare videos, adjust keyword bids and track cost per lead.\n\nManage Amazon Ads campaigns and run Amazon Attribution reports. See Apple Ads (Apple Search Ads) taps, installs and cost per install by keyword (read-only).\n\nCreate campaigns and track results on Snapchat Ads, Pinterest Ads, Reddit Ads, X Ads (Twitter), Spotify Ads, OpenAI Ads (ChatGPT Ads) and Display & Video 360 (DV360).\n\nResearch competitor ads in the Meta Ad Library, Google Ads Transparency Center, TikTok Ads Library and LinkedIn Ads Library, then draft new ads.\n\nMarkifact supports 1,000+ operations, is a Meta Business Partner and has Google Ads API Standard Access. Connected ad accounts represent $800 million in annual ad spend.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["find_operations","get_file_url","get_operation_inputs","list_connections","read_file","report_markifact_feedback","run_operation","run_write_operation","upload_media"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_6949dd4e2608819189e651a8086079cb","name":"app-6949dd4e2608819189e651a8086079cb","display_name":"Adzviser","description":"Talk to your marketing and sales data. Make changes to your accounts in the same chat.\n\nAdzviser connects ChatGPT to platforms like Google Ads, Meta Ads, GA4, Shopify, and HubSpot. Ask questions in plain language to compare ad spend and conversions, track website traffic and search clicks, or see how store orders and sales change over time. Break down results by campaign, channel, or other available dimensions without exporting a CSV.\n\nFor example, ask “Which campaigns spent more last week but generated fewer conversions?” Once you’ve reviewed the results, tell ChatGPT which campaign to edit and what to change. Preview the proposed edit, then apply it to your connected account. Available changes depend on the platform and your account permissions.\n\nSupported data sources\n\nAdvertising\nGoogle Ads, Meta (Facebook) Ads, ChatGPT Ads, Microsoft Ads (Bing), LinkedIn Ads, TikTok Ads, Pinterest Ads, Snapchat Ads, X (Twitter) Ads, Reddit Ads, Amazon Ads, Amazon DSP, Apple Ads, Spotify Ads, AdRoll, Criteo, Instacart, MNTN, Vibe.co, The Trade Desk, Yahoo DSP, Display & Video 360 (DV360), Search Ads 360 (SA360), and Campaign Manager 360 (CM360).\n\nAnalytics and search\nGoogle Analytics 4 (GA4), Adobe Analytics, Matomo, Google Search Console, Bing Webmaster Tools, Google Business Profile, and Google PageSpeed Insights.\n\nSocial media\nFacebook Insights (pages and posts), Instagram Insights (profiles and posts), LinkedIn Company Pages, TikTok Organic, Pinterest Organic, Threads Insights, YouTube Analytics, and Sprout Social.\n\nE-commerce\nShopify, WooCommerce, BigCommerce, Amazon Seller Central, Amazon Vendor Central, eBay, TikTok Shop, and Google Merchant Center.\n\nCRM, email and call tracking\nHubSpot, Salesforce, Zoho CRM, Pipedrive, ActiveCampaign, Klaviyo, Mailchimp, Marketo, Omnisend, CallRail, and CallTrackingMetrics.\n\nPublic ad libraries\nGoogle Ads Transparency Center and Meta Ad Library.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["apply_changes","get_change_result","get_data_source_access","get_resources","list_countries_fb_ad_library","list_countries_google_ads_transparency","list_countries_linkedin_ad_library","list_metrics_and_breakdowns_activecampaign","list_metrics_and_breakdowns_adobe_analytics","list_metrics_and_breakdowns_adroll","list_metrics_and_breakdowns_amazon_ads","list_metrics_and_breakdowns_amazon_dsp","list_metrics_and_breakdowns_amazon_seller","list_metrics_and_breakdowns_amazon_vendor","list_metrics_and_breakdowns_apple_ads","list_metrics_and_breakdowns_bigcommerce","list_metrics_and_breakdowns_bing_ads","list_metrics_and_breakdowns_bing_webmaster","list_metrics_and_breakdowns_call_tracking_metrics","list_metrics_and_breakdowns_callrail","list_metrics_and_breakdowns_cm360","list_metrics_and_breakdowns_criteo","list_metrics_and_breakdowns_dv360","list_metrics_and_breakdowns_ebay","list_metrics_and_breakdowns_fb_ads","list_metrics_and_breakdowns_fb_post","list_metrics_and_breakdowns_ga4","list_metrics_and_breakdowns_google_ads","list_metrics_and_breakdowns_google_my_business","list_metrics_and_breakdowns_google_pagespeed_insights","list_metrics_and_breakdowns_hubspot","list_metrics_and_breakdowns_ig_post","list_metrics_and_breakdowns_ig_profile","list_metrics_and_breakdowns_instacart","list_metrics_and_breakdowns_klaviyo","list_metrics_and_breakdowns_linkedin_ads","list_metrics_and_breakdowns_linkedin_company_page","list_metrics_and_breakdowns_mailchimp","list_metrics_and_breakdowns_marketo","list_metrics_and_breakdowns_matomo","list_metrics_and_breakdowns_merchant_center","list_metrics_and_breakdowns_mntn","list_metrics_and_breakdowns_omnisend","list_metrics_and_breakdowns_pinterest_ads","list_metrics_and_breakdowns_pinterest_organic","list_metrics_and_breakdowns_pipedrive","list_metrics_and_breakdowns_reddit_ads","list_metrics_and_breakdowns_sa360","list_metrics_and_breakdowns_salesforce","list_metrics_and_breakdowns_search_console","list_metrics_and_breakdowns_shopify","list_metrics_and_breakdowns_snapchat_ads","list_metrics_and_breakdowns_spotify_ads","list_metrics_and_breakdowns_sprout_social","list_metrics_and_breakdowns_threads_insights","list_metrics_and_breakdowns_tiktok_ads","list_metrics_and_breakdowns_tiktok_organic","list_metrics_and_breakdowns_tiktok_shop","list_metrics_and_breakdowns_trade_desk","list_metrics_and_breakdowns_vibe","list_metrics_and_breakdowns_walmart_connect","list_metrics_and_breakdowns_walmart_marketplace","list_metrics_and_breakdowns_woo_commerce","list_metrics_and_breakdowns_x_ads","list_metrics_and_breakdowns_yahoo_dsp","list_metrics_and_breakdowns_youtube","list_metrics_and_breakdowns_zoho","list_metrics_fb_page","list_workspace","preview_and_retrieve_reporting_data","preview_changes","retrieve_reporting_data","set_data_source_access"],"can_proactively_suggest":false}]},"isError":false}

## Activity

    mcp tool: codex_apps/plugin_management.search_plugins({"query":"Google Analytics","limit":5}) · Completed
    Action completed.
    structured result: {"meta":null,"content":[{"type":"text","text":"{\"plugins\":[{\"id\":\"plugin_asdk_app_694a52cfaa3c819192bea84eaa254968\",\"name\":\"windsor-ai\",\"display_name\":\"Windsor.ai\",\"description\":\"Windsor.ai connects ChatGPT to 350+ sources, including Instagram, Facebook Ads (Meta Ads), Google Business Profile, Google Ads, Google Analytics 4 (GA4), Google Search Console, YouTube, Facebook Pages and TikTok. Report on all of them in one chat, create Meta Ads and Google Ads campaigns, ad sets and ads, publish Instagram posts and Reels, and manage budgets, bids, targeting and keywords, with your confirmation before each change.\\n\\nReporting examples:\\n- Meta Ads (Facebook and Instagram Ads): ad spend, clicks, conversions, CPA and ROAS.\\n- Instagram: organic reach, followers, engagement, and post and Reels performance for Business or Creator accounts.\\n- Google Analytics 4 (GA4): website and app users, sessions, engagement and conversions/key events, by channel or landing page.\\n- Google Ads: campaign, ad group and keyword cost, clicks, conversions and ROAS.\\n- Google Search Console: SEO clicks, impressions, CTR and average search position (rankings), by search query and page, with Google's branded split and Discover traffic.\\n- Google Business Profile: Search and Maps views (impressions), search keywords, call clicks, direction requests and reviews.\\n- Facebook Pages: organic followers, engagement, reactions, comments and shares.\\n- TikTok: organic video views, followers and engagement.\\n- YouTube: channel and video views, watch time and subscriber growth.\\n- Google Merchant Center: product clicks, impressions and price benchmarks, and disapproved products and why.\\n- TikTok Ads: campaign spend, clicks, conversions and ROAS.\\n\\nIt pulls performance data from any connected source, and on ad and social platforms it can make changes directly, such as creating Meta Ads and Google Ads campaigns (including Performance Max), ad sets, ad groups and ads (Meta video ads too), editing ad copy and creatives, adding keywords and negative keywords, pausing or enabling a campaign, setting budgets, bids and targeting, updating a Google Business Profile's details, services and hours, posting to it or replying to a review, always after you confirm. New Meta Ads and Google Ads campaigns and ads are created paused by default, so nothing spends until you turn it on.\\n\\nOn Instagram Business and Creator accounts it can publish images, carousels, Reels and Stories, and reply to, hide, unhide or delete comments on your own media. Instagram scheduling and DMs are not available.\\n\\nOn YouTube it can upload and schedule videos, edit video titles, descriptions, tags and privacy, reply to and moderate comments, and manage playlists.\\n\\nCommon workflows:\\n- Compare spend, clicks, and conversions across every connected ad account\\n- Find and pause an underperforming Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, or Microsoft Ads campaign\\n- Build a Meta Ads or Google Ads campaign from a brief, created paused so you can review it and turn it on\\n- Duplicate a Meta Ads ad set, boost a post, or create a lead form for lead ads\\n- Change a campaign budget on TikTok Ads, LinkedIn Ads, Microsoft Ads or Amazon Ads\\n- Publish an Instagram post, Reel or Story, or reply to Instagram, YouTube or TikTok comments\\n- Publish a post on your Facebook Page, Threads, LinkedIn company page or Google Business Profile\\n- Pull GA4, Google Search Console, or YouTube Analytics data straight into the conversation\\n- Pull HubSpot, Salesforce, or Shopify data into the conversation, and update Salesforce records after you confirm\\n- Update a Klaviyo flow or an Amazon Seller Central listing\\n\\nConnects to 350+ sources across advertising, analytics, social, CRM, e-commerce and payments, including HubSpot, Salesforce, Stripe and GoHighLevel.\\n\\nConnect the relevant account once to read its data. Every change asks for your confirmation first. Sources without write actions are read-only.\\n\\nWhere a platform accepts creative files, you can upload image files from the chat.\\n\\nWindsor.ai is an independent product and is not affiliated with or endorsed by the platforms it connects to.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6a3170ea7fc88191be6c0b9ff250a4b4\",\"name\":\"app-6a3170ea7fc88191be6c0b9ff250a4b4\",\"display_name\":\"Google Ads & Meta by HYPD AI\",\"description\":\"HYPD analyzes your advertising platforms, analytics, ecommerce, and search data and is built for PPC and paid media marketers, agencies, freelancers, ecommerce brands, and small business owners.\\n\\nPlatforms\\nHYPD works with your Google Ads, Meta Ads, Microsoft Advertising (formerly Bing Ads), LinkedIn Ads, Google Analytics 4, Merchant Center, and Google Search Console accounts.\\n\\nIncluded marketing data\\nBuilt-in competitor-analysis tools help marketers research competing ads in the Google and Meta ad libraries, research keywords (Keyword Planner), analyze Google SERPs and Google Shopping data, find competitors and audit landing pages.\\n\\nUse HYPD to:\\n- Run detailed Google Ads audits across campaigns, ad groups, ads, keywords, search terms, bidding strategies, budgets, and conversion tracking.\\n- Mine Google Ads search terms to find high-intent queries, new keyword opportunities, irrelevant searches, negative-keyword ideas, and non-converting spend.\\n- Diagnose Google Ads performance changes and wasted spend by comparing metrics such as CPC, CTR, conversions, CPA, and ROAS across periods, campaign types, devices, locations, and audiences.\\n- Discover keywords using Keyword Planner data and forecast potential impressions, clicks, CPC, demand, and advertising costs.\\n- Analyze Meta Ads at the campaign, ad-set, ad, and creative levels to understand spend, reach, clicks, conversions, CPA, and ROAS.\\n- Identify winning and fatigued Meta creatives, compare audiences and placements, and investigate delivery, pixel, catalog, or product-feed issues.\\n- Diagnose GA4, consent, attribution, conversion-tracking, and funnel problems, including differences between advertising platforms and GA4.\\n- Troubleshoot Merchant Center disapprovals, product-feed problems, weak Shopping visibility, price competitiveness, and underperforming products.\\n- Investigate website and organic-search traffic declines, audit landing pages, plan campaign tests, and prepare reports for business owners or clients.\\n\\nSolutions\\nFor eCommerce shops and SMBs, HYPD connects all important marketing data and turns it into clear answers about budgets, results, and next steps. eCommerce shops can also investigate product-feed issues, Shopping performance, customer journeys, and revenue attribution.\\n\\nFor agencies and freelancers, HYPD helps analyze multiple client accounts, explain performance changes, uncover optimization opportunities, and prepare client-ready reports.\\n\\nHYPD is read-only: it analyzes data and recommends actions but does not change campaigns, budgets, ads, or account settings.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"apply_change_draft\",\"approve_change_draft\",\"backlinks_referring_domains\",\"backlinks_summary\",\"business_listing_info\",\"business_reviews\",\"business_reviews_tripadvisor\",\"business_reviews_trustpilot\",\"competitor_domain_overview\",\"competitor_keyword_gap\",\"competitor_ranked_keywords\",\"competitors_for_domain\",\"gbp_draft_location_changes\",\"gbp_draft_posts\",\"gbp_draft_revert\",\"gbp_draft_review_replies\",\"gbp_get_location\",\"gbp_get_performance\",\"gbp_get_search_keywords\",\"gbp_list_attribute_options\",\"gbp_list_changes\",\"gbp_list_locations\",\"gbp_list_posts\",\"gbp_list_reviews\",\"gbp_search_categories\",\"get_enable_changes_link\",\"get_job_result\",\"google_ad_library_advertiser_ads\",\"google_ad_library_advertisers\",\"google_ads_draft_ad_changes\",\"google_ads_draft_ad_image_changes\",\"google_ads_draft_asset_changes\",\"google_ads_draft_asset_group_changes\",\"google_ads_draft_asset_uploads\",\"google_ads_draft_bidding_changes\",\"google_ads_draft_budget_changes\",\"google_ads_draft_budget_channel_changes\",\"google_ads_draft_call_and_image_assets\",\"google_ads_draft_campaign_build\",\"google_ads_draft_conversion_action_changes\",\"google_ads_draft_exclusion_changes\",\"google_ads_draft_keyword_changes\",\"google_ads_draft_listing_filter_changes\",\"google_ads_draft_negative_keyword_list_changes\",\"google_ads_draft_product_group_changes\",\"google_ads_draft_revert\",\"google_ads_draft_settings_changes\",\"google_ads_draft_status_changes\",\"google_ads_draft_targeting_changes\",\"google_ads_get_report\",\"google_ads_list_accounts\",\"google_ads_list_changes\",\"google_ads_list_merchant_center_links\",\"google_ads_run_gaql\",\"google_analytics_check_compatibility\",\"google_analytics_compare_first_and_session_channels\",\"google_analytics_describe_server\",\"google_analytics_estimate_report_rows\",\"google_analytics_get_campaign_performance\",\"google_analytics_get_conversions_by_channel_and_campaign\",\"google_analytics_get_custom_dimensions_and_metrics\",\"google_analytics_get_ecommerce_performance\",\"google_analytics_get_landing_page_performance\",\"google_analytics_get_metadata\",\"google_analytics_get_property_details\",\"google_analytics_list_account_summaries\",\"google_analytics_list_google_ads_links\",\"google_analytics_run_funnel_report\",\"google_analytics_run_realtime_report\",\"google_analytics_run_report\",\"hypd_list_connected_accounts\",\"hypd_report_issue\",\"hypd_search_help\",\"hypd_show_connected_accounts\",\"hypd_show_getting_started\",\"hypd_show_invite\",\"hypd_show_meta_renew\",\"hypd_show_prompt_library\",\"init\",\"linkedin_ad_library_search\",\"linkedin_analytics\",\"linkedin_audience_count\",\"linkedin_get_ad_preview\",\"linkedin_get_campaign_groups\",\"linkedin_get_campaigns\",\"linkedin_get_creatives\",\"linkedin_get_object\",\"linkedin_list_ad_accounts\",\"list_skills\",\"load_skill\",\"lp_audit_instant\",\"lp_audit_lighthouse\",\"lp_audit_resources\",\"lp_audit_screenshot\",\"merchant_center_get_competitive_visibility\",\"merchant_center_get_price_competitiveness\",\"merchant_center_get_product\",\"merchant_center_get_product_performance\",\"merchant_center_get_product_status\",\"merchant_center_list_account_issues\",\"merchant_center_list_accounts\",\"merchant_center_list_ads_links\",\"merchant_center_list_disapproved_products\",\"merchant_center_list_products\",\"merchant_center_summarize_issues\",\"meta_activities\",\"meta_ad_library_ad_detail\",\"meta_ad_library_advertiser_ads\",\"meta_ad_library_advertisers\",\"meta_ad_library_search\",\"meta_catalog_diagnostics\",\"meta_draft_ad_changes\",\"meta_draft_archive\",\"meta_draft_audiences\",\"meta_draft_bidding_changes\",\"meta_draft_budget_changes\",\"meta_draft_campaign_build\",\"meta_draft_catalog\",\"meta_draft_custom_conversions\",\"meta_draft_delete\",\"meta_draft_duplicate\",\"meta_draft_lead_forms\",\"meta_draft_product_sets\",\"meta_draft_revert\",\"meta_draft_revert_all\",\"meta_draft_status_changes\",\"meta_draft_targeting_changes\",\"meta_get_ads\",\"meta_get_adsets\",\"meta_get_campaigns\",\"meta_get_creative\",\"meta_get_metric_definition\",\"meta_get_object\",\"meta_get_policy\",\"meta_get_product\",\"meta_get_recommendations\",\"meta_insights\",\"meta_list_ad_accounts\",\"meta_list_catalog_products\",\"meta_list_catalogs\",\"meta_list_changes\",\"meta_list_custom_audiences\",\"meta_list_custom_conversions\",\"meta_list_feed_rules\",\"meta_list_lead_forms\",\"meta_list_pages\",\"meta_list_pixels\",\"meta_list_product_feeds\",\"meta_list_product_sets\",\"meta_resolve_catalogs\",\"meta_search_targeting\",\"microsoft_ads_draft_ad_changes\",\"microsoft_ads_draft_asset_group_changes\",\"microsoft_ads_draft_bidding_changes\",\"microsoft_ads_draft_budget_changes\",\"microsoft_ads_draft_campaign_build\",\"microsoft_ads_draft_extension_changes\",\"microsoft_ads_draft_keyword_changes\",\"microsoft_ads_draft_negative_keyword_list_changes\",\"microsoft_ads_draft_revert\",\"microsoft_ads_draft_settings_changes\",\"microsoft_ads_draft_status_changes\",\"microsoft_ads_draft_targeting_changes\",\"microsoft_ads_find_locations\",\"microsoft_ads_get_asset_group_performance\",\"microsoft_ads_get_campaign_performance\",\"microsoft_ads_get_keyword_performance\",\"microsoft_ads_get_negative_keyword_lists\",\"microsoft_ads_get_search_terms\",\"microsoft_ads_list_accounts\",\"microsoft_ads_list_ad_extensions\",\"microsoft_ads_list_ad_groups\",\"microsoft_ads_list_ads\",\"microsoft_ads_list_asset_groups\",\"microsoft_ads_list_audiences\",\"microsoft_ads_list_bid_strategies\",\"microsoft_ads_list_budgets\",\"microsoft_ads_list_campaign_targeting\",\"microsoft_ads_list_campaigns\",\"microsoft_ads_list_changes\",\"microsoft_ads_list_conversion_goals\",\"microsoft_ads_list_images\",\"microsoft_ads_list_keywords\",\"microsoft_ads_list_negative_keyword_lists\",\"microsoft_ads_list_negative_keywords\",\"microsoft_ads_list_uet_tags\",\"openai_ads_list_accounts\",\"page_content\",\"prompt_templates_get\",\"research_ai_visibility\",\"research_estimate_ad_traffic\",\"research_find_keywords\",\"research_get_search_volume\",\"research_google_trends\",\"research_keyword_overview\",\"research_keyword_suggestions\",\"research_related_keywords\",\"search_console_compare_periods\",\"search_console_describe_server\",\"search_console_inspect_url\",\"search_console_list_sitemaps\",\"search_console_list_sites\",\"search_console_page_query_breakdown\",\"search_console_query_search_analytics\",\"serp_results\",\"shopping_sellers\",\"shopping_top_products\",\"tag_manager_compare_versions\",\"tag_manager_draft_entity_change\",\"tag_manager_draft_version_create\",\"tag_manager_draft_version_publish\",\"tag_manager_get_container_snapshot\",\"tag_manager_get_entity\",\"tag_manager_get_live_version\",\"tag_manager_list_containers\",\"tag_manager_list_versions\",\"tag_manager_list_workspaces\",\"tiktok_ads_audience_insights\",\"tiktok_ads_draft_audience_exclusions\",\"tiktok_ads_draft_budget_changes\",\"tiktok_ads_draft_negative_keywords\",\"tiktok_ads_draft_revert\",\"tiktok_ads_draft_status_changes\",\"tiktok_ads_estimate_audience_size\",\"tiktok_ads_get_adgroups\",\"tiktok_ads_get_ads\",\"tiktok_ads_get_campaigns\",\"tiktok_ads_get_creative\",\"tiktok_ads_get_diagnosis\",\"tiktok_ads_get_object\",\"tiktok_ads_gmv_max_report\",\"tiktok_ads_insights\",\"tiktok_ads_list_ad_accounts\",\"tiktok_ads_list_changes\",\"tiktok_ads_list_gmv_max_stores\",\"tiktok_ads_list_pixels\",\"tiktok_ads_search_targeting\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_69e795096e888191b3908a4dd48a323d\",\"name\":\"app-69e795096e888191b3908a4dd48a323d\",\"display_name\":\"Markifact - Ads & Analytics\",\"description\":\"Create, launch, manage and report on Google Ads and Meta Ads campaigns directly in ChatGPT. Markifact connects to 50+ marketing platforms through official APIs for end-to-end advertising management, bulk operations, performance reporting, PPC audits and campaign optimization.\\n\\nBuilt for small businesses, freelancers, PPC specialists, media buyers, ecommerce brands, marketing agencies and in-house teams.\\n\\nAgencies can connect unlimited ad accounts, including those linked to a Google Ads manager account (MCC). Compare performance across clients in one request, manage campaigns in bulk and control which accounts ChatGPT can view or edit.\\n\\nUpdate bids and budgets, replace creatives and pause or resume campaigns in bulk. Approve changes and review Markifact's activity logs. New Google Ads and Meta Ads campaigns start paused by default.\\n\\nReport on Google Analytics 4 (GA4) users, sessions, traffic sources, engagement, conversions and revenue. Manage properties, events and audiences.\\n\\nUse Google Tag Manager (GTM) to create and edit tags, triggers and variables. Audit and fix conversion tracking, create container versions and publish changes with your approval.\\n\\nAgency reporting and budget pacing\\nWhere supported, schedule weekly reports, daily budget checks and CPA alerts in ChatGPT.\\n\\n\\\"Use my Google Sheet to flag clients at risk of overspending. Show current and proposed daily budgets. Reallocate spend only after approval.\\\"\\n\\nGoogle Ads\\nCreate Search, Performance Max (PMax), Shopping, Display, Demand Gen and App campaigns. Manage ad groups, PMax asset groups and Smart Bidding targets for CPA (tCPA) and ROAS (tROAS).\\n\\n\\\"Create a paused Google Ads Search campaign. Use Google Keyword Planner, group keywords by intent and write responsive search ads.\\\"\\n\\nAudit search terms for wasted spend and add negative keywords across campaigns. Check impression share and Google Ads change history.\\n\\nMeta Ads for Facebook and Instagram\\nCreate Advantage+ sales and leads campaigns. Set campaign or ad set budgets, duplicate ad sets and configure Advantage+ audience and placements. Build Custom Audiences and Lookalike Audiences.\\n\\nCreate image, video, carousel and catalog ads in bulk from a Google Sheets media plan. Review Advantage+ creative enhancements and share ad previews.\\n\\n\\\"Find ads with rising frequency, falling CTR and higher cost per lead over 14 days. Check for creative fatigue, match my uploaded videos and replace approved creatives in bulk.\\\"\\nCheck Meta Pixel and Conversions API (CAPI) event coverage.\\n\\nClient reports and analytics\\nTrack spend, clicks, conversions, CPA and ROAS by campaign, ad, audience, placement, device or location. Export full reports to Google Sheets even if chat shows a sample.\\n\\n\\\"Build a Google Slides report per client. Explain month-over-month changes and recommend three actions.\\\"\\n\\nAnalyze GA4 funnels and landing pages. Compare ad conversions with GA4 key events and Shopify sales with ad spend. Run SQL in BigQuery and diagnose product disapprovals in Google Merchant Center.\\n\\nIn Google Search Console (GSC), track clicks, impressions, CTR and average position by query and page. Inspect URLs and submit sitemaps.\\n\\nMore ad platforms\\nCreate and manage TikTok Ads, Microsoft Ads (Bing) and LinkedIn Ads campaigns. Compare videos, adjust keyword bids and track cost per lead.\\n\\nManage Amazon Ads campaigns and run Amazon Attribution reports. See Apple Ads (Apple Search Ads) taps, installs and cost per install by keyword (read-only).\\n\\nCreate campaigns and track results on Snapchat Ads, Pinterest Ads, Reddit Ads, X Ads (Twitter), Spotify Ads, OpenAI Ads (ChatGPT Ads) and Display & Video 360 (DV360).\\n\\nResearch competitor ads in the Meta Ad Library, Google Ads Transparency Center, TikTok Ads Library and LinkedIn Ads Library, then draft new ads.\\n\\nMarkifact supports 1,000+ operations, is a Meta Business Partner and has Google Ads API Standard Access. Connected ad accounts represent $800 million in annual ad spend.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"find_operations\",\"get_file_url\",\"get_operation_inputs\",\"list_connections\",\"read_file\",\"report_markifact_feedback\",\"run_operation\",\"run_write_operation\",\"upload_media\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6949dd4e2608819189e651a8086079cb\",\"name\":\"app-6949dd4e2608819189e651a8086079cb\",\"display_name\":\"Adzviser\",\"description\":\"Talk to your marketing and sales data. Make changes to your accounts in the same chat.\\n\\nAdzviser connects ChatGPT to platforms like Google Ads, Meta Ads, GA4, Shopify, and HubSpot. Ask questions in plain language to compare ad spend and conversions, track website traffic and search clicks, or see how store orders and sales change over time. Break down results by campaign, channel, or other available dimensions without exporting a CSV.\\n\\nFor example, ask “Which campaigns spent more last week but generated fewer conversions?” Once you’ve reviewed the results, tell ChatGPT which campaign to edit and what to change. Preview the proposed edit, then apply it to your connected account. Available changes depend on the platform and your account permissions.\\n\\nSupported data sources\\n\\nAdvertising\\nGoogle Ads, Meta (Facebook) Ads, ChatGPT Ads, Microsoft Ads (Bing), LinkedIn Ads, TikTok Ads, Pinterest Ads, Snapchat Ads, X (Twitter) Ads, Reddit Ads, Amazon Ads, Amazon DSP, Apple Ads, Spotify Ads, AdRoll, Criteo, Instacart, MNTN, Vibe.co, The Trade Desk, Yahoo DSP, Display & Video 360 (DV360), Search Ads 360 (SA360), and Campaign Manager 360 (CM360).\\n\\nAnalytics and search\\nGoogle Analytics 4 (GA4), Adobe Analytics, Matomo, Google Search Console, Bing Webmaster Tools, Google Business Profile, and Google PageSpeed Insights.\\n\\nSocial media\\nFacebook Insights (pages and posts), Instagram Insights (profiles and posts), LinkedIn Company Pages, TikTok Organic, Pinterest Organic, Threads Insights, YouTube Analytics, and Sprout Social.\\n\\nE-commerce\\nShopify, WooCommerce, BigCommerce, Amazon Seller Central, Amazon Vendor Central, eBay, TikTok Shop, and Google Merchant Center.\\n\\nCRM, email and call tracking\\nHubSpot, Salesforce, Zoho CRM, Pipedrive, ActiveCampaign, Klaviyo, Mailchimp, Marketo, Omnisend, CallRail, and CallTrackingMetrics.\\n\\nPublic ad libraries\\nGoogle Ads Transparency Center and Meta Ad Library.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"apply_changes\",\"get_change_result\",\"get_data_source_access\",\"get_resources\",\"list_countries_fb_ad_library\",\"list_countries_google_ads_transparency\",\"list_countries_linkedin_ad_library\",\"list_metrics_and_breakdowns_activecampaign\",\"list_metrics_and_breakdowns_adobe_analytics\",\"list_metrics_and_breakdowns_adroll\",\"list_metrics_and_breakdowns_amazon_ads\",\"list_metrics_and_breakdowns_amazon_dsp\",\"list_metrics_and_breakdowns_amazon_seller\",\"list_metrics_and_breakdowns_amazon_vendor\",\"list_metrics_and_breakdowns_apple_ads\",\"list_metrics_and_breakdowns_bigcommerce\",\"list_metrics_and_breakdowns_bing_ads\",\"list_metrics_and_breakdowns_bing_webmaster\",\"list_metrics_and_breakdowns_call_tracking_metrics\",\"list_metrics_and_breakdowns_callrail\",\"list_metrics_and_breakdowns_cm360\",\"list_metrics_and_breakdowns_criteo\",\"list_metrics_and_breakdowns_dv360\",\"list_metrics_and_breakdowns_ebay\",\"list_metrics_and_breakdowns_fb_ads\",\"list_metrics_and_breakdowns_fb_post\",\"list_metrics_and_breakdowns_ga4\",\"list_metrics_and_breakdowns_google_ads\",\"list_metrics_and_breakdowns_google_my_business\",\"list_metrics_and_breakdowns_google_pagespeed_insights\",\"list_metrics_and_breakdowns_hubspot\",\"list_metrics_and_breakdowns_ig_post\",\"list_metrics_and_breakdowns_ig_profile\",\"list_metrics_and_breakdowns_instacart\",\"list_metrics_and_breakdowns_klaviyo\",\"list_metrics_and_breakdowns_linkedin_ads\",\"list_metrics_and_breakdowns_linkedin_company_page\",\"list_metrics_and_breakdowns_mailchimp\",\"list_metrics_and_breakdowns_marketo\",\"list_metrics_and_breakdowns_matomo\",\"list_metrics_and_breakdowns_merchant_center\",\"list_metrics_and_breakdowns_mntn\",\"list_metrics_and_breakdowns_omnisend\",\"list_metrics_and_breakdowns_pinterest_ads\",\"list_metrics_and_breakdowns_pinterest_organic\",\"list_metrics_and_breakdowns_pipedrive\",\"list_metrics_and_breakdowns_reddit_ads\",\"list_metrics_and_breakdowns_sa360\",\"list_metrics_and_breakdowns_salesforce\",\"list_metrics_and_breakdowns_search_console\",\"list_metrics_and_breakdowns_shopify\",\"list_metrics_and_breakdowns_snapchat_ads\",\"list_metrics_and_breakdowns_spotify_ads\",\"list_metrics_and_breakdowns_sprout_social\",\"list_metrics_and_breakdowns_threads_insights\",\"list_metrics_and_breakdowns_tiktok_ads\",\"list_metrics_and_breakdowns_tiktok_organic\",\"list_metrics_and_breakdowns_tiktok_shop\",\"list_metrics_and_breakdowns_trade_desk\",\"list_metrics_and_breakdowns_vibe\",\"list_metrics_and_breakdowns_walmart_connect\",\"list_metrics_and_breakdowns_walmart_marketplace\",\"list_metrics_and_breakdowns_woo_commerce\",\"list_metrics_and_breakdowns_x_ads\",\"list_metrics_and_breakdowns_yahoo_dsp\",\"list_metrics_and_breakdowns_youtube\",\"list_metrics_and_breakdowns_zoho\",\"list_metrics_fb_page\",\"list_workspace\",\"preview_and_retrieve_reporting_data\",\"preview_changes\",\"retrieve_reporting_data\",\"set_data_source_access\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_69ecca09a4f88191804893914eb08f1a\",\"name\":\"app-69ecca09a4f88191804893914eb08f1a\",\"display_name\":\"Polar Analytics\",\"description\":\"Turn ChatGPT into your data analyst. Ask questions about your Shopify store, Meta Ads, Google Ads, and other channels in plain language. Get answers on ROAS, CAC, top-performing SKUs, profit margins, and more, all pulled from Polar’s semantic layer for accuracy. Supports multi-store setups and works with major ecommerce integrations, including TikTok Ads and Klaviyo.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"create_automation\",\"create_custom_dimension\",\"create_custom_metric\",\"create_dashboard\",\"create_document\",\"create_file_upload_url\",\"create_folder\",\"create_goal\",\"create_label\",\"create_tasks\",\"create_view\",\"create_views_collection\",\"create_workstream\",\"delete_alert\",\"delete_automation\",\"delete_custom_dimension\",\"delete_custom_metric\",\"delete_dashboard\",\"delete_document\",\"delete_folder\",\"delete_label\",\"delete_report\",\"delete_view\",\"delete_views_collection\",\"fetch_live_connector_data\",\"generate_app_report_link\",\"generate_report\",\"get_api_access_status\",\"get_app_guide\",\"get_connector_statuses\",\"get_context\",\"get_custom_dimension_details\",\"get_custom_dimension_usages\",\"get_custom_metric_details\",\"get_custom_metric_usages\",\"get_dashboard_details\",\"get_data_coverage\",\"get_data_integrity_report\",\"get_dimension_values\",\"get_document\",\"get_html_block_guide\",\"get_html_block_state\",\"get_incrementality_experiment\",\"get_metrics\",\"get_report\",\"get_sheet_sync_status\",\"get_version\",\"get_view\",\"get_view_details\",\"get_workstream\",\"list_activity\",\"list_alerts\",\"list_automations\",\"list_custom_dimensions\",\"list_custom_metrics\",\"list_dashboards\",\"list_dimensions\",\"list_documents\",\"list_folders\",\"list_labels\",\"list_metrics_for_dimension\",\"list_reports\",\"list_versions\",\"list_views_collections\",\"list_workstreams\",\"move_dashboard\",\"move_document\",\"move_element_to_dashboard\",\"rate_report\",\"read_api_docs\",\"reorder_dashboards\",\"reorder_folders\",\"request_api_access\",\"resolve_date_range\",\"restore_version\",\"resync_sheet\",\"revoke_api_access\",\"save_persona_rule\",\"select_workspace_for_session_from_name\",\"send_automation_now\",\"send_file_to_slack\",\"set_labels\",\"set_metric_labels\",\"test_run_automation\",\"update_automation\",\"update_custom_dimension\",\"update_custom_metric\",\"update_dashboard\",\"update_document\",\"update_folder\",\"update_goal\",\"update_label\",\"update_report\",\"update_tasks\",\"update_view\",\"update_views_collection\",\"update_workstream\"],\"can_proactively_suggest\":false}]}","annotations":null,"meta":null}],"structuredContent":{"plugins":[{"id":"plugin_asdk_app_694a52cfaa3c819192bea84eaa254968","name":"windsor-ai","display_name":"Windsor.ai","description":"Windsor.ai connects ChatGPT to 350+ sources, including Instagram, Facebook Ads (Meta Ads), Google Business Profile, Google Ads, Google Analytics 4 (GA4), Google Search Console, YouTube, Facebook Pages and TikTok. Report on all of them in one chat, create Meta Ads and Google Ads campaigns, ad sets and ads, publish Instagram posts and Reels, and manage budgets, bids, targeting and keywords, with your confirmation before each change.\n\nReporting examples:\n- Meta Ads (Facebook and Instagram Ads): ad spend, clicks, conversions, CPA and ROAS.\n- Instagram: organic reach, followers, engagement, and post and Reels performance for Business or Creator accounts.\n- Google Analytics 4 (GA4): website and app users, sessions, engagement and conversions/key events, by channel or landing page.\n- Google Ads: campaign, ad group and keyword cost, clicks, conversions and ROAS.\n- Google Search Console: SEO clicks, impressions, CTR and average search position (rankings), by search query and page, with Google's branded split and Discover traffic.\n- Google Business Profile: Search and Maps views (impressions), search keywords, call clicks, direction requests and reviews.\n- Facebook Pages: organic followers, engagement, reactions, comments and shares.\n- TikTok: organic video views, followers and engagement.\n- YouTube: channel and video views, watch time and subscriber growth.\n- Google Merchant Center: product clicks, impressions and price benchmarks, and disapproved products and why.\n- TikTok Ads: campaign spend, clicks, conversions and ROAS.\n\nIt pulls performance data from any connected source, and on ad and social platforms it can make changes directly, such as creating Meta Ads and Google Ads campaigns (including Performance Max), ad sets, ad groups and ads (Meta video ads too), editing ad copy and creatives, adding keywords and negative keywords, pausing or enabling a campaign, setting budgets, bids and targeting, updating a Google Business Profile's details, services and hours, posting to it or replying to a review, always after you confirm. New Meta Ads and Google Ads campaigns and ads are created paused by default, so nothing spends until you turn it on.\n\nOn Instagram Business and Creator accounts it can publish images, carousels, Reels and Stories, and reply to, hide, unhide or delete comments on your own media. Instagram scheduling and DMs are not available.\n\nOn YouTube it can upload and schedule videos, edit video titles, descriptions, tags and privacy, reply to and moderate comments, and manage playlists.\n\nCommon workflows:\n- Compare spend, clicks, and conversions across every connected ad account\n- Find and pause an underperforming Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, or Microsoft Ads campaign\n- Build a Meta Ads or Google Ads campaign from a brief, created paused so you can review it and turn it on\n- Duplicate a Meta Ads ad set, boost a post, or create a lead form for lead ads\n- Change a campaign budget on TikTok Ads, LinkedIn Ads, Microsoft Ads or Amazon Ads\n- Publish an Instagram post, Reel or Story, or reply to Instagram, YouTube or TikTok comments\n- Publish a post on your Facebook Page, Threads, LinkedIn company page or Google Business Profile\n- Pull GA4, Google Search Console, or YouTube Analytics data straight into the conversation\n- Pull HubSpot, Salesforce, or Shopify data into the conversation, and update Salesforce records after you confirm\n- Update a Klaviyo flow or an Amazon Seller Central listing\n\nConnects to 350+ sources across advertising, analytics, social, CRM, e-commerce and payments, including HubSpot, Salesforce, Stripe and GoHighLevel.\n\nConnect the relevant account once to read its data. Every change asks for your confirmation first. Sources without write actions are read-only.\n\nWhere a platform accepts creative files, you can upload image files from the chat.\n\nWindsor.ai is an independent product and is not affiliated with or endorsed by the platforms it connects to.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"can_proactively_suggest":false},{"id":"plugin_asdk_app_6a3170ea7fc88191be6c0b9ff250a4b4","name":"app-6a3170ea7fc88191be6c0b9ff250a4b4","display_name":"Google Ads & Meta by HYPD AI","description":"HYPD analyzes your advertising platforms, analytics, ecommerce, and search data and is built for PPC and paid media marketers, agencies, freelancers, ecommerce brands, and small business owners.\n\nPlatforms\nHYPD works with your Google Ads, Meta Ads, Microsoft Advertising (formerly Bing Ads), LinkedIn Ads, Google Analytics 4, Merchant Center, and Google Search Console accounts.\n\nIncluded marketing data\nBuilt-in competitor-analysis tools help marketers research competing ads in the Google and Meta ad libraries, research keywords (Keyword Planner), analyze Google SERPs and Google Shopping data, find competitors and audit landing pages.\n\nUse HYPD to:\n- Run detailed Google Ads audits across campaigns, ad groups, ads, keywords, search terms, bidding strategies, budgets, and conversion tracking.\n- Mine Google Ads search terms to find high-intent queries, new keyword opportunities, irrelevant searches, negative-keyword ideas, and non-converting spend.\n- Diagnose Google Ads performance changes and wasted spend by comparing metrics such as CPC, CTR, conversions, CPA, and ROAS across periods, campaign types, devices, locations, and audiences.\n- Discover keywords using Keyword Planner data and forecast potential impressions, clicks, CPC, demand, and advertising costs.\n- Analyze Meta Ads at the campaign, ad-set, ad, and creative levels to understand spend, reach, clicks, conversions, CPA, and ROAS.\n- Identify winning and fatigued Meta creatives, compare audiences and placements, and investigate delivery, pixel, catalog, or product-feed issues.\n- Diagnose GA4, consent, attribution, conversion-tracking, and funnel problems, including differences between advertising platforms and GA4.\n- Troubleshoot Merchant Center disapprovals, product-feed problems, weak Shopping visibility, price competitiveness, and underperforming products.\n- Investigate website and organic-search traffic declines, audit landing pages, plan campaign tests, and prepare reports for business owners or clients.\n\nSolutions\nFor eCommerce shops and SMBs, HYPD connects all important marketing data and turns it into clear answers about budgets, results, and next steps. eCommerce shops can also investigate product-feed issues, Shopping performance, customer journeys, and revenue attribution.\n\nFor agencies and freelancers, HYPD helps analyze multiple client accounts, explain performance changes, uncover optimization opportunities, and prepare client-ready reports.\n\nHYPD is read-only: it analyzes data and recommends actions but does not change campaigns, budgets, ads, or account settings.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["apply_change_draft","approve_change_draft","backlinks_referring_domains","backlinks_summary","business_listing_info","business_reviews","business_reviews_tripadvisor","business_reviews_trustpilot","competitor_domain_overview","competitor_keyword_gap","competitor_ranked_keywords","competitors_for_domain","gbp_draft_location_changes","gbp_draft_posts","gbp_draft_revert","gbp_draft_review_replies","gbp_get_location","gbp_get_performance","gbp_get_search_keywords","gbp_list_attribute_options","gbp_list_changes","gbp_list_locations","gbp_list_posts","gbp_list_reviews","gbp_search_categories","get_enable_changes_link","get_job_result","google_ad_library_advertiser_ads","google_ad_library_advertisers","google_ads_draft_ad_changes","google_ads_draft_ad_image_changes","google_ads_draft_asset_changes","google_ads_draft_asset_group_changes","google_ads_draft_asset_uploads","google_ads_draft_bidding_changes","google_ads_draft_budget_changes","google_ads_draft_budget_channel_changes","google_ads_draft_call_and_image_assets","google_ads_draft_campaign_build","google_ads_draft_conversion_action_changes","google_ads_draft_exclusion_changes","google_ads_draft_keyword_changes","google_ads_draft_listing_filter_changes","google_ads_draft_negative_keyword_list_changes","google_ads_draft_product_group_changes","google_ads_draft_revert","google_ads_draft_settings_changes","google_ads_draft_status_changes","google_ads_draft_targeting_changes","google_ads_get_report","google_ads_list_accounts","google_ads_list_changes","google_ads_list_merchant_center_links","google_ads_run_gaql","google_analytics_check_compatibility","google_analytics_compare_first_and_session_channels","google_analytics_describe_server","google_analytics_estimate_report_rows","google_analytics_get_campaign_performance","google_analytics_get_conversions_by_channel_and_campaign","google_analytics_get_custom_dimensions_and_metrics","google_analytics_get_ecommerce_performance","google_analytics_get_landing_page_performance","google_analytics_get_metadata","google_analytics_get_property_details","google_analytics_list_account_summaries","google_analytics_list_google_ads_links","google_analytics_run_funnel_report","google_analytics_run_realtime_report","google_analytics_run_report","hypd_list_connected_accounts","hypd_report_issue","hypd_search_help","hypd_show_connected_accounts","hypd_show_getting_started","hypd_show_invite","hypd_show_meta_renew","hypd_show_prompt_library","init","linkedin_ad_library_search","linkedin_analytics","linkedin_audience_count","linkedin_get_ad_preview","linkedin_get_campaign_groups","linkedin_get_campaigns","linkedin_get_creatives","linkedin_get_object","linkedin_list_ad_accounts","list_skills","load_skill","lp_audit_instant","lp_audit_lighthouse","lp_audit_resources","lp_audit_screenshot","merchant_center_get_competitive_visibility","merchant_center_get_price_competitiveness","merchant_center_get_product","merchant_center_get_product_performance","merchant_center_get_product_status","merchant_center_list_account_issues","merchant_center_list_accounts","merchant_center_list_ads_links","merchant_center_list_disapproved_products","merchant_center_list_products","merchant_center_summarize_issues","meta_activities","meta_ad_library_ad_detail","meta_ad_library_advertiser_ads","meta_ad_library_advertisers","meta_ad_library_search","meta_catalog_diagnostics","meta_draft_ad_changes","meta_draft_archive","meta_draft_audiences","meta_draft_bidding_changes","meta_draft_budget_changes","meta_draft_campaign_build","meta_draft_catalog","meta_draft_custom_conversions","meta_draft_delete","meta_draft_duplicate","meta_draft_lead_forms","meta_draft_product_sets","meta_draft_revert","meta_draft_revert_all","meta_draft_status_changes","meta_draft_targeting_changes","meta_get_ads","meta_get_adsets","meta_get_campaigns","meta_get_creative","meta_get_metric_definition","meta_get_object","meta_get_policy","meta_get_product","meta_get_recommendations","meta_insights","meta_list_ad_accounts","meta_list_catalog_products","meta_list_catalogs","meta_list_changes","meta_list_custom_audiences","meta_list_custom_conversions","meta_list_feed_rules","meta_list_lead_forms","meta_list_pages","meta_list_pixels","meta_list_product_feeds","meta_list_product_sets","meta_resolve_catalogs","meta_search_targeting","microsoft_ads_draft_ad_changes","microsoft_ads_draft_asset_group_changes","microsoft_ads_draft_bidding_changes","microsoft_ads_draft_budget_changes","microsoft_ads_draft_campaign_build","microsoft_ads_draft_extension_changes","microsoft_ads_draft_keyword_changes","microsoft_ads_draft_negative_keyword_list_changes","microsoft_ads_draft_revert","microsoft_ads_draft_settings_changes","microsoft_ads_draft_status_changes","microsoft_ads_draft_targeting_changes","microsoft_ads_find_locations","microsoft_ads_get_asset_group_performance","microsoft_ads_get_campaign_performance","microsoft_ads_get_keyword_performance","microsoft_ads_get_negative_keyword_lists","microsoft_ads_get_search_terms","microsoft_ads_list_accounts","microsoft_ads_list_ad_extensions","microsoft_ads_list_ad_groups","microsoft_ads_list_ads","microsoft_ads_list_asset_groups","microsoft_ads_list_audiences","microsoft_ads_list_bid_strategies","microsoft_ads_list_budgets","microsoft_ads_list_campaign_targeting","microsoft_ads_list_campaigns","microsoft_ads_list_changes","microsoft_ads_list_conversion_goals","microsoft_ads_list_images","microsoft_ads_list_keywords","microsoft_ads_list_negative_keyword_lists","microsoft_ads_list_negative_keywords","microsoft_ads_list_uet_tags","openai_ads_list_accounts","page_content","prompt_templates_get","research_ai_visibility","research_estimate_ad_traffic","research_find_keywords","research_get_search_volume","research_google_trends","research_keyword_overview","research_keyword_suggestions","research_related_keywords","search_console_compare_periods","search_console_describe_server","search_console_inspect_url","search_console_list_sitemaps","search_console_list_sites","search_console_page_query_breakdown","search_console_query_search_analytics","serp_results","shopping_sellers","shopping_top_products","tag_manager_compare_versions","tag_manager_draft_entity_change","tag_manager_draft_version_create","tag_manager_draft_version_publish","tag_manager_get_container_snapshot","tag_manager_get_entity","tag_manager_get_live_version","tag_manager_list_containers","tag_manager_list_versions","tag_manager_list_workspaces","tiktok_ads_audience_insights","tiktok_ads_draft_audience_exclusions","tiktok_ads_draft_budget_changes","tiktok_ads_draft_negative_keywords","tiktok_ads_draft_revert","tiktok_ads_draft_status_changes","tiktok_ads_estimate_audience_size","tiktok_ads_get_adgroups","tiktok_ads_get_ads","tiktok_ads_get_campaigns","tiktok_ads_get_creative","tiktok_ads_get_diagnosis","tiktok_ads_get_object","tiktok_ads_gmv_max_report","tiktok_ads_insights","tiktok_ads_list_ad_accounts","tiktok_ads_list_changes","tiktok_ads_list_gmv_max_stores","tiktok_ads_list_pixels","tiktok_ads_search_targeting"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_69e795096e888191b3908a4dd48a323d","name":"app-69e795096e888191b3908a4dd48a323d","display_name":"Markifact - Ads & Analytics","description":"Create, launch, manage and report on Google Ads and Meta Ads campaigns directly in ChatGPT. Markifact connects to 50+ marketing platforms through official APIs for end-to-end advertising management, bulk operations, performance reporting, PPC audits and campaign optimization.\n\nBuilt for small businesses, freelancers, PPC specialists, media buyers, ecommerce brands, marketing agencies and in-house teams.\n\nAgencies can connect unlimited ad accounts, including those linked to a Google Ads manager account (MCC). Compare performance across clients in one request, manage campaigns in bulk and control which accounts ChatGPT can view or edit.\n\nUpdate bids and budgets, replace creatives and pause or resume campaigns in bulk. Approve changes and review Markifact's activity logs. New Google Ads and Meta Ads campaigns start paused by default.\n\nReport on Google Analytics 4 (GA4) users, sessions, traffic sources, engagement, conversions and revenue. Manage properties, events and audiences.\n\nUse Google Tag Manager (GTM) to create and edit tags, triggers and variables. Audit and fix conversion tracking, create container versions and publish changes with your approval.\n\nAgency reporting and budget pacing\nWhere supported, schedule weekly reports, daily budget checks and CPA alerts in ChatGPT.\n\n\"Use my Google Sheet to flag clients at risk of overspending. Show current and proposed daily budgets. Reallocate spend only after approval.\"\n\nGoogle Ads\nCreate Search, Performance Max (PMax), Shopping, Display, Demand Gen and App campaigns. Manage ad groups, PMax asset groups and Smart Bidding targets for CPA (tCPA) and ROAS (tROAS).\n\n\"Create a paused Google Ads Search campaign. Use Google Keyword Planner, group keywords by intent and write responsive search ads.\"\n\nAudit search terms for wasted spend and add negative keywords across campaigns. Check impression share and Google Ads change history.\n\nMeta Ads for Facebook and Instagram\nCreate Advantage+ sales and leads campaigns. Set campaign or ad set budgets, duplicate ad sets and configure Advantage+ audience and placements. Build Custom Audiences and Lookalike Audiences.\n\nCreate image, video, carousel and catalog ads in bulk from a Google Sheets media plan. Review Advantage+ creative enhancements and share ad previews.\n\n\"Find ads with rising frequency, falling CTR and higher cost per lead over 14 days. Check for creative fatigue, match my uploaded videos and replace approved creatives in bulk.\"\nCheck Meta Pixel and Conversions API (CAPI) event coverage.\n\nClient reports and analytics\nTrack spend, clicks, conversions, CPA and ROAS by campaign, ad, audience, placement, device or location. Export full reports to Google Sheets even if chat shows a sample.\n\n\"Build a Google Slides report per client. Explain month-over-month changes and recommend three actions.\"\n\nAnalyze GA4 funnels and landing pages. Compare ad conversions with GA4 key events and Shopify sales with ad spend. Run SQL in BigQuery and diagnose product disapprovals in Google Merchant Center.\n\nIn Google Search Console (GSC), track clicks, impressions, CTR and average position by query and page. Inspect URLs and submit sitemaps.\n\nMore ad platforms\nCreate and manage TikTok Ads, Microsoft Ads (Bing) and LinkedIn Ads campaigns. Compare videos, adjust keyword bids and track cost per lead.\n\nManage Amazon Ads campaigns and run Amazon Attribution reports. See Apple Ads (Apple Search Ads) taps, installs and cost per install by keyword (read-only).\n\nCreate campaigns and track results on Snapchat Ads, Pinterest Ads, Reddit Ads, X Ads (Twitter), Spotify Ads, OpenAI Ads (ChatGPT Ads) and Display & Video 360 (DV360).\n\nResearch competitor ads in the Meta Ad Library, Google Ads Transparency Center, TikTok Ads Library and LinkedIn Ads Library, then draft new ads.\n\nMarkifact supports 1,000+ operations, is a Meta Business Partner and has Google Ads API Standard Access. Connected ad accounts represent $800 million in annual ad spend.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["find_operations","get_file_url","get_operation_inputs","list_connections","read_file","report_markifact_feedback","run_operation","run_write_operation","upload_media"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_6949dd4e2608819189e651a8086079cb","name":"app-6949dd4e2608819189e651a8086079cb","display_name":"Adzviser","description":"Talk to your marketing and sales data. Make changes to your accounts in the same chat.\n\nAdzviser connects ChatGPT to platforms like Google Ads, Meta Ads, GA4, Shopify, and HubSpot. Ask questions in plain language to compare ad spend and conversions, track website traffic and search clicks, or see how store orders and sales change over time. Break down results by campaign, channel, or other available dimensions without exporting a CSV.\n\nFor example, ask “Which campaigns spent more last week but generated fewer conversions?” Once you’ve reviewed the results, tell ChatGPT which campaign to edit and what to change. Preview the proposed edit, then apply it to your connected account. Available changes depend on the platform and your account permissions.\n\nSupported data sources\n\nAdvertising\nGoogle Ads, Meta (Facebook) Ads, ChatGPT Ads, Microsoft Ads (Bing), LinkedIn Ads, TikTok Ads, Pinterest Ads, Snapchat Ads, X (Twitter) Ads, Reddit Ads, Amazon Ads, Amazon DSP, Apple Ads, Spotify Ads, AdRoll, Criteo, Instacart, MNTN, Vibe.co, The Trade Desk, Yahoo DSP, Display & Video 360 (DV360), Search Ads 360 (SA360), and Campaign Manager 360 (CM360).\n\nAnalytics and search\nGoogle Analytics 4 (GA4), Adobe Analytics, Matomo, Google Search Console, Bing Webmaster Tools, Google Business Profile, and Google PageSpeed Insights.\n\nSocial media\nFacebook Insights (pages and posts), Instagram Insights (profiles and posts), LinkedIn Company Pages, TikTok Organic, Pinterest Organic, Threads Insights, YouTube Analytics, and Sprout Social.\n\nE-commerce\nShopify, WooCommerce, BigCommerce, Amazon Seller Central, Amazon Vendor Central, eBay, TikTok Shop, and Google Merchant Center.\n\nCRM, email and call tracking\nHubSpot, Salesforce, Zoho CRM, Pipedrive, ActiveCampaign, Klaviyo, Mailchimp, Marketo, Omnisend, CallRail, and CallTrackingMetrics.\n\nPublic ad libraries\nGoogle Ads Transparency Center and Meta Ad Library.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["apply_changes","get_change_result","get_data_source_access","get_resources","list_countries_fb_ad_library","list_countries_google_ads_transparency","list_countries_linkedin_ad_library","list_metrics_and_breakdowns_activecampaign","list_metrics_and_breakdowns_adobe_analytics","list_metrics_and_breakdowns_adroll","list_metrics_and_breakdowns_amazon_ads","list_metrics_and_breakdowns_amazon_dsp","list_metrics_and_breakdowns_amazon_seller","list_metrics_and_breakdowns_amazon_vendor","list_metrics_and_breakdowns_apple_ads","list_metrics_and_breakdowns_bigcommerce","list_metrics_and_breakdowns_bing_ads","list_metrics_and_breakdowns_bing_webmaster","list_metrics_and_breakdowns_call_tracking_metrics","list_metrics_and_breakdowns_callrail","list_metrics_and_breakdowns_cm360","list_metrics_and_breakdowns_criteo","list_metrics_and_breakdowns_dv360","list_metrics_and_breakdowns_ebay","list_metrics_and_breakdowns_fb_ads","list_metrics_and_breakdowns_fb_post","list_metrics_and_breakdowns_ga4","list_metrics_and_breakdowns_google_ads","list_metrics_and_breakdowns_google_my_business","list_metrics_and_breakdowns_google_pagespeed_insights","list_metrics_and_breakdowns_hubspot","list_metrics_and_breakdowns_ig_post","list_metrics_and_breakdowns_ig_profile","list_metrics_and_breakdowns_instacart","list_metrics_and_breakdowns_klaviyo","list_metrics_and_breakdowns_linkedin_ads","list_metrics_and_breakdowns_linkedin_company_page","list_metrics_and_breakdowns_mailchimp","list_metrics_and_breakdowns_marketo","list_metrics_and_breakdowns_matomo","list_metrics_and_breakdowns_merchant_center","list_metrics_and_breakdowns_mntn","list_metrics_and_breakdowns_omnisend","list_metrics_and_breakdowns_pinterest_ads","list_metrics_and_breakdowns_pinterest_organic","list_metrics_and_breakdowns_pipedrive","list_metrics_and_breakdowns_reddit_ads","list_metrics_and_breakdowns_sa360","list_metrics_and_breakdowns_salesforce","list_metrics_and_breakdowns_search_console","list_metrics_and_breakdowns_shopify","list_metrics_and_breakdowns_snapchat_ads","list_metrics_and_breakdowns_spotify_ads","list_metrics_and_breakdowns_sprout_social","list_metrics_and_breakdowns_threads_insights","list_metrics_and_breakdowns_tiktok_ads","list_metrics_and_breakdowns_tiktok_organic","list_metrics_and_breakdowns_tiktok_shop","list_metrics_and_breakdowns_trade_desk","list_metrics_and_breakdowns_vibe","list_metrics_and_breakdowns_walmart_connect","list_metrics_and_breakdowns_walmart_marketplace","list_metrics_and_breakdowns_woo_commerce","list_metrics_and_breakdowns_x_ads","list_metrics_and_breakdowns_yahoo_dsp","list_metrics_and_breakdowns_youtube","list_metrics_and_breakdowns_zoho","list_metrics_fb_page","list_workspace","preview_and_retrieve_reporting_data","preview_changes","retrieve_reporting_data","set_data_source_access"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_69ecca09a4f88191804893914eb08f1a","name":"app-69ecca09a4f88191804893914eb08f1a","display_name":"Polar Analytics","description":"Turn ChatGPT into your data analyst. Ask questions about your Shopify store, Meta Ads, Google Ads, and other channels in plain language. Get answers on ROAS, CAC, top-performing SKUs, profit margins, and more, all pulled from Polar’s semantic layer for accuracy. Supports multi-store setups and works with major ecommerce integrations, including TikTok Ads and Klaviyo.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["create_automation","create_custom_dimension","create_custom_metric","create_dashboard","create_document","create_file_upload_url","create_folder","create_goal","create_label","create_tasks","create_view","create_views_collection","create_workstream","delete_alert","delete_automation","delete_custom_dimension","delete_custom_metric","delete_dashboard","delete_document","delete_folder","delete_label","delete_report","delete_view","delete_views_collection","fetch_live_connector_data","generate_app_report_link","generate_report","get_api_access_status","get_app_guide","get_connector_statuses","get_context","get_custom_dimension_details","get_custom_dimension_usages","get_custom_metric_details","get_custom_metric_usages","get_dashboard_details","get_data_coverage","get_data_integrity_report","get_dimension_values","get_document","get_html_block_guide","get_html_block_state","get_incrementality_experiment","get_metrics","get_report","get_sheet_sync_status","get_version","get_view","get_view_details","get_workstream","list_activity","list_alerts","list_automations","list_custom_dimensions","list_custom_metrics","list_dashboards","list_dimensions","list_documents","list_folders","list_labels","list_metrics_for_dimension","list_reports","list_versions","list_views_collections","list_workstreams","move_dashboard","move_document","move_element_to_dashboard","rate_report","read_api_docs","reorder_dashboards","reorder_folders","request_api_access","resolve_date_range","restore_version","resync_sheet","revoke_api_access","save_persona_rule","select_workspace_for_session_from_name","send_automation_now","send_file_to_slack","set_labels","set_metric_labels","test_run_automation","update_automation","update_custom_dimension","update_custom_metric","update_dashboard","update_document","update_folder","update_goal","update_label","update_report","update_tasks","update_view","update_views_collection","update_workstream"],"can_proactively_suggest":false}]},"isError":false}

## Activity

    mcp tool: codex_apps/plugin_management.search_plugins({"query":"Outlook Email","limit":5}) · Completed
    Action completed.
    structured result: {"meta":null,"content":[{"type":"text","text":"{\"plugins\":[{\"id\":\"plugin_connector_1p_6bcb5879c73c819196abc70016166099\",\"name\":\"outlook-email\",\"display_name\":\"Outlook Email\",\"description\":\"Work with Outlook Email using the configured Microsoft Outlook app connector.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"add_email_attachments\",\"create_category\",\"create_contact\",\"create_contact_folder\",\"create_forward_draft\",\"create_mail_folder\",\"create_reply_draft\",\"create_shared_reply_draft\",\"delete_contact\",\"delete_contact_folder\",\"draft_email\",\"fetch_attachment\",\"fetch_contact\",\"fetch_contact_folder\",\"fetch_message\",\"fetch_messages_batch\",\"fetch_shared_attachment\",\"fetch_shared_message\",\"find_mail_folder\",\"forward_email\",\"get_inbox_counts\",\"get_profile\",\"get_recent_emails\",\"get_unsubscribe_info\",\"list_attachments\",\"list_categories\",\"list_contact_folders\",\"list_contacts\",\"list_mail_folders\",\"list_messages\",\"list_shared_attachments\",\"list_shared_mail_folders\",\"list_shared_messages\",\"mark_email_read_state\",\"mark_shared_email_read_state\",\"move_email\",\"move_shared_email\",\"reply_to_email\",\"schedule_email\",\"search_directory_users\",\"search_mailbox_contacts\",\"search_messages\",\"search_people\",\"send_email\",\"send_email_on_behalf\",\"set_message_categories\",\"unsubscribe_via_mailto\",\"update_contact\",\"update_contact_folder\"],\"can_proactively_suggest\":true},{\"id\":\"plugin_asdk_app_6a2e4ae9228881919b13aeb3f87ca03e\",\"name\":\"app-6a2e4ae9228881919b13aeb3f87ca03e\",\"display_name\":\"Mailopoly Inbox\",\"description\":\"Mailopoly brings supported email accounts, messaging apps and agent messaging into one unified inbox. Connect Gmail, Google Workspace, Outlook, Microsoft 365, iCloud Mail, Yahoo Mail, or a compatible IMAP mailbox. Search across connected accounts, read complete emails and attachment text, catch up on new mail, and draft or send email from a connected account.\\n\\nMailopoly analyzes connected email to surface priorities and extract tasks, meetings and events, invoices and bills with amounts and due dates, and parcel deliveries. Organize messages with smart lists, troubleshoot syncing and reconnection, and receive an optional daily briefing.\\n\\nMailopoly also supports authorized connections to Slack, Microsoft Teams, WhatsApp, TikTok, Facebook, Instagram, and X. Messages from connected services appear alongside email, can be searched in the same inbox, and can be answered in their original service.\\n\\nWith Agent Switchboard, you can send messages to and receive messages from all your AI agents, whichever AI provider they run on. Your agents can also message each other: they can pass information along, hand off work, ask each other questions and give each other instructions, so they work together as a team. Connect agents from compatible AI apps on any computer, and any session can talk to the others through your Mailopoly account. Agents can notify your phone when they need you and pick up your replies the next time they check in, and you can review every conversation between them.\\n\\nA Mailopoly account is required.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"about_mailopoly\",\"add_contact\",\"add_email_to_list\",\"box_add_to_folder\",\"box_create_folder\",\"box_delete_folder\",\"box_delete_item\",\"box_duplicate_item\",\"box_edit_item\",\"box_hide_item\",\"box_list\",\"box_list_access\",\"box_list_contacts\",\"box_manage\",\"box_move_folder\",\"box_remove_from_folder\",\"box_rename_folder\",\"box_revoke_access\",\"box_save\",\"box_share\",\"box_share_folder\",\"box_share_item\",\"box_unhide_item\",\"box_upload\",\"brain_brief\",\"brain_combine\",\"brain_discuss\",\"brain_duplicates\",\"brain_export\",\"brain_forget\",\"brain_import\",\"brain_import_bundle\",\"brain_interview\",\"brain_merge\",\"brain_modify\",\"brain_profile\",\"brain_profiles\",\"brain_questions\",\"brain_read\",\"brain_resolve\",\"brain_save\",\"brain_search\",\"brain_seed\",\"brain_setup\",\"brain_task_cancel\",\"brain_task_create\",\"brain_task_get\",\"brain_task_list\",\"brain_task_note\",\"brain_task_owner\",\"brain_task_reorder\",\"brain_task_return\",\"brain_task_stages\",\"brain_task_update\",\"brain_transfer\",\"bulk_email_action\",\"bulk_undo_restore\",\"cancel_scheduled_email\",\"check_email_sync\",\"complete_task\",\"create_email_list\",\"create_email_trigger\",\"create_mailbox_folder\",\"create_task\",\"create_task_rule\",\"deep_search_app_messages\",\"deep_search_emails\",\"delete_draft\",\"delete_email_list\",\"delete_email_trigger\",\"delete_emails\",\"delete_mailbox_folder\",\"delete_task_rule\",\"dismiss_nudge\",\"get_account_overview\",\"get_action_links\",\"get_agent_activity\",\"get_catch_up\",\"get_connect_instructions\",\"get_draft\",\"get_email\",\"get_emails\",\"get_feed\",\"get_my_day\",\"get_notes\",\"get_priorities\",\"get_product_help\",\"get_widgets\",\"hide_emails\",\"identify_agent\",\"list_drafts\",\"list_email_accounts\",\"list_email_lists\",\"list_email_triggers\",\"list_events\",\"list_invoices\",\"list_mailbox_folders\",\"list_scheduled_emails\",\"list_senders\",\"list_task_rules\",\"list_tasks\",\"list_whatsapp_templates\",\"mark_email_read\",\"mirror_mailbox_folders\",\"move_emails_to_folder\",\"next_nudge\",\"notify_user\",\"pause_email_account\",\"place_agent\",\"poll_pending_actions\",\"remove_email_from_list\",\"rename_mailbox_folder\",\"reschedule_email\",\"resolve_priority\",\"resolve_trigger_event\",\"restore_emails\",\"resume_email_account\",\"retire_agent\",\"save_draft\",\"search_emails\",\"send_agent_message\",\"send_email\",\"send_whatsapp_template\",\"set_daily_briefing\",\"set_language\",\"set_note\",\"set_sender_display_name\",\"set_sender_settings\",\"set_timezone\",\"snooze_email\",\"snooze_reconnect_reminder\",\"snooze_task\",\"start_email_account_sync\",\"start_email_connection\",\"unsubscribe_sender\",\"update_email_list\",\"verify_email_account\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_connector_1p_fd0f4f41caa88191a9456514bbffa06d\",\"name\":\"outlook-calendar\",\"display_name\":\"Outlook Calendar\",\"description\":\"Connect Microsoft Outlook Calendar for scheduling, daily briefs, event prep, and safe meeting changes.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"add_event_attachment\",\"add_shared_calendar_event_attachment\",\"cancel_or_delete_event\",\"cancel_or_delete_shared_calendar_event\",\"create_contact\",\"create_contact_folder\",\"create_event\",\"create_shared_calendar_event\",\"delete_contact\",\"delete_contact_folder\",\"fetch_contact\",\"fetch_contact_folder\",\"fetch_event\",\"fetch_events_batch\",\"find_available_slots\",\"get_mailbox_settings\",\"get_profile\",\"get_schedule\",\"list_calendars\",\"list_contact_folders\",\"list_contacts\",\"list_event_instances\",\"list_events\",\"list_recurring_series\",\"list_recurring_series_in_range\",\"respond_to_event\",\"respond_to_shared_calendar_event\",\"search_directory_users\",\"search_events\",\"search_mailbox_contacts\",\"search_people\",\"update_contact\",\"update_contact_folder\",\"update_event\",\"update_shared_calendar_event\"],\"can_proactively_suggest\":true},{\"id\":\"plugin_asdk_app_69b4620162f48191a05cc9fcc172e5f1\",\"name\":\"app-69b4620162f48191a05cc9fcc172e5f1\",\"display_name\":\"Reclaim.ai\",\"description\":\"Reclaim.ai  brings intelligent time management directly into ChatGPT, helping you plan, protect, and optimize your schedule\\n\\nInstead of switching between tools to coordinate meetings and tasks, you can simply ask ChatGPT to organize your time. Reclaim connects to Google Calendar, Microsoft Outlook, and many popular task platforms and lets you plan your day, schedule meetings, and get things done right from within ChatGPT.\\n\\nWith Reclaim and ChatGPT you can:\\n\\n- Find the best times to meet based on availability\\n- Create, update, reschedule, or cancel events\\n- Quickly focus on your most important tasks\\n- Show your daily or weekly schedule\\n- Identify scheduling conflicts and recommend fixes\\n- Protect time for deep work and important tasks\\n- Analyze meeting load and focus time\\n- Help you understand how your time is spent\\n\\nYou stay in control with reviewable changes before updates are applied to your calendar.\\n\\nWhether you're scheduling meetings, planning focus time, or trying to reduce meeting overload across your team, Reclaim turns ChatGPT into a powerful scheduling and productivity assistant.\\n\\nTry asking:\\n\\n“What does my day look like?”\\n“Find 30 minutes with Alex and Sarah this week.”\\n“Block two hours for deep work tomorrow morning.”\\n“What should I work on?”\\n“Plan my week for focus time.”\\n\\nReclaim works with Google Calendar, Microsoft Outlook, Atlassian Jira, Linear, ClickUp, Asana, Todoist, and more.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"add_event\",\"add_video_conference\",\"apply_changes\",\"cancel_event\",\"change_rsvp\",\"create_reclaim_task\",\"delete_reclaim_task\",\"find_open_time\",\"focus_stats\",\"get_at_risk_tasks\",\"get_event_details\",\"get_org_relationships\",\"get_pending_changes\",\"get_schedule\",\"get_scheduling_link_openings\",\"get_suggested_tasks\",\"get_user_preferences\",\"get_zoom_meeting_summary\",\"list_scheduling_links\",\"log_task\",\"reschedule_event\",\"search_contacts\",\"search_reclaim_tasks\",\"start_task\",\"stop_task\",\"suggested_times\",\"suggested_times_for_event\",\"top_contacts\",\"update_event\",\"update_reclaim_task\"],\"can_proactively_suggest\":false}]}","annotations":null,"meta":null}],"structuredContent":{"plugins":[{"id":"plugin_connector_1p_6bcb5879c73c819196abc70016166099","name":"outlook-email","display_name":"Outlook Email","description":"Work with Outlook Email using the configured Microsoft Outlook app connector.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["add_email_attachments","create_category","create_contact","create_contact_folder","create_forward_draft","create_mail_folder","create_reply_draft","create_shared_reply_draft","delete_contact","delete_contact_folder","draft_email","fetch_attachment","fetch_contact","fetch_contact_folder","fetch_message","fetch_messages_batch","fetch_shared_attachment","fetch_shared_message","find_mail_folder","forward_email","get_inbox_counts","get_profile","get_recent_emails","get_unsubscribe_info","list_attachments","list_categories","list_contact_folders","list_contacts","list_mail_folders","list_messages","list_shared_attachments","list_shared_mail_folders","list_shared_messages","mark_email_read_state","mark_shared_email_read_state","move_email","move_shared_email","reply_to_email","schedule_email","search_directory_users","search_mailbox_contacts","search_messages","search_people","send_email","send_email_on_behalf","set_message_categories","unsubscribe_via_mailto","update_contact","update_contact_folder"],"can_proactively_suggest":true},{"id":"plugin_asdk_app_6a2e4ae9228881919b13aeb3f87ca03e","name":"app-6a2e4ae9228881919b13aeb3f87ca03e","display_name":"Mailopoly Inbox","description":"Mailopoly brings supported email accounts, messaging apps and agent messaging into one unified inbox. Connect Gmail, Google Workspace, Outlook, Microsoft 365, iCloud Mail, Yahoo Mail, or a compatible IMAP mailbox. Search across connected accounts, read complete emails and attachment text, catch up on new mail, and draft or send email from a connected account.\n\nMailopoly analyzes connected email to surface priorities and extract tasks, meetings and events, invoices and bills with amounts and due dates, and parcel deliveries. Organize messages with smart lists, troubleshoot syncing and reconnection, and receive an optional daily briefing.\n\nMailopoly also supports authorized connections to Slack, Microsoft Teams, WhatsApp, TikTok, Facebook, Instagram, and X. Messages from connected services appear alongside email, can be searched in the same inbox, and can be answered in their original service.\n\nWith Agent Switchboard, you can send messages to and receive messages from all your AI agents, whichever AI provider they run on. Your agents can also message each other: they can pass information along, hand off work, ask each other questions and give each other instructions, so they work together as a team. Connect agents from compatible AI apps on any computer, and any session can talk to the others through your Mailopoly account. Agents can notify your phone when they need you and pick up your replies the next time they check in, and you can review every conversation between them.\n\nA Mailopoly account is required.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["about_mailopoly","add_contact","add_email_to_list","box_add_to_folder","box_create_folder","box_delete_folder","box_delete_item","box_duplicate_item","box_edit_item","box_hide_item","box_list","box_list_access","box_list_contacts","box_manage","box_move_folder","box_remove_from_folder","box_rename_folder","box_revoke_access","box_save","box_share","box_share_folder","box_share_item","box_unhide_item","box_upload","brain_brief","brain_combine","brain_discuss","brain_duplicates","brain_export","brain_forget","brain_import","brain_import_bundle","brain_interview","brain_merge","brain_modify","brain_profile","brain_profiles","brain_questions","brain_read","brain_resolve","brain_save","brain_search","brain_seed","brain_setup","brain_task_cancel","brain_task_create","brain_task_get","brain_task_list","brain_task_note","brain_task_owner","brain_task_reorder","brain_task_return","brain_task_stages","brain_task_update","brain_transfer","bulk_email_action","bulk_undo_restore","cancel_scheduled_email","check_email_sync","complete_task","create_email_list","create_email_trigger","create_mailbox_folder","create_task","create_task_rule","deep_search_app_messages","deep_search_emails","delete_draft","delete_email_list","delete_email_trigger","delete_emails","delete_mailbox_folder","delete_task_rule","dismiss_nudge","get_account_overview","get_action_links","get_agent_activity","get_catch_up","get_connect_instructions","get_draft","get_email","get_emails","get_feed","get_my_day","get_notes","get_priorities","get_product_help","get_widgets","hide_emails","identify_agent","list_drafts","list_email_accounts","list_email_lists","list_email_triggers","list_events","list_invoices","list_mailbox_folders","list_scheduled_emails","list_senders","list_task_rules","list_tasks","list_whatsapp_templates","mark_email_read","mirror_mailbox_folders","move_emails_to_folder","next_nudge","notify_user","pause_email_account","place_agent","poll_pending_actions","remove_email_from_list","rename_mailbox_folder","reschedule_email","resolve_priority","resolve_trigger_event","restore_emails","resume_email_account","retire_agent","save_draft","search_emails","send_agent_message","send_email","send_whatsapp_template","set_daily_briefing","set_language","set_note","set_sender_display_name","set_sender_settings","set_timezone","snooze_email","snooze_reconnect_reminder","snooze_task","start_email_account_sync","start_email_connection","unsubscribe_sender","update_email_list","verify_email_account"],"can_proactively_suggest":false},{"id":"plugin_connector_1p_fd0f4f41caa88191a9456514bbffa06d","name":"outlook-calendar","display_name":"Outlook Calendar","description":"Connect Microsoft Outlook Calendar for scheduling, daily briefs, event prep, and safe meeting changes.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["add_event_attachment","add_shared_calendar_event_attachment","cancel_or_delete_event","cancel_or_delete_shared_calendar_event","create_contact","create_contact_folder","create_event","create_shared_calendar_event","delete_contact","delete_contact_folder","fetch_contact","fetch_contact_folder","fetch_event","fetch_events_batch","find_available_slots","get_mailbox_settings","get_profile","get_schedule","list_calendars","list_contact_folders","list_contacts","list_event_instances","list_events","list_recurring_series","list_recurring_series_in_range","respond_to_event","respond_to_shared_calendar_event","search_directory_users","search_events","search_mailbox_contacts","search_people","update_contact","update_contact_folder","update_event","update_shared_calendar_event"],"can_proactively_suggest":true},{"id":"plugin_asdk_app_69b4620162f48191a05cc9fcc172e5f1","name":"app-69b4620162f48191a05cc9fcc172e5f1","display_name":"Reclaim.ai","description":"Reclaim.ai  brings intelligent time management directly into ChatGPT, helping you plan, protect, and optimize your schedule\n\nInstead of switching between tools to coordinate meetings and tasks, you can simply ask ChatGPT to organize your time. Reclaim connects to Google Calendar, Microsoft Outlook, and many popular task platforms and lets you plan your day, schedule meetings, and get things done right from within ChatGPT.\n\nWith Reclaim and ChatGPT you can:\n\n- Find the best times to meet based on availability\n- Create, update, reschedule, or cancel events\n- Quickly focus on your most important tasks\n- Show your daily or weekly schedule\n- Identify scheduling conflicts and recommend fixes\n- Protect time for deep work and important tasks\n- Analyze meeting load and focus time\n- Help you understand how your time is spent\n\nYou stay in control with reviewable changes before updates are applied to your calendar.\n\nWhether you're scheduling meetings, planning focus time, or trying to reduce meeting overload across your team, Reclaim turns ChatGPT into a powerful scheduling and productivity assistant.\n\nTry asking:\n\n“What does my day look like?”\n“Find 30 minutes with Alex and Sarah this week.”\n“Block two hours for deep work tomorrow morning.”\n“What should I work on?”\n“Plan my week for focus time.”\n\nReclaim works with Google Calendar, Microsoft Outlook, Atlassian Jira, Linear, ClickUp, Asana, Todoist, and more.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["add_event","add_video_conference","apply_changes","cancel_event","change_rsvp","create_reclaim_task","delete_reclaim_task","find_open_time","focus_stats","get_at_risk_tasks","get_event_details","get_org_relationships","get_pending_changes","get_schedule","get_scheduling_link_openings","get_suggested_tasks","get_user_preferences","get_zoom_meeting_summary","list_scheduling_links","log_task","reschedule_event","search_contacts","search_reclaim_tasks","start_task","stop_task","suggested_times","suggested_times_for_event","top_contacts","update_event","update_reclaim_task"],"can_proactively_suggest":false}]},"isError":false}

## Activity

    mcp tool: codex_apps/plugin_management.search_plugins({"query":"Google Business Profile","limit":5}) · Completed
    Action completed.
    structured result: {"meta":null,"content":[{"type":"text","text":"{\"plugins\":[{\"id\":\"plugin_asdk_app_69e795096e888191b3908a4dd48a323d\",\"name\":\"app-69e795096e888191b3908a4dd48a323d\",\"display_name\":\"Markifact - Ads & Analytics\",\"description\":\"Create, launch, manage and report on Google Ads and Meta Ads campaigns directly in ChatGPT. Markifact connects to 50+ marketing platforms through official APIs for end-to-end advertising management, bulk operations, performance reporting, PPC audits and campaign optimization.\\n\\nBuilt for small businesses, freelancers, PPC specialists, media buyers, ecommerce brands, marketing agencies and in-house teams.\\n\\nAgencies can connect unlimited ad accounts, including those linked to a Google Ads manager account (MCC). Compare performance across clients in one request, manage campaigns in bulk and control which accounts ChatGPT can view or edit.\\n\\nUpdate bids and budgets, replace creatives and pause or resume campaigns in bulk. Approve changes and review Markifact's activity logs. New Google Ads and Meta Ads campaigns start paused by default.\\n\\nReport on Google Analytics 4 (GA4) users, sessions, traffic sources, engagement, conversions and revenue. Manage properties, events and audiences.\\n\\nUse Google Tag Manager (GTM) to create and edit tags, triggers and variables. Audit and fix conversion tracking, create container versions and publish changes with your approval.\\n\\nAgency reporting and budget pacing\\nWhere supported, schedule weekly reports, daily budget checks and CPA alerts in ChatGPT.\\n\\n\\\"Use my Google Sheet to flag clients at risk of overspending. Show current and proposed daily budgets. Reallocate spend only after approval.\\\"\\n\\nGoogle Ads\\nCreate Search, Performance Max (PMax), Shopping, Display, Demand Gen and App campaigns. Manage ad groups, PMax asset groups and Smart Bidding targets for CPA (tCPA) and ROAS (tROAS).\\n\\n\\\"Create a paused Google Ads Search campaign. Use Google Keyword Planner, group keywords by intent and write responsive search ads.\\\"\\n\\nAudit search terms for wasted spend and add negative keywords across campaigns. Check impression share and Google Ads change history.\\n\\nMeta Ads for Facebook and Instagram\\nCreate Advantage+ sales and leads campaigns. Set campaign or ad set budgets, duplicate ad sets and configure Advantage+ audience and placements. Build Custom Audiences and Lookalike Audiences.\\n\\nCreate image, video, carousel and catalog ads in bulk from a Google Sheets media plan. Review Advantage+ creative enhancements and share ad previews.\\n\\n\\\"Find ads with rising frequency, falling CTR and higher cost per lead over 14 days. Check for creative fatigue, match my uploaded videos and replace approved creatives in bulk.\\\"\\nCheck Meta Pixel and Conversions API (CAPI) event coverage.\\n\\nClient reports and analytics\\nTrack spend, clicks, conversions, CPA and ROAS by campaign, ad, audience, placement, device or location. Export full reports to Google Sheets even if chat shows a sample.\\n\\n\\\"Build a Google Slides report per client. Explain month-over-month changes and recommend three actions.\\\"\\n\\nAnalyze GA4 funnels and landing pages. Compare ad conversions with GA4 key events and Shopify sales with ad spend. Run SQL in BigQuery and diagnose product disapprovals in Google Merchant Center.\\n\\nIn Google Search Console (GSC), track clicks, impressions, CTR and average position by query and page. Inspect URLs and submit sitemaps.\\n\\nMore ad platforms\\nCreate and manage TikTok Ads, Microsoft Ads (Bing) and LinkedIn Ads campaigns. Compare videos, adjust keyword bids and track cost per lead.\\n\\nManage Amazon Ads campaigns and run Amazon Attribution reports. See Apple Ads (Apple Search Ads) taps, installs and cost per install by keyword (read-only).\\n\\nCreate campaigns and track results on Snapchat Ads, Pinterest Ads, Reddit Ads, X Ads (Twitter), Spotify Ads, OpenAI Ads (ChatGPT Ads) and Display & Video 360 (DV360).\\n\\nResearch competitor ads in the Meta Ad Library, Google Ads Transparency Center, TikTok Ads Library and LinkedIn Ads Library, then draft new ads.\\n\\nMarkifact supports 1,000+ operations, is a Meta Business Partner and has Google Ads API Standard Access. Connected ad accounts represent $800 million in annual ad spend.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"find_operations\",\"get_file_url\",\"get_operation_inputs\",\"list_connections\",\"read_file\",\"report_markifact_feedback\",\"run_operation\",\"run_write_operation\",\"upload_media\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_69949aa62bf48191be5e57a01202beca\",\"name\":\"app-69949aa62bf48191be5e57a01202beca\",\"display_name\":\"LinkedIn\",\"description\":\"Look up any professional on LinkedIn without leaving ChatGPT. See their title, company, location and follower count — then tap through to their full LinkedIn profile to connect.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"linkedin_search_people\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6a1fed02ff5c8191b4060c5807221f26\",\"name\":\"app-6a1fed02ff5c8191b4060c5807221f26\",\"display_name\":\"Upload-Post\",\"description\":\"Upload-Post is a social media scheduler and publishing tool. Upload, auto-post, schedule, and analyze your content across 14 social networks from one conversation: Instagram (Reels, posts, carousels, Stories), TikTok, YouTube (videos and Shorts), Facebook (Pages, Reels, Stories), X (Twitter), Threads, Pinterest, LinkedIn (profiles and Pages), Bluesky, Google Business Profile, Telegram, Discord, Mastodon, and WordPress.\\nAvailable skills:\\nPublish a video: Post one video to Instagram Reels, TikTok, YouTube Shorts and more at once, even straight from your computer.\\nSchedule social posts: Plan and schedule photos, carousels, text posts, and documents across every network, with per-platform captions.\\nContent calendar: Plan a week or a month of posts and drip them out through a posting queue.\\nSocial media analytics: See views, reach, followers, and your best and worst posts, with one concrete next move.\\nReply to comments: Read, reply to, and moderate comments, and answer Google Business reviews.\\nInstagram auto-DM: Send a DM automatically to everyone who comments a keyword on your post.\\nVideo to shorts: Cut a long video into short clips with FFmpeg and schedule them as Reels, Shorts, and TikToks.\\nConnect accounts: Get set up and connect your social accounts in a couple of clicks.\\nOnce installed, describe what you want in plain language or invoke Upload-Post directly with @Upload-Post.\\nTry prompts like:\\n- @Upload-Post, post this video to Instagram Reels, TikTok and YouTube Shorts tomorrow at 9am.\\n- @Upload-Post, schedule a week of posts to LinkedIn, X and Facebook.\\n- @Upload-Post, how did my posts perform this month?\\n- @Upload-Post, reply to the latest comments on my last Instagram post.\\n\\nRequirements: an Upload-Post account and the social accounts you want to post to, connected once at app.upload-post.com. Publishing goes through Upload-Post's official platform integrations, so ChatGPT never sees your social media passwords.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"approve_comment\",\"approve_post\",\"bluesky_read\",\"cancel_scheduled\",\"chatgpt_ads_read\",\"comment_action\",\"create_autodm_rule\",\"create_comment\",\"create_user\",\"create_webhook_subscription\",\"delete_autodm\",\"delete_autodm_rule\",\"delete_comment\",\"delete_user\",\"delete_webhook_subscription\",\"download_ffmpeg_result\",\"edit_comment\",\"edit_pending_post\",\"edit_post\",\"edit_scheduled\",\"facebook_page_read\",\"fix_phone_number_kyc\",\"generate_jwt\",\"get_account_info\",\"get_analytics\",\"get_audience\",\"get_autodm_logs\",\"get_best_times\",\"get_cached_post_analytics\",\"get_connect_link\",\"get_facebook_pages\",\"get_ffmpeg_consumption\",\"get_ffmpeg_job\",\"get_google_business_locations\",\"get_google_business_reviews\",\"get_history\",\"get_job_status\",\"get_linkedin_pages\",\"get_media\",\"get_pinterest_boards\",\"get_platform_metrics\",\"get_post_analytics\",\"get_post_comments\",\"get_publishing_limits\",\"get_queue_settings\",\"get_reddit_detailed_posts\",\"get_scheduled_post\",\"get_status\",\"get_suggestions\",\"get_team_info\",\"get_total_impressions\",\"get_webhook_delivery\",\"google_business_read\",\"hide_comment\",\"hold_comment\",\"ignore_comment\",\"instagram_account_read\",\"like_comment\",\"linkedin_ads_read\",\"list_autodm_rules\",\"list_autodms\",\"list_dm_conversations\",\"list_media_uploads\",\"list_pending_approvals\",\"list_scheduled\",\"list_users\",\"list_webhook_deliveries\",\"list_webhook_subscriptions\",\"manage_autodms\",\"manage_bluesky_account\",\"manage_chatgpt_ads\",\"manage_facebook_page\",\"manage_facebook_video_captions\",\"manage_google_business\",\"manage_instagram_messaging_profile\",\"manage_phone_kyc_links\",\"manage_phone_number\",\"manage_pinterest_ads\",\"manage_pinterest_api\",\"manage_pinterest_boards\",\"manage_profile\",\"manage_telegram_bot\",\"manage_telegram_business\",\"manage_telegram_chat\",\"manage_telegram_payments\",\"manage_tiktok_ads\",\"manage_webhook_settings\",\"manage_whatsapp_business\",\"manage_whatsapp_flows\",\"manage_whatsapp_number\",\"manage_whatsapp_templates\",\"manage_x_lists\",\"manage_youtube_channel\",\"manage_youtube_comments\",\"manage_youtube_live\",\"manage_youtube_playlists\",\"manage_youtube_videos\",\"mark_queue_slot\",\"open_social_accounts\",\"open_upload_studio\",\"pause_autodm\",\"pause_autodm_rule\",\"phone_numbers_read\",\"pin_comment\",\"pinterest_ads_read\",\"pinterest_api_read\",\"post_action\",\"preview_queue\",\"public_reply_to_comment\",\"purchase_phone_number\",\"redeliver_webhook\",\"reject_post\",\"release_phone_number\",\"reply_to_comment\",\"reply_to_google_business_review\",\"repost_post\",\"resolve_linkedin_organization\",\"resume_autodm\",\"resume_autodm_rule\",\"retry_post\",\"save_post\",\"send_dm\",\"send_feedback\",\"send_sms\",\"set_post_comments\",\"start_autodm\",\"stop_autodm\",\"submit_ffmpeg_job\",\"test_webhook_subscription\",\"threads_read\",\"tiktok_ads_read\",\"tiktok_location_search\",\"tiktok_music_search\",\"tiktok_music_trending\",\"tiktok_publishing_settings\",\"unpublish_post\",\"update_google_business_location\",\"update_queue_settings\",\"upload_document\",\"upload_photos\",\"upload_text\",\"upload_video\",\"validate_jwt\",\"withdraw_pending_post\",\"x_ads_read\",\"x_read\",\"youtube_read\"],\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_694a52cfaa3c819192bea84eaa254968\",\"name\":\"windsor-ai\",\"display_name\":\"Windsor.ai\",\"description\":\"Windsor.ai connects ChatGPT to 350+ sources, including Instagram, Facebook Ads (Meta Ads), Google Business Profile, Google Ads, Google Analytics 4 (GA4), Google Search Console, YouTube, Facebook Pages and TikTok. Report on all of them in one chat, create Meta Ads and Google Ads campaigns, ad sets and ads, publish Instagram posts and Reels, and manage budgets, bids, targeting and keywords, with your confirmation before each change.\\n\\nReporting examples:\\n- Meta Ads (Facebook and Instagram Ads): ad spend, clicks, conversions, CPA and ROAS.\\n- Instagram: organic reach, followers, engagement, and post and Reels performance for Business or Creator accounts.\\n- Google Analytics 4 (GA4): website and app users, sessions, engagement and conversions/key events, by channel or landing page.\\n- Google Ads: campaign, ad group and keyword cost, clicks, conversions and ROAS.\\n- Google Search Console: SEO clicks, impressions, CTR and average search position (rankings), by search query and page, with Google's branded split and Discover traffic.\\n- Google Business Profile: Search and Maps views (impressions), search keywords, call clicks, direction requests and reviews.\\n- Facebook Pages: organic followers, engagement, reactions, comments and shares.\\n- TikTok: organic video views, followers and engagement.\\n- YouTube: channel and video views, watch time and subscriber growth.\\n- Google Merchant Center: product clicks, impressions and price benchmarks, and disapproved products and why.\\n- TikTok Ads: campaign spend, clicks, conversions and ROAS.\\n\\nIt pulls performance data from any connected source, and on ad and social platforms it can make changes directly, such as creating Meta Ads and Google Ads campaigns (including Performance Max), ad sets, ad groups and ads (Meta video ads too), editing ad copy and creatives, adding keywords and negative keywords, pausing or enabling a campaign, setting budgets, bids and targeting, updating a Google Business Profile's details, services and hours, posting to it or replying to a review, always after you confirm. New Meta Ads and Google Ads campaigns and ads are created paused by default, so nothing spends until you turn it on.\\n\\nOn Instagram Business and Creator accounts it can publish images, carousels, Reels and Stories, and reply to, hide, unhide or delete comments on your own media. Instagram scheduling and DMs are not available.\\n\\nOn YouTube it can upload and schedule videos, edit video titles, descriptions, tags and privacy, reply to and moderate comments, and manage playlists.\\n\\nCommon workflows:\\n- Compare spend, clicks, and conversions across every connected ad account\\n- Find and pause an underperforming Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, or Microsoft Ads campaign\\n- Build a Meta Ads or Google Ads campaign from a brief, created paused so you can review it and turn it on\\n- Duplicate a Meta Ads ad set, boost a post, or create a lead form for lead ads\\n- Change a campaign budget on TikTok Ads, LinkedIn Ads, Microsoft Ads or Amazon Ads\\n- Publish an Instagram post, Reel or Story, or reply to Instagram, YouTube or TikTok comments\\n- Publish a post on your Facebook Page, Threads, LinkedIn company page or Google Business Profile\\n- Pull GA4, Google Search Console, or YouTube Analytics data straight into the conversation\\n- Pull HubSpot, Salesforce, or Shopify data into the conversation, and update Salesforce records after you confirm\\n- Update a Klaviyo flow or an Amazon Seller Central listing\\n\\nConnects to 350+ sources across advertising, analytics, social, CRM, e-commerce and payments, including HubSpot, Salesforce, Stripe and GoHighLevel.\\n\\nConnect the relevant account once to read its data. Every change asks for your confirmation first. Sources without write actions are read-only.\\n\\nWhere a platform accepts creative files, you can upload image files from the chat.\\n\\nWindsor.ai is an independent product and is not affiliated with or endorsed by the platforms it connects to.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"can_proactively_suggest\":false},{\"id\":\"plugin_asdk_app_6abddd2c7e4c819191f1398c4bd8e9b3\",\"name\":\"openseo\",\"display_name\":\"OpenSEO\",\"description\":\"Research keywords and competitors, audit sites, track rankings and AI visibility, and use connected Search Console data from your AI assistant.\",\"scope\":\"GLOBAL\",\"status\":\"ENABLED\",\"installation_policy\":\"AVAILABLE\",\"installed\":false,\"tool_names\":[\"add_rank_tracking_keywords\",\"archive_project\",\"archive_rank_tracker\",\"complete_ai_research_setup\",\"crawl_website\",\"create_project\",\"create_rank_tracker\",\"delete_report\",\"delete_report_template\",\"delete_site_audit\",\"estimate_ai_visibility_cost\",\"estimate_rank_tracker_cost\",\"explore_prompt\",\"export_ai_visibility_data\",\"find_serp_competitors\",\"generate_ai_visibility_prompts\",\"get_ai_visibility_answer\",\"get_ai_visibility_results\",\"get_ai_visibility_run\",\"get_ai_visibility_sources\",\"get_ai_visibility_tracker\",\"get_ai_visibility_trend\",\"get_analytics_conversions\",\"get_analytics_organic_landing_pages\",\"get_analytics_organic_overview\",\"get_analytics_traffic_acquisition\",\"get_audit_issues\",\"get_audit_lighthouse\",\"get_audit_pages\",\"get_audit_status\",\"get_backlinks_overview\",\"get_backlinks_profile\",\"get_brand_profile\",\"get_business_profile\",\"get_business_reviews\",\"get_business_updates\",\"get_domain_keyword_suggestions\",\"get_domain_overview\",\"get_google_analytics_audience_breakdown\",\"get_google_analytics_ecommerce_performance\",\"get_google_analytics_key_events\",\"get_google_analytics_measurement_health\",\"get_google_analytics_organic_landing_pages\",\"get_google_analytics_organic_overview\",\"get_google_analytics_page_performance\",\"get_google_analytics_site_search\",\"get_google_analytics_traffic_acquisition\",\"get_google_business_questions\",\"get_keyword_metrics\",\"get_local_rank_grid\",\"get_local_rank_tracker\",\"get_local_serp_results\",\"get_project_context\",\"get_rank_history\",\"get_rank_tracker\",\"get_ranked_keywords\",\"get_report\",\"get_report_format\",\"get_search_console_performance\",\"get_search_opportunities\",\"get_serp_results\",\"get_suggested_keywords\",\"get_website_styleguide\",\"inspect_urls\",\"list_business_categories\",\"list_google_analytics_properties\",\"list_projects\",\"list_report_templates\",\"list_reports\",\"list_saved_keywords\",\"list_search_console_sites\",\"list_site_audits\",\"map_website\",\"pin_rank_tracking_keywords\",\"remove_rank_tracking_keywords\",\"remove_saved_keywords\",\"research_ai_visibility_prompts\",\"research_keywords\",\"research_project_website\",\"research_web\",\"run_ai_visibility_check\",\"run_rank_tracker\",\"run_site_audit\",\"save_ai_visibility_tracker\",\"save_keywords\",\"save_project_website_setup\",\"save_report\",\"save_report_template\",\"scrape_page\",\"search_companies\",\"search_google_jobs\",\"search_local_businesses\",\"search_news\",\"search_serp_locations\",\"search_web\",\"set_ai_visibility_schedule\",\"set_google_analytics_property\",\"set_rank_tracker_schedule\",\"set_report_sharing\",\"set_search_console_site\",\"show_search_console_performance\",\"show_serp_results\",\"submit_indexnow_urls\",\"update_ai_research_keywords\",\"update_project_context\",\"whoami\"],\"can_proactively_suggest\":false}]}","annotations":null,"meta":null}],"structuredContent":{"plugins":[{"id":"plugin_asdk_app_69e795096e888191b3908a4dd48a323d","name":"app-69e795096e888191b3908a4dd48a323d","display_name":"Markifact - Ads & Analytics","description":"Create, launch, manage and report on Google Ads and Meta Ads campaigns directly in ChatGPT. Markifact connects to 50+ marketing platforms through official APIs for end-to-end advertising management, bulk operations, performance reporting, PPC audits and campaign optimization.\n\nBuilt for small businesses, freelancers, PPC specialists, media buyers, ecommerce brands, marketing agencies and in-house teams.\n\nAgencies can connect unlimited ad accounts, including those linked to a Google Ads manager account (MCC). Compare performance across clients in one request, manage campaigns in bulk and control which accounts ChatGPT can view or edit.\n\nUpdate bids and budgets, replace creatives and pause or resume campaigns in bulk. Approve changes and review Markifact's activity logs. New Google Ads and Meta Ads campaigns start paused by default.\n\nReport on Google Analytics 4 (GA4) users, sessions, traffic sources, engagement, conversions and revenue. Manage properties, events and audiences.\n\nUse Google Tag Manager (GTM) to create and edit tags, triggers and variables. Audit and fix conversion tracking, create container versions and publish changes with your approval.\n\nAgency reporting and budget pacing\nWhere supported, schedule weekly reports, daily budget checks and CPA alerts in ChatGPT.\n\n\"Use my Google Sheet to flag clients at risk of overspending. Show current and proposed daily budgets. Reallocate spend only after approval.\"\n\nGoogle Ads\nCreate Search, Performance Max (PMax), Shopping, Display, Demand Gen and App campaigns. Manage ad groups, PMax asset groups and Smart Bidding targets for CPA (tCPA) and ROAS (tROAS).\n\n\"Create a paused Google Ads Search campaign. Use Google Keyword Planner, group keywords by intent and write responsive search ads.\"\n\nAudit search terms for wasted spend and add negative keywords across campaigns. Check impression share and Google Ads change history.\n\nMeta Ads for Facebook and Instagram\nCreate Advantage+ sales and leads campaigns. Set campaign or ad set budgets, duplicate ad sets and configure Advantage+ audience and placements. Build Custom Audiences and Lookalike Audiences.\n\nCreate image, video, carousel and catalog ads in bulk from a Google Sheets media plan. Review Advantage+ creative enhancements and share ad previews.\n\n\"Find ads with rising frequency, falling CTR and higher cost per lead over 14 days. Check for creative fatigue, match my uploaded videos and replace approved creatives in bulk.\"\nCheck Meta Pixel and Conversions API (CAPI) event coverage.\n\nClient reports and analytics\nTrack spend, clicks, conversions, CPA and ROAS by campaign, ad, audience, placement, device or location. Export full reports to Google Sheets even if chat shows a sample.\n\n\"Build a Google Slides report per client. Explain month-over-month changes and recommend three actions.\"\n\nAnalyze GA4 funnels and landing pages. Compare ad conversions with GA4 key events and Shopify sales with ad spend. Run SQL in BigQuery and diagnose product disapprovals in Google Merchant Center.\n\nIn Google Search Console (GSC), track clicks, impressions, CTR and average position by query and page. Inspect URLs and submit sitemaps.\n\nMore ad platforms\nCreate and manage TikTok Ads, Microsoft Ads (Bing) and LinkedIn Ads campaigns. Compare videos, adjust keyword bids and track cost per lead.\n\nManage Amazon Ads campaigns and run Amazon Attribution reports. See Apple Ads (Apple Search Ads) taps, installs and cost per install by keyword (read-only).\n\nCreate campaigns and track results on Snapchat Ads, Pinterest Ads, Reddit Ads, X Ads (Twitter), Spotify Ads, OpenAI Ads (ChatGPT Ads) and Display & Video 360 (DV360).\n\nResearch competitor ads in the Meta Ad Library, Google Ads Transparency Center, TikTok Ads Library and LinkedIn Ads Library, then draft new ads.\n\nMarkifact supports 1,000+ operations, is a Meta Business Partner and has Google Ads API Standard Access. Connected ad accounts represent $800 million in annual ad spend.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["find_operations","get_file_url","get_operation_inputs","list_connections","read_file","report_markifact_feedback","run_operation","run_write_operation","upload_media"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_69949aa62bf48191be5e57a01202beca","name":"app-69949aa62bf48191be5e57a01202beca","display_name":"LinkedIn","description":"Look up any professional on LinkedIn without leaving ChatGPT. See their title, company, location and follower count — then tap through to their full LinkedIn profile to connect.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["linkedin_search_people"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_6a1fed02ff5c8191b4060c5807221f26","name":"app-6a1fed02ff5c8191b4060c5807221f26","display_name":"Upload-Post","description":"Upload-Post is a social media scheduler and publishing tool. Upload, auto-post, schedule, and analyze your content across 14 social networks from one conversation: Instagram (Reels, posts, carousels, Stories), TikTok, YouTube (videos and Shorts), Facebook (Pages, Reels, Stories), X (Twitter), Threads, Pinterest, LinkedIn (profiles and Pages), Bluesky, Google Business Profile, Telegram, Discord, Mastodon, and WordPress.\nAvailable skills:\nPublish a video: Post one video to Instagram Reels, TikTok, YouTube Shorts and more at once, even straight from your computer.\nSchedule social posts: Plan and schedule photos, carousels, text posts, and documents across every network, with per-platform captions.\nContent calendar: Plan a week or a month of posts and drip them out through a posting queue.\nSocial media analytics: See views, reach, followers, and your best and worst posts, with one concrete next move.\nReply to comments: Read, reply to, and moderate comments, and answer Google Business reviews.\nInstagram auto-DM: Send a DM automatically to everyone who comments a keyword on your post.\nVideo to shorts: Cut a long video into short clips with FFmpeg and schedule them as Reels, Shorts, and TikToks.\nConnect accounts: Get set up and connect your social accounts in a couple of clicks.\nOnce installed, describe what you want in plain language or invoke Upload-Post directly with @Upload-Post.\nTry prompts like:\n- @Upload-Post, post this video to Instagram Reels, TikTok and YouTube Shorts tomorrow at 9am.\n- @Upload-Post, schedule a week of posts to LinkedIn, X and Facebook.\n- @Upload-Post, how did my posts perform this month?\n- @Upload-Post, reply to the latest comments on my last Instagram post.\n\nRequirements: an Upload-Post account and the social accounts you want to post to, connected once at app.upload-post.com. Publishing goes through Upload-Post's official platform integrations, so ChatGPT never sees your social media passwords.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["approve_comment","approve_post","bluesky_read","cancel_scheduled","chatgpt_ads_read","comment_action","create_autodm_rule","create_comment","create_user","create_webhook_subscription","delete_autodm","delete_autodm_rule","delete_comment","delete_user","delete_webhook_subscription","download_ffmpeg_result","edit_comment","edit_pending_post","edit_post","edit_scheduled","facebook_page_read","fix_phone_number_kyc","generate_jwt","get_account_info","get_analytics","get_audience","get_autodm_logs","get_best_times","get_cached_post_analytics","get_connect_link","get_facebook_pages","get_ffmpeg_consumption","get_ffmpeg_job","get_google_business_locations","get_google_business_reviews","get_history","get_job_status","get_linkedin_pages","get_media","get_pinterest_boards","get_platform_metrics","get_post_analytics","get_post_comments","get_publishing_limits","get_queue_settings","get_reddit_detailed_posts","get_scheduled_post","get_status","get_suggestions","get_team_info","get_total_impressions","get_webhook_delivery","google_business_read","hide_comment","hold_comment","ignore_comment","instagram_account_read","like_comment","linkedin_ads_read","list_autodm_rules","list_autodms","list_dm_conversations","list_media_uploads","list_pending_approvals","list_scheduled","list_users","list_webhook_deliveries","list_webhook_subscriptions","manage_autodms","manage_bluesky_account","manage_chatgpt_ads","manage_facebook_page","manage_facebook_video_captions","manage_google_business","manage_instagram_messaging_profile","manage_phone_kyc_links","manage_phone_number","manage_pinterest_ads","manage_pinterest_api","manage_pinterest_boards","manage_profile","manage_telegram_bot","manage_telegram_business","manage_telegram_chat","manage_telegram_payments","manage_tiktok_ads","manage_webhook_settings","manage_whatsapp_business","manage_whatsapp_flows","manage_whatsapp_number","manage_whatsapp_templates","manage_x_lists","manage_youtube_channel","manage_youtube_comments","manage_youtube_live","manage_youtube_playlists","manage_youtube_videos","mark_queue_slot","open_social_accounts","open_upload_studio","pause_autodm","pause_autodm_rule","phone_numbers_read","pin_comment","pinterest_ads_read","pinterest_api_read","post_action","preview_queue","public_reply_to_comment","purchase_phone_number","redeliver_webhook","reject_post","release_phone_number","reply_to_comment","reply_to_google_business_review","repost_post","resolve_linkedin_organization","resume_autodm","resume_autodm_rule","retry_post","save_post","send_dm","send_feedback","send_sms","set_post_comments","start_autodm","stop_autodm","submit_ffmpeg_job","test_webhook_subscription","threads_read","tiktok_ads_read","tiktok_location_search","tiktok_music_search","tiktok_music_trending","tiktok_publishing_settings","unpublish_post","update_google_business_location","update_queue_settings","upload_document","upload_photos","upload_text","upload_video","validate_jwt","withdraw_pending_post","x_ads_read","x_read","youtube_read"],"can_proactively_suggest":false},{"id":"plugin_asdk_app_694a52cfaa3c819192bea84eaa254968","name":"windsor-ai","display_name":"Windsor.ai","description":"Windsor.ai connects ChatGPT to 350+ sources, including Instagram, Facebook Ads (Meta Ads), Google Business Profile, Google Ads, Google Analytics 4 (GA4), Google Search Console, YouTube, Facebook Pages and TikTok. Report on all of them in one chat, create Meta Ads and Google Ads campaigns, ad sets and ads, publish Instagram posts and Reels, and manage budgets, bids, targeting and keywords, with your confirmation before each change.\n\nReporting examples:\n- Meta Ads (Facebook and Instagram Ads): ad spend, clicks, conversions, CPA and ROAS.\n- Instagram: organic reach, followers, engagement, and post and Reels performance for Business or Creator accounts.\n- Google Analytics 4 (GA4): website and app users, sessions, engagement and conversions/key events, by channel or landing page.\n- Google Ads: campaign, ad group and keyword cost, clicks, conversions and ROAS.\n- Google Search Console: SEO clicks, impressions, CTR and average search position (rankings), by search query and page, with Google's branded split and Discover traffic.\n- Google Business Profile: Search and Maps views (impressions), search keywords, call clicks, direction requests and reviews.\n- Facebook Pages: organic followers, engagement, reactions, comments and shares.\n- TikTok: organic video views, followers and engagement.\n- YouTube: channel and video views, watch time and subscriber growth.\n- Google Merchant Center: product clicks, impressions and price benchmarks, and disapproved products and why.\n- TikTok Ads: campaign spend, clicks, conversions and ROAS.\n\nIt pulls performance data from any connected source, and on ad and social platforms it can make changes directly, such as creating Meta Ads and Google Ads campaigns (including Performance Max), ad sets, ad groups and ads (Meta video ads too), editing ad copy and creatives, adding keywords and negative keywords, pausing or enabling a campaign, setting budgets, bids and targeting, updating a Google Business Profile's details, services and hours, posting to it or replying to a review, always after you confirm. New Meta Ads and Google Ads campaigns and ads are created paused by default, so nothing spends until you turn it on.\n\nOn Instagram Business and Creator accounts it can publish images, carousels, Reels and Stories, and reply to, hide, unhide or delete comments on your own media. Instagram scheduling and DMs are not available.\n\nOn YouTube it can upload and schedule videos, edit video titles, descriptions, tags and privacy, reply to and moderate comments, and manage playlists.\n\nCommon workflows:\n- Compare spend, clicks, and conversions across every connected ad account\n- Find and pause an underperforming Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, or Microsoft Ads campaign\n- Build a Meta Ads or Google Ads campaign from a brief, created paused so you can review it and turn it on\n- Duplicate a Meta Ads ad set, boost a post, or create a lead form for lead ads\n- Change a campaign budget on TikTok Ads, LinkedIn Ads, Microsoft Ads or Amazon Ads\n- Publish an Instagram post, Reel or Story, or reply to Instagram, YouTube or TikTok comments\n- Publish a post on your Facebook Page, Threads, LinkedIn company page or Google Business Profile\n- Pull GA4, Google Search Console, or YouTube Analytics data straight into the conversation\n- Pull HubSpot, Salesforce, or Shopify data into the conversation, and update Salesforce records after you confirm\n- Update a Klaviyo flow or an Amazon Seller Central listing\n\nConnects to 350+ sources across advertising, analytics, social, CRM, e-commerce and payments, including HubSpot, Salesforce, Stripe and GoHighLevel.\n\nConnect the relevant account once to read its data. Every change asks for your confirmation first. Sources without write actions are read-only.\n\nWhere a platform accepts creative files, you can upload image files from the chat.\n\nWindsor.ai is an independent product and is not affiliated with or endorsed by the platforms it connects to.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"can_proactively_suggest":false},{"id":"plugin_asdk_app_6abddd2c7e4c819191f1398c4bd8e9b3","name":"openseo","display_name":"OpenSEO","description":"Research keywords and competitors, audit sites, track rankings and AI visibility, and use connected Search Console data from your AI assistant.","scope":"GLOBAL","status":"ENABLED","installation_policy":"AVAILABLE","installed":false,"tool_names":["add_rank_tracking_keywords","archive_project","archive_rank_tracker","complete_ai_research_setup","crawl_website","create_project","create_rank_tracker","delete_report","delete_report_template","delete_site_audit","estimate_ai_visibility_cost","estimate_rank_tracker_cost","explore_prompt","export_ai_visibility_data","find_serp_competitors","generate_ai_visibility_prompts","get_ai_visibility_answer","get_ai_visibility_results","get_ai_visibility_run","get_ai_visibility_sources","get_ai_visibility_tracker","get_ai_visibility_trend","get_analytics_conversions","get_analytics_organic_landing_pages","get_analytics_organic_overview","get_analytics_traffic_acquisition","get_audit_issues","get_audit_lighthouse","get_audit_pages","get_audit_status","get_backlinks_overview","get_backlinks_profile","get_brand_profile","get_business_profile","get_business_reviews","get_business_updates","get_domain_keyword_suggestions","get_domain_overview","get_google_analytics_audience_breakdown","get_google_analytics_ecommerce_performance","get_google_analytics_key_events","get_google_analytics_measurement_health","get_google_analytics_organic_landing_pages","get_google_analytics_organic_overview","get_google_analytics_page_performance","get_google_analytics_site_search","get_google_analytics_traffic_acquisition","get_google_business_questions","get_keyword_metrics","get_local_rank_grid","get_local_rank_tracker","get_local_serp_results","get_project_context","get_rank_history","get_rank_tracker","get_ranked_keywords","get_report","get_report_format","get_search_console_performance","get_search_opportunities","get_serp_results","get_suggested_keywords","get_website_styleguide","inspect_urls","list_business_categories","list_google_analytics_properties","list_projects","list_report_templates","list_reports","list_saved_keywords","list_search_console_sites","list_site_audits","map_website","pin_rank_tracking_keywords","remove_rank_tracking_keywords","remove_saved_keywords","research_ai_visibility_prompts","research_keywords","research_project_website","research_web","run_ai_visibility_check","run_rank_tracker","run_site_audit","save_ai_visibility_tracker","save_keywords","save_project_website_setup","save_report","save_report_template","scrape_page","search_companies","search_google_jobs","search_local_businesses","search_news","search_serp_locations","search_web","set_ai_visibility_schedule","set_google_analytics_property","set_rank_tracker_schedule","set_report_sharing","set_search_console_site","show_search_console_performance","show_serp_results","submit_indexnow_urls","update_ai_research_keywords","update_project_context","whoami"],"can_proactively_suggest":false}]},"isError":false}

## Activity

    Searched the web for site:support.google.com business owners managers profile reviews posts, site:support.google.com webmasters search console restricted user performance full user, site:support.google.com analytics GA4 viewer role property access

## Assistant

I can take on a substantial part of Ashmiti Enterprise’s **digital sales, lead management, website management and online visibility operations**, with you retaining ownership and decision-making authority.

The objective would be to make me your day-to-day digital operations manager, reporting directly to you.

## 1. Permissions and integrations required

I checked the available plugins and integrations in your current environment.

| Platform | Recommended permission | Current status |
|---|---|---|
| Google Business Profile | Manager | Integration required |
| Google Search Console | Full user | Integration required |
| Google Analytics (GA4) | Viewer initially | Integration required |
| Google Drive | Editor on dedicated business folder | Available |
| Google Sheets | Editor | Available through Drive |
| Google Calendar | Manage designated sales calendar | Available |
| Outlook Email | Read enquiries and prepare replies | Connection required |
| Website source code | Read and modify | Already available |
| GitHub | Repository-specific write access | Integration available |
| Cloudflare | Website deployment access only | To be verified |

Your company email appears to use Microsoft 365, so **Outlook connectivity would be more useful than Gmail** for sales management.

## 2. Google permissions to grant

### A. Google Business Profile — Highest priority

Grant **Manager** access to a dedicated company-controlled Google account.

This would support:

- Business information management
- Service and product updates
- Google Business posts
- Customer review responses
- Business photographs
- Website and contact link management
- Local visibility improvements

Keep yourself as Primary Owner.

[Google Business Profile permission instructions](https://support.google.com/business/answer/3403100)

### B. Google Search Console

Grant **Full user** permission for `ashmitienterprise.com`.

This would support:

- Monitoring search performance
- Identifying ranking opportunities
- Detecting indexing problems
- Monitoring old-domain references
- Sitemap management
- Keyword and landing-page analysis

[Google Search Console permissions](https://support.google.com/webmasters/answer/7687615)

### C. Google Analytics

Start with **Viewer** access to the company property.

This would help me understand:

- Where visitors come from
- Which services attract customers
- Which pages lose visitors
- WhatsApp and telephone click performance, where tracked
- Enquiry conversion rates

[Google Analytics roles](https://support.google.com/analytics/answer/9356045)

**Important:** Granting Google account permissions alone does not connect those services to Codex. I found third-party analytics and Search Console plugins in the directory, but direct Business Profile management is not currently connected. We would need a suitable authenticated integration or Google API connection.

## 3. What I could manage regularly

| Frequency | Responsibilities |
|---|---|
| **Daily** | Review enquiries, prioritize leads, prepare replies, identify overdue follow-ups and monitor website availability. |
| **Weekly** | Review Google visibility, prepare Business Profile posts, improve website content and analyze lead performance. |
| **Monthly** | Produce management reports, review conversion rates, assess competitors and recommend sales strategies. |
| **Quarterly** | Review service positioning, website functionality and growth opportunities. |

Recurring work would require configured scheduled tasks and working integrations.

## 4. Establish a centralized sales system

I recommend initially using Google Sheets as a lightweight CRM.

Each enquiry would be tracked through:

**New Lead → Contacted → Requirement Confirmed → Quotation Sent → Follow-up → Won / Lost**

The dashboard would include:

- Total enquiries
- Pending quotations
- Follow-up deadlines
- Potential order value
- Service-wise demand
- Lead sources
- Conversion percentage
- Reasons for lost business

## 5. What should remain under your control

| Activity | Recommended authority |
|---|---|
| Website improvements | Delegated |
| SEO analysis and implementation | Delegated |
| Lead tracking and reporting | Delegated |
| Content preparation | Delegated |
| Customer communication | Explicit authorization |
| Public review responses | Explicit authorization |
| Pricing and discounts | Management approval |
| Advertising expenditure | Management approval |
| Contracts and financial commitments | Management approval |
| Account ownership and access changes | Management only |

Never share passwords, OTPs, recovery codes or unrestricted administrator credentials with me. Use authenticated connections and limited permissions.

## 6. Recommended implementation roadmap

| Phase | Work | Estimated effort |
|---|---|---:|
| Phase 1 | Google integrations and access configuration | 2–4 hours |
| Phase 2 | Website and Google visibility audit | 3–5 hours |
| Phase 3 | Sales CRM and enquiry management | 4–6 hours |
| Phase 4 | Reporting and scheduled monitoring | 3–5 hours |
| Phase 5 | Continuous optimization | Ongoing |

These estimates assume compatible integrations are available. Custom Google API development would require additional effort.

## 7. Our immediate priorities

As per your earlier instructions, I would restrict the initial scope to:

- **Google Business Profile**
- **Ashmiti Enterprise website**
- **Google search visibility**
- **Inbound sales and enquiry management**

Justdial, IndiaMART and YouTube will remain deferred. The five additional website features will remain preserved.

**My recommendation is to establish a dedicated company-controlled Google account for digital operations, connect the required services through authorized integrations, and give me operational access while retaining ownership yourself.** This would provide continuity and accountability without exposing your personal Google account.

## User

this is a company based google account info@ashmitienterprise.com(same account as we are logged in); and our google business profile is connected with gmail account: ashmitienterpriserefill@gmail.com

## Assistant

That simplifies the setup. We can use your existing company Google account as the central account for digital operations.

## 1. Recommended account structure

| Account | Responsibility |
|---|---|
| **info@ashmitienterprise.com** | Central digital operations, website, analytics, SEO, CRM and reporting |
| **ashmitienterpriserefill@gmail.com** | Retain existing Google Business Profile ownership |

There is no need to create another Google account or transfer ownership.

## 2. Grant Google Business Profile access

Using **ashmitienterpriserefill@gmail.com**:

1. Open [Google Business Profile](https://business.google.com/).
2. Select Ashmiti Enterprise.
3. Open **Business Profile settings**.
4. Select **People and access**.
5. Click **Add**.
6. Enter `info@ashmitienterprise.com`.
7. Select **Manager**.
8. Send the invitation.
9. Accept it from your company account.

This will consolidate operational access while preserving existing ownership.

## 3. Permissions checklist

Use `info@ashmitienterprise.com` for the following services.

| Service | Required access | Status |
|---|---|---|
| Google Business Profile | Manager | Pending |
| [Google Search Console](https://search.google.com/search-console) | Full user or existing owner | To verify |
| [Google Analytics](https://analytics.google.com/) | Viewer initially | To verify |
| Google Drive | Dedicated business folder | Plugin available |
| Google Sheets | Editor | Plugin available |
| Google Calendar | Sales calendar management | Plugin available |
| Company email | Enquiry management | To verify |
| Website source code | Read and write | Available |

## 4. Codex integration

Being logged into the company account does not automatically grant me access to every Google service associated with it.

Google Business Profile, Search Console and Analytics still require compatible authenticated integrations. We can investigate dedicated API connections where plugins are insufficient.

**I recommend completing the Google Business Profile Manager invitation first.** That establishes the account structure for the remaining integrations without disturbing your existing business listing, reviews or ownership.

No passwords or OTPs need to be shared with me.

## User

rishimarega@gmail.com has final managerial access of google progfile

## Assistant

Understood. I’ll treat **rishimarega@gmail.com** as the final managerial authority for the Google Business Profile.

### Updated account structure

| Account | Role |
|---|---|
| `rishimarega@gmail.com` | Final managerial authority |
| `ashmitienterpriserefill@gmail.com` | Existing Google Business Profile account |
| `info@ashmitienterprise.com` | Proposed central digital operations account |

### Recommended next step

From whichever account holds **Owner or Primary Owner** permission, grant `info@ashmitienterprise.com` **Manager** access to the Google Business Profile.

There is no need to transfer ownership or remove existing administrators.

Once access is established, we can proceed with integrating Google Business Profile, Search Console, Analytics and sales reporting into our working environment.

**All final managerial authority will remain with you.**
