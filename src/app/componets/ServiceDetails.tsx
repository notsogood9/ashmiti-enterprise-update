import Link from "next/link";
import { ArrowUpRight, BookOpen, MapPin, Layers } from "lucide-react";
import { business, localServiceAreas } from "@/lib/business";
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
  { slug: "printer-it-equipment", label: "Computer Repair, PC & Printer Supply" },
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

type ServiceDetailsProps = {
  slug: keyof typeof serviceDetails;
  description: string;
  highlights: { label: string; detail: string }[];
};

export default function ServiceDetails({ slug, description, highlights }: ServiceDetailsProps) {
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
        description,
        url: absoluteUrl(`/services/${slug}`),
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: [
          { "@type": "City", name: "Vadodara" },
          ...localServiceAreas.map(({ name, pin }) => ({
            "@type": "Place",
            name,
            address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressRegion: "Gujarat", postalCode: pin, addressCountry: "IN" },
          })),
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
    <section className="py-7 bg-gray-50 px-4 border-t border-gray-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
      />
      <details className="group mx-auto max-w-7xl overflow-hidden rounded-2xl border border-emerald-800/20 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 service-band px-5 py-5 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:px-7 [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-emerald-100">Service details</span>
            <span className="mt-1 block text-base font-semibold sm:text-xl">{service.title}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2 text-sm font-semibold">
            <span className="hidden sm:inline"><span className="group-open:hidden">View details</span><span className="hidden group-open:inline">Hide details</span></span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8 rounded-full border border-white/60 p-1 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </summary>
        <div className="bg-white p-5 sm:p-7">
          <h2 className="text-xl font-semibold">What the service includes</h2>
          <p className="mt-3 max-w-4xl leading-relaxed text-gray-700">{description}</p>
          <dl className="my-6 grid gap-4 sm:grid-cols-3">
            {highlights.map(item => (
              <div key={item.label} className="rounded-xl border border-emerald-200 p-4">
                <dt className="font-semibold">{item.label}</dt>
                <dd className="mt-1 text-sm text-gray-700">{item.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="grid md:grid-cols-2 gap-8">
            {service.sections.map((section) => (
              <div key={section.heading} className="rounded-xl bg-white border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{section.heading}</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{section.text}</p>
              </div>
            ))}
          </div>
        </div>
      </details>

      <div className="mx-auto mt-6 max-w-7xl space-y-5">
        <section id="service-areas" aria-labelledby="coverage-title" className="scroll-mt-24 rounded-2xl border border-emerald-200 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="coverage-title" className="flex items-center gap-3 text-xl font-semibold text-gray-950">
              <MapPin aria-hidden="true" className="size-6 shrink-0 text-emerald-700" />
              Service areas in Vadodara
            </h2>
            <Link href="/contact#service-areas" prefetch={false} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-800 px-4 text-sm font-semibold text-white hover:bg-emerald-900">
              Check your PIN code <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="my-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {localServiceAreas.map(({ name, pin }) => (
              <li key={name} className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                <span className="block text-sm font-semibold text-gray-900">{name}</span>
                <span className="text-sm tabular-nums text-gray-600">{pin}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-gray-700">
            <strong>Also serving </strong>
            {business.vadodaraAreas.filter(area => !localServiceAreas.some(({ name }) => name === area)).join(", ")}.
            {" "}Contact our Jetalpur office to confirm visits and delivery for your address.
          </p>
        </section>

        <div className="grid gap-5 lg:grid-cols-2">
          <nav aria-labelledby="solutions-title" className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
            <h2 id="solutions-title" className="flex items-center gap-3 text-xl font-semibold text-gray-950">
              <Layers aria-hidden="true" className="size-6 shrink-0 text-emerald-700" />
              Other Printing &amp; IT Solutions
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {siblingServices.map(item => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`} prefetch={false}
                    className="inline-flex min-h-11 items-center rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-800 hover:border-emerald-700 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="guides-title" className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
            <h2 id="guides-title" className="flex items-center gap-3 text-xl font-semibold text-gray-950">
              <BookOpen aria-hidden="true" className="size-6 shrink-0 text-emerald-700" />
              Related Vadodara Guides
            </h2>
            <ul className="mt-3 divide-y divide-gray-200">
              {guides.map(guide => (
                <li key={guide.href}>
                  <Link href={guide.href} prefetch={false} className="flex min-h-11 items-center justify-between gap-3 py-3 text-sm font-medium text-gray-800 hover:underline">
                    {guide.label}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-emerald-700" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/support/faq" prefetch={false} className="inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800 underline underline-offset-4">Help Centre &amp; FAQs</Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
