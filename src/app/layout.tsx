import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "./componets/Navbar";
import Footer from "./componets/Footer";
import QuickInfoPopup from "./componets/QuickInfoPopup";
import MobileBottomNav from "./componets/MobileBottomNav";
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
  keywords: [
    "printer rental",
    "toner refilling",
    "cartridge refill",
    "printer repair",
    "printer AMC",
    "toner cartridge",
    "remanufactured cartridge",
    "refurbished printers",
    "laser printer",
    "IT equipment",
    "printer rental Vadodara",
    "toner refilling Vadodara",
    "toner refilling Baroda",
    "printer repair Vadodara",
    "printer repair Baroda",
    "printer AMC Vadodara",
    "HP 12A 88A 78A toner refilling Vadodara",
    "laptop on rent Vadodara",
    "computer rental Vadodara",
    "photocopier MFP rental Vadodara",
    "cartridge refilling Jetalpur Alkapuri Makarpura GIDC",
    "printer repair Akota Race Course Fatehgunj Manjalpur Gotri Karelibaug",
    "printer rental Waghodia Savli Halol Nandesari Gorwa GIDC",
    "cartridge refilling near me",
    "top cartridge refilling in Vadodara",
    "top toner cartridge refilling near me Vadodara",
  ],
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
      logo: absoluteUrl("/hero.png"),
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
      knowsAbout: [
        "Remanufactured Laser Toner Cartridges",
        "Cartridge Refilling (HP 12A, 88A, 78A, Canon 337)",
        "Top Cartridge Refilling and Doorstep Toner Exchange in Vadodara",
        "Local Cartridge Refilling Near Me across Jetalpur, Alkapuri, Makarpura GIDC & Baroda",
        "Office Printer, Photocopier & MFP Rental",
        "Laptop & Computer Rental in Vadodara (Baroda)",
        "Printer Annual Maintenance Contract (AMC)",
        "Refurbished Printers and Computers",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Printing & IT Infrastructure Services in Vadodara",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Remanufactured Laser Toner Cartridges",
              url: absoluteUrl("/services/remanufactured-cartridge"),
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Printer Rental & Annual Maintenance Contracts (AMC)",
              url: absoluteUrl("/services/printer-amc"),
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Refurbished Printers, Laptops & Desktops",
              url: absoluteUrl("/services/refurbished-products"),
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Commercial Printers & IT Equipment Supply",
              url: absoluteUrl("/services/printer-it-equipment"),
            },
          },
        ],
      },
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
        ...[
          ...business.vadodaraAreas,
          "Race Course",
          "Akota",
          "Fatehgunj",
          "Karelibaug",
          "Manjalpur",
          "Tarsali",
          "Sama",
          "Harni",
          "Chhani",
          "Nizampura",
          "Ellora Park",
          "Subhanpura",
          "Vasna-Bhayli",
          "Atladara",
          "Kalali",
          "Raopura",
          "Old Padra Road",
          "Productivity Road",
          "Gorwa GIDC",
          "Waghodia GIDC",
          "Savli GIDC",
          "Halol GIDC",
          "Por GIDC",
          "Ranoli",
        ].map((area) => ({ "@type": "Place", name: `${area}, Vadodara` })),
        { "@type": "City", name: "Anand" },
        { "@type": "City", name: "Nadiad" },
        { "@type": "City", name: "Bharuch" },
        { "@type": "City", name: "Ankleshwar" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Surat" },
        { "@type": "City", name: "Rajkot" },
        { "@type": "City", name: "Mahesana" },
        { "@type": "State", name: "Gujarat" },
        { "@type": "State", name: "Maharashtra" },
        { "@type": "State", name: "Madhya Pradesh" },
        { "@type": "State", name: "Rajasthan" },
        { "@type": "State", name: "Delhi" },
        { "@type": "State", name: "Haryana" },
        { "@type": "State", name: "Punjab" },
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
        <link id="ashmiti-favicon" rel="icon" type="image/svg+xml" href="/icon-light.svg" />
        <link rel="icon" type="image/svg+xml" href="/icon-dark.svg" media="(prefers-color-scheme: dark)" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt — AI & Agentic Site Guide" />
      </head>
      <body className="font-sans antialiased bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ashmiti-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);var f=document.getElementById('ashmiti-favicon');if(f)f.setAttribute('href',d?'/icon-dark.svg':'/icon-light.svg');}catch(e){}})();`,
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
        <Footer />
        <QuickInfoPopup />
        <MobileBottomNav />
      </body>
    </html>
  );
}
