import Link from "next/link";
import { business } from "@/lib/business";
import { serviceDetails } from "@/lib/service-details";
import { absoluteUrl, jsonLd } from "@/lib/seo";

const SERVICE_LINKS: Array<{ slug: keyof typeof serviceDetails; label: string }> = [
  { slug: "remanufactured-cartridge", label: "Toner Cartridge Refilling & Exchange" },
  { slug: "bulk-toner-supplier", label: "Bulk Toner Cartridge Supplier Gujarat" },
  { slug: "printer-rental", label: "Printer Rental in Vadodara" },
  { slug: "printer-repair", label: "On-Site Printer Repair Vadodara" },
  { slug: "printer-amc", label: "Printer AMC Services Vadodara" },
  { slug: "laptop-rental", label: "Laptop & Desktop Rental Vadodara" },
  { slug: "refurbished-products", label: "Refurbished Printers & Laptops" },
  { slug: "printer-it-equipment", label: "Commercial Printers & IT Equipment" },
];

const RELATED_GUIDES: Record<keyof typeof serviceDetails, Array<{ href: string; label: string }>> = {
  "remanufactured-cartridge": [
    { href: "/blog/toner-refilling-vadodara", label: "Toner Refilling in Vadodara: Fixing Faded Prints" },
    { href: "/blog/hp-cartridge-chip-warnings", label: "HP Cartridge Chip Warnings Guide" },
    { href: "/blog/toner-prices-cost-per-page", label: "Compare Toner Cost per Page" },
  ],
  "bulk-toner-supplier": [
    { href: "/blog/toner-prices-cost-per-page", label: "Compare Toner Cost per Page" },
    { href: "/blog/toner-refilling-vadodara", label: "Toner Refilling vs Compatible Cartridges" },
    { href: "/blog/reduce-office-printing-waste", label: "Reduce Office Printing Waste & Costs" },
  ],
  "printer-rental": [
    { href: "/blog/printer-rental-vs-purchase", label: "Printer Rental vs Purchase Cost Comparison" },
    { href: "/blog/how-to-choose-office-printer", label: "How to Choose an Office Printer" },
    { href: "/blog/printer-service-near-me-vadodara", label: "Printer Service Near Me: Repair vs Rental" },
  ],
  "printer-repair": [
    { href: "/blog/printer-repair-charges-vadodara", label: "Printer Repair Charges in Vadodara" },
    { href: "/blog/common-printer-problems", label: "Common Office Printer Problems & Fixes" },
    { href: "/blog/printer-maintenance-warning-signs", label: "Printer Maintenance Warning Signs" },
  ],
  "printer-amc": [
    { href: "/blog/printer-amc-checklist", label: "Printer AMC Checklist Before Signing" },
    { href: "/blog/printer-repair-charges-vadodara", label: "Printer Repair Charges in Vadodara" },
    { href: "/blog/printer-maintenance-warning-signs", label: "Warning Signs Your Printer Needs Servicing" },
  ],
  "laptop-rental": [
    { href: "/blog/printer-rental-vs-purchase", label: "Rental vs Outright Purchase for Offices" },
    { href: "/blog/reduce-office-printing-waste", label: "Optimising Office IT & Print Budgets" },
  ],
  "printer-it-equipment": [
    { href: "/blog/printer-rental-vs-purchase", label: "Printer Rental vs Purchase Cost Comparison" },
    { href: "/blog/how-to-choose-office-printer", label: "How to Choose an Office Printer" },
  ],
  "refurbished-products": [
    { href: "/blog/printer-rental-vs-purchase", label: "Printer Rental vs Purchase Comparison" },
    { href: "/blog/how-to-choose-office-printer", label: "How to Shortlist an Office Printer" },
  ],
};

export default function ServiceDetails({ slug }: { slug: keyof typeof serviceDetails }) {
  const service = serviceDetails[slug];
  const siblingServices = SERVICE_LINKS.filter((item) => item.slug !== slug);
  const guides = RELATED_GUIDES[slug];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        url: absoluteUrl(`/services/${slug}`),
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: [
          { "@type": "City", name: "Vadodara" },
          { "@type": "Place", name: "Makarpura GIDC" },
          { "@type": "Place", name: "Savli GIDC" },
          { "@type": "Place", name: "Nandesari GIDC" },
          { "@type": "Place", name: "Waghodia" },
          { "@type": "City", name: "Halol" },
          { "@type": "City", name: "Ankleshwar" },
          { "@type": "City", name: "Bharuch" },
          { "@type": "State", name: "Gujarat" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Solutions", item: absoluteUrl("/services") },
          { "@type": "ListItem", position: 3, name: service.title, item: absoluteUrl(`/services/${slug}`) },
        ],
      },
    ],
  };

  return (
    <section className="py-14 bg-gray-50 px-4 border-t border-gray-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
      />
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">{service.title}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {service.sections.map((section) => (
            <div key={section.heading} className="rounded-xl bg-white border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{section.heading}</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>

        {/* Local Vadodara & GIDC Service Coverage */}
        <div className="mt-8 rounded-xl bg-green-50/70 border border-green-200 p-5 text-sm text-gray-700">
          <strong className="text-gray-900">Local service coverage across Vadodara (Baroda) &amp; Gujarat industrial corridors:</strong>{" "}
          {business.vadodaraAreas.join(", ")} — plus multi-city enterprise support across Gujarat (Ahmedabad, Surat, Rajkot, Mahesana) and partner states.
        </div>

        {/* Related Services & Technical Guides (Internal Link Mesh) */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-white border border-gray-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-3">
              Other Printing &amp; IT Solutions
            </p>
            <div className="flex flex-wrap gap-2">
              {siblingServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="rounded-lg border border-gray-200 bg-[#f8f9f8] px-3 py-1.5 text-sm font-medium text-gray-800 hover:border-emerald-600 hover:text-emerald-800 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-gray-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-3">
              Related Vadodara Guides
            </p>
            <div className="flex flex-wrap gap-2">
              {guides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  prefetch={false}
                  className="rounded-lg border border-gray-200 bg-[#f8f9f8] px-3 py-1.5 text-sm font-medium text-gray-800 hover:border-emerald-600 hover:text-emerald-800 transition-colors"
                >
                  {guide.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 mt-8">
          <Link
            href="/contact"
            className="bg-green-700 text-white rounded-lg px-6 py-3 text-sm font-semibold hover:bg-green-800 transition-colors"
          >
            Request a quotation
          </Link>
          <Link
            href="/support/faq"
            className="py-3 text-sm font-semibold text-emerald-800 underline hover:text-emerald-900"
          >
            Read Help Center &amp; FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
