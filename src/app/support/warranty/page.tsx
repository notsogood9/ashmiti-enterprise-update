import Link from "next/link";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Product Warranty & Service Support",
  "Check product warranty and printer service support terms in Vadodara. Request written coverage details for printers, cartridges and refurbished hardware.",
  "/support/warranty"
);

const warrantySchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Warranty & Support", item: absoluteUrl("/support/warranty") },
  ],
};

const sections = [
  {
    title: "Check the terms for your exact product",
    body: "Warranty coverage varies by product category, condition (new OEM vs. refurbished), and manufacturer or supplier policy. Please request the applicable written coverage terms in your quotation or GST invoice before ordering. This page explains how to check and submit support requests and does not add a blanket warranty to every product.",
  },
  {
    title: "New printers, refurbished hardware, and cartridges",
    body: "Brand-new printers, laptops, and desktops typically carry manufacturer warranty terms as stated on the OEM documentation and invoice. Refurbished business laptops, desktops, and laser printers carry the specific testing and support terms confirmed on your quotation. For compatible or refilled laser toner cartridges, keep a sample test print if print quality drops unexpectedly so our Vadodara workshop can inspect the drum, blade, or seal.",
  },
  {
    title: "Information to prepare before contacting support",
    body: "To help our technicians respond quickly, keep your GST invoice number, exact equipment model, serial number, purchase or delivery date, and a clear description of the fault ready. For printer issues such as streaks, faded text, paper jams, or error codes, a photograph of the control panel message or two consecutive sample prints speeds up diagnosis.",
  },
  {
    title: "Confirm coverage and AMC boundaries",
    body: "Before placing an order, confirm the coverage duration, included parts, wear-and-tear consumables, exclusions (such as power surges or physical damage), and whether support is onsite in Vadodara or carry-in at our Jetalpur service bench. Ongoing preventive maintenance and breakdown visits beyond product warranty are handled under a separate Printer AMC agreement.",
  },
  {
    title: "Request service assistance in Vadodara",
    body: "Share your invoice reference, location, and equipment details with Ashmiti Enterprise during working hours (Monday to Saturday, 10:00 AM to 6:00 PM IST). Our technical support desk will review the applicable terms and explain the next steps for inspection, repair, or replacement.",
  },
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-28 pb-14 px-5 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(warrantySchema) }}
      />
      <nav className="text-xs sm:text-sm mb-6 text-gray-500 flex items-center gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
        <span className="text-gray-300">/</span>
        <span aria-current="page" className="text-gray-900 font-medium">Warranty &amp; Support</span>
      </nav>
      <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Support · Vadodara</p>
      <h1 className="font-heading font-normal mb-4 text-gray-950">Product warranty and service support</h1>
      <p className="text-gray-600 mb-8 leading-relaxed">
        How to verify <strong className="font-medium text-gray-800">product warranty terms</strong> and request <strong className="font-medium text-gray-800">printer and IT service support</strong> from Ashmiti Enterprise in <strong className="font-medium text-gray-800">Vadodara</strong>.
      </p>
      <div className="space-y-4">
        {sections.map((item) => (
          <section key={item.title} className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-heading font-normal text-2xl mb-2 text-gray-950">{item.title}</h2>
            <p className="text-gray-600 leading-relaxed">{item.body}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-[#16803c] text-white rounded-lg px-5 py-3 text-[15px] font-medium hover:bg-[#136c33] transition-colors"
        >
          Contact our team
        </Link>
        <Link href="/support/returns" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Returns &amp; Exchange</Link>
        <Link href="/support/faq" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Service FAQs</Link>
        <Link href="/services/printer-amc" className="text-sm font-medium text-emerald-800 underline hover:text-emerald-900">Printer AMC Plans</Link>
      </div>
    </div>
  );
}
