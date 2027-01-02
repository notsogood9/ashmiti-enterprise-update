import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "./componets/Navbar";
import Footer from "./componets/Footer";
import QuickInfoPopup from "./componets/QuickInfoPopup";
import { business, mapUrl } from "@/lib/business";
import { absoluteUrl, jsonLd, siteUrl } from "@/lib/seo";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: true,
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  preload: true,
});
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Printer Rental & Cartridge Refilling in Vadodara | Ashmiti Enterprise", template: "%s | Ashmiti Enterprise" },
  description: "Printer rental, toner cartridge refilling, AMC and IT equipment from Ashmiti Enterprise in Vadodara. Discuss your office printing requirements with our team.",
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Vadodara, Gujarat",
    "geo.position": `${business.geo.latitude};${business.geo.longitude}`,
    ICBM: `${business.geo.latitude}, ${business.geo.longitude}`,
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: process.env.SITE_NOINDEX === "true" ? { index: false, follow: false } : { index: true, follow: true },
};
const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": absoluteUrl("/#business"),
      name: business.name,
      url: siteUrl.origin,
      logo: absoluteUrl("/icon-512.png"),
      image: absoluteUrl("/aboutImages/signboard-1200.webp"),
      hasMap: mapUrl,
      telephone: [business.ctaPhone, business.phone, business.bulkEnquiryPhone],
      email: business.email,
      foundingDate: business.foundingYear,
      priceRange: "₹₹",
      founder: { "@type": "Person", name: "Ramnath Mishra" },
      memberOf: { "@type": "Organization", name: "Baroda IT Association" },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: business.ctaPhone,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
        {
          "@type": "ContactPoint",
          telephone: business.techSupportPhone,
          contactType: "technical support",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
        {
          "@type": "ContactPoint",
          telephone: business.bulkEnquiryPhone,
          contactType: "bulk enquiry",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
      ],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "GST Registered Enterprise" },
        { "@type": "EducationalOccupationalCredential", name: "MSME Registered (Udyam)" },
        { "@type": "EducationalOccupationalCredential", name: "GeM (Government e-Marketplace) Registered Seller" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: business.streetAddress,
        addressLocality: business.locality,
        addressRegion: business.region,
        postalCode: business.postalCode,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: business.geo.latitude,
        longitude: business.geo.longitude,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "18:00",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Vadodara" },
        { "@type": "Place", name: "Makarpura GIDC" },
        { "@type": "Place", name: "Savli GIDC" },
        { "@type": "Place", name: "Nandesari GIDC" },
        { "@type": "Place", name: "Waghodia" },
        { "@type": "City", name: "Halol" },
        { "@type": "City", name: "Ankleshwar" },
        { "@type": "City", name: "Bharuch" },
        { "@type": "City", name: "Anand" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Surat" },
        { "@type": "City", name: "Rajkot" },
        { "@type": "State", name: "Gujarat" },
        { "@type": "Country", name: "India" },
      ],
      sameAs: business.socialLinks
        .filter((s) => !s.href.startsWith("https://wa.me"))
        .map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: siteUrl.origin,
      name: business.name,
      publisher: { "@id": absoluteUrl("/#business") },
      inLanguage: "en-IN",
    },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${instrumentSerif.variable} ${geist.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link id="ashmiti-favicon" rel="icon" type="image/svg+xml" href="/icon-light.svg" />
        <link rel="icon" type="image/svg+xml" href="/icon-dark.svg" media="(prefers-color-scheme: dark)" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt — AI & Agentic Site Guide" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());(function(){var loaded=false;function loadGtm(){if(loaded)return;loaded=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=GTM-P37PLTFM';document.head.appendChild(s);}['pointerdown','keydown','scroll'].forEach(function(e){window.addEventListener(e,loadGtm,{once:true,passive:true});});window.addEventListener('load',function(){if('requestIdleCallback' in window){requestIdleCallback(loadGtm,{timeout:2500});}else{setTimeout(loadGtm,2500);}},{once:true});})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{localStorage.removeItem('ashmiti-theme');var isDesktop=window.matchMedia('(min-width: 1024px)').matches;var d=isDesktop?false:window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);var f=document.getElementById('ashmiti-favicon');if(f)f.setAttribute('href',d?'/icon-dark.svg':'/icon-light.svg');var ls=localStorage.getItem('ashmiti-low-spec');var m=navigator.deviceMemory,c=navigator.hardwareConcurrency,s=navigator.connection&&navigator.connection.saveData;var low=ls==='on'||(ls!=='off'&&((typeof m==='number'&&m<=3)||(typeof c==='number'&&c<=2)||!!s));document.documentElement.classList.toggle('low-spec',low);}catch(e){}})();`,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-md focus:bg-[var(--background)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--accent-text)] focus:shadow-md"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <QuickInfoPopup />
        <Footer />
      </body>
    </html>
  );
}
