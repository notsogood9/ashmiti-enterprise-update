import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Product Warranty & Service Support",
  "Check product warranty and printer service support terms in Vadodara. Request written coverage details for printers, cartridges and refurbished hardware.",
  "/support/warranty"
);

const sections = [
  {
    title: "Check the terms for your exact product",
    body: "Warranty coverage varies by product, condition and supplier. Please request the applicable written terms in your quotation or invoice. This page does not add a blanket warranty to every product.",
  },
  {
    title: "Information to prepare",
    body: "Keep the invoice, model and serial number, purchase date and a description of the fault. Photos or a sample print can help the team understand the issue.",
  },
  {
    title: "Ask about coverage before ordering",
    body: "Confirm warranty duration, covered parts, consumables, exclusions and whether service is onsite or requires collection. For refurbished equipment, also confirm the supplied configuration and condition.",
  },
  {
    title: "Request assistance",
    body: "Contact Ashmiti Enterprise with your invoice reference and equipment details. Our team can explain the next steps for the relevant product or service agreement.",
  },
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-28 pb-14 px-5 sm:px-6 lg:px-8">
      <nav className="text-xs sm:text-sm mb-6 text-gray-500 flex items-center gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
        <span className="text-gray-300">/</span>
        <span aria-current="page" className="text-gray-900 font-medium">Warranty &amp; Support</span>
      </nav>
      <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Support · Vadodara</p>
      <h1 className="font-heading font-normal mb-8 text-gray-950">Product warranty and service support</h1>
      <div className="space-y-4">
        {sections.map((item) => (
          <section key={item.title} className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-heading font-normal text-2xl mb-2 text-gray-950">{item.title}</h2>
            <p className="text-gray-600 leading-relaxed">{item.body}</p>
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
