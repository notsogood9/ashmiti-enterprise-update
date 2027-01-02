import Link from "next/link";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Help Center & FAQs in Vadodara",
  "Help Center and FAQs on toner refilling, printer rental, printer AMC, refurbished hardware warranty and local printer repair support in Vadodara.",
  "/support/faq"
);

const faqs = [
  {
    q: "What information should I send for a cartridge enquiry?",
    a: "Share the full printer model, cartridge code, quantity and your delivery location. For refilling or exchange, tell us whether you have empty cartridges and describe their condition.",
  },
  {
    q: "Can I rent a printer for my office?",
    a: "Send your paper size, expected monthly pages, colour requirements, number of users and intended rental duration. We will discuss suitable options and confirm availability and commercial terms in a quotation.",
  },
  {
    q: "What does a printer AMC include?",
    a: "Coverage depends on the written agreement. Confirm labour, parts, consumables, preventive visits, service hours and onsite coverage before choosing a plan.",
  },
  {
    q: "Can you support a location outside Vadodara?",
    a: "Send your city and postcode. We actively serve offices across Vadodara, Gujarat (Ahmedabad, Surat, Rajkot, Mahesana) as well as enterprise clients in Maharashtra, Madhya Pradesh, Rajasthan, Delhi, Haryana and Punjab.",
  },
  {
    q: "Are refurbished products covered by a warranty?",
    a: "Ask for the warranty applicable to the exact item before buying. Duration, covered components, exclusions and service arrangements appear clearly in your quotation or invoice.",
  },
  {
    q: "How do I report a printer problem?",
    a: "Send the model, serial number if available, exact error message and a description of the issue. Keep a sample print or photo where relevant, and tell us your location.",
  },
  {
    q: "Which toner cartridge models do you support in Vadodara?",
    a: "We supply and refill popular office laser toner cartridges including HP 12A, 88A, 78A, 05A, 36A, Canon 303, 325, 337, Brother TN-2365, and Samsung MLT series. Share your exact printer model so our team can confirm compatibility and stock.",
  },
  {
    q: "Do you provide GST invoices for corporate, school, and GIDC orders?",
    a: "Yes. Ashmiti Enterprise is a GST-registered, MSME (Udyam), and GeM-registered enterprise in Vadodara. All B2B cartridge supplies, printer rentals, AMC plans, and IT equipment orders include compliant GST invoicing.",
  },
  {
    q: "Can offices rent laptops and desktop computers along with printers?",
    a: "Yes. Share the number of systems needed, required processor/RAM configuration, software setup preferences, and rental duration. We prepare a combined quotation for laptops, desktops, and commercial printers.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Help Center & FAQs", item: absoluteUrl("/support/faq") },
      ],
    },
  ],
};

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-28 pb-14 px-5 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />
      <nav className="text-xs sm:text-sm mb-6 text-gray-500 flex items-center gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
        <span className="text-gray-300">/</span>
        <span aria-current="page" className="text-gray-900 font-medium">Help Center &amp; FAQs</span>
      </nav>
      <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Help Center · Vadodara</p>
      <h1 className="support-page-heading font-heading font-normal mb-3 sm:mb-4 text-gray-950">
        Help Center &amp; FAQs
      </h1>
      <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
        Common questions about <strong className="font-medium text-gray-800">toner cartridge refilling, printer rentals, AMC support, and refurbished IT equipment</strong> in <strong className="font-medium text-gray-800">Vadodara</strong>.
      </p>
      <div className="space-y-2.5 sm:space-y-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-gray-200 bg-white transition-colors hover:border-emerald-600/50 open:border-emerald-600/60"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-5 [&::-webkit-details-marker]:hidden">
              <h2 className="support-accordion-heading font-heading font-normal text-gray-950 m-0">
                {item.q}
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
              <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">{item.a}</p>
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
        <Link href="/support/returns" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Returns &amp; Exchange</Link>
        <Link href="/services/remanufactured-cartridge" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Toner Cartridge Refilling</Link>
      </div>
    </div>
  );
}
