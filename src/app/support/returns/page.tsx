import Link from "next/link";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Returns & Exchange Enquiries",
  "Returns, replacement and empty-cartridge exchange enquiries at Ashmiti Enterprise, Vadodara. Share your invoice, model and delivery details for support.",
  "/support/returns"
);

const returnsSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Returns & Exchange", item: absoluteUrl("/support/returns") },
  ],
};

const sections = [
  {
    title: "Contact us about the item",
    body: "If a supplied printer, computer, spare part, or compatible toner cartridge arrives damaged, incorrect, or unsuitable for your printer model, contact our Vadodara desk with your GST invoice number, delivery date, exact model or cartridge code, and a brief note describing the concern. Attaching a clear photograph of the package label or a sample test print helps our technicians assess the request faster.",
  },
  {
    title: "Confirm the applicable order terms",
    body: "Return, replacement, and exchange arrangements depend on the specific product category, supplier policy, and written terms agreed on your quotation or invoice. Because commercial IT hardware, sealed OEM consumables, and custom-configured office systems follow different handling rules, please ask our team to confirm the exact process for your order. This page provides enquiry guidance and does not promise a universal return period or automatic refund.",
  },
  {
    title: "Before sending equipment or cartridges back",
    body: "Always confirm the return destination, pickup schedule, and handling instructions with our Jetalpur, Vadodara office before dispatching any hardware or supplies. Keep the original box, protective foam, power cables, and accessories together. For toner cartridges, seal the unit in its protective bag to prevent powder leakage during transit, and avoid shipping equipment to an unconfirmed address.",
  },
  {
    title: "Empty-cartridge exchange enquiries",
    body: "An empty-cartridge exchange is a separate commercial service arrangement for offices using HP, Canon, Brother, or Samsung laser printers. Share your cartridge codes (such as 12A, 88A, 78A, or 337), shell condition, and approximate quantities so our team can confirm eligibility, inspection steps, and local pickup or delivery across Vadodara and nearby GIDC estates.",
  },
  {
    title: "Inspection and follow-up timeline",
    body: "Once an item is received at our Vadodara service desk, our technicians verify the serial number, physical condition, and reported fault against the invoice record. We share the inspection outcome and next steps—such as replacement, adjustment, or technical servicing—during regular working hours (Monday to Saturday, 10:00 AM to 6:00 PM IST).",
  },
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-28 pb-14 px-5 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(returnsSchema) }}
      />
      <nav className="text-xs sm:text-sm mb-6 text-gray-500 flex items-center gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
        <span className="text-gray-300">/</span>
        <span aria-current="page" className="text-gray-900 font-medium">Returns &amp; Exchange</span>
      </nav>
      <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Support · Vadodara</p>
      <h1 className="support-page-heading font-heading font-normal mb-3 sm:mb-4 text-gray-950">Returns and exchange enquiries</h1>
      <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
        Guidance for <strong className="font-medium text-gray-800">returns, replacements, and empty-cartridge exchange</strong> enquiries at Ashmiti Enterprise in <strong className="font-medium text-gray-800">Vadodara</strong>.
      </p>
      <div className="space-y-2.5 sm:space-y-3">
        {sections.map((item) => (
          <details
            key={item.title}
            className="group rounded-xl border border-gray-200 bg-white transition-colors hover:border-emerald-600/50 open:border-emerald-600/60"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-5 [&::-webkit-details-marker]:hidden">
              <h2 className="support-accordion-heading font-heading font-normal text-gray-950 m-0">
                {item.title}
              </h2>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-[#f8f9f8] text-gray-600 transition-transform duration-200 group-open:rotate-180 group-open:border-emerald-600/40 group-open:text-emerald-700"
              >
                <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="border-t border-gray-100 px-3.5 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-3.5">
              <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">{item.body}</p>
            </div>
          </details>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-(--accent) text-white rounded-lg px-5 py-3 text-[15px] font-medium hover:bg-(--accent-hover) transition-colors"
        >
          Contact our team
        </Link>
        <Link href="/support/warranty" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Warranty &amp; Support</Link>
        <Link href="/support/faq" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Service FAQs</Link>
        <Link href="/services/remanufactured-cartridge" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Toner Cartridge Exchange</Link>
      </div>
    </div>
  );
}
