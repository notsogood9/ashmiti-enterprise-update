import Link from "next/link";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Printer & IT Service FAQs in Vadodara",
  "FAQs on toner refilling, printer rental, printer AMC, refurbished hardware warranty and local printer repair support from Ashmiti Enterprise in Vadodara.",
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
        { "@type": "ListItem", position: 2, name: "Support FAQs", item: absoluteUrl("/support/faq") },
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
        <span aria-current="page" className="text-gray-900 font-medium">Support FAQs</span>
      </nav>
      <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Support · Vadodara</p>
      <h1 className="font-heading font-normal mb-8 text-gray-950">
        Printer and IT service FAQs
      </h1>
      <div className="space-y-4">
        {faqs.map((item) => (
          <section key={item.q} className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-heading font-normal text-2xl mb-2 text-gray-950">{item.q}</h2>
            <p className="text-gray-600 leading-relaxed">{item.a}</p>
          </section>
        ))}
      </div>
      <Link
        href="/contact"
        className="mt-8 inline-flex items-center justify-center bg-[#16803c] text-white rounded-lg px-5 py-3 text-[15px] font-medium hover:bg-[#136c33] transition-colors"
      >
        Contact our team
      </Link>
    </div>
  );
}
