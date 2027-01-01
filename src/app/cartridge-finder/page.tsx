import CartridgeFinder from "@/app/componets/CartridgeFinder";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Toner Cartridge Compatibility Finder",
  "Find the right compatible toner cartridge or matching HP, Canon, Brother, Ricoh, Xerox, and Kyocera laser printer model in seconds.",
  "/cartridge-finder"
);

const finderSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": absoluteUrl("/cartridge-finder#tool"),
      name: "Ashmiti Printer & Toner Cartridge Compatibility Finder",
      url: absoluteUrl("/cartridge-finder"),
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      description:
        "Interactive lookup tool to find compatible laser toner cartridges by printer model or compatible printers by cartridge number.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      provider: { "@id": absoluteUrl("/#business") },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cartridge Compatibility Finder",
          item: absoluteUrl("/cartridge-finder"),
        },
      ],
    },
  ],
};

export default function CartridgeFinderPage() {
  return (
    <div className="bg-[var(--background)] min-h-[70vh] pt-24 pb-16 sm:pt-28 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(finderSchema) }}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6 sm:mb-8">
          <h1 className="font-heading font-normal text-gray-950 mb-2">
            Toner Cartridge Compatibility Finder
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Search by printer model number or toner cartridge code to check compatibility.
          </p>
        </header>
        <CartridgeFinder defaultMode="both" />
      </div>
    </div>
  );
}
