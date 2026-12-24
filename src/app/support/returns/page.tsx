import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Returns & Exchange Enquiries",
  "Returns, replacement and empty-cartridge exchange enquiries at Ashmiti Enterprise, Vadodara. Share your invoice, model and delivery details for support.",
  "/support/returns"
);

const sections = [
  {
    title: "Contact us about the item",
    body: "If an item appears damaged, incorrect or unsuitable, contact us with your invoice reference, delivery date, product model and a description of the concern. Include photographs where useful.",
  },
  {
    title: "Confirm the applicable terms",
    body: "Return, replacement and exchange arrangements depend on the order and applicable terms. Ask the team to confirm the process for your specific item; this page does not promise a universal return period or automatic refund.",
  },
  {
    title: "Before sending equipment back",
    body: "Contact the team to confirm the destination and handling instructions. Keep the packaging and accessories available. Avoid sending equipment to an unconfirmed address.",
  },
  {
    title: "Cartridge exchange enquiries",
    body: "An empty-cartridge exchange is a separate service arrangement. Confirm the cartridge model, condition requirements, quantities and collection or delivery arrangements before proceeding.",
  },
];

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto pt-24 sm:pt-28 pb-14 px-5 sm:px-6 lg:px-8">
      <nav className="text-xs sm:text-sm mb-6 text-gray-500 flex items-center gap-2" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
        <span className="text-gray-300">/</span>
        <span aria-current="page" className="text-gray-900 font-medium">Returns &amp; Exchange</span>
      </nav>
      <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Support · Vadodara</p>
      <h1 className="font-heading font-normal mb-8 text-gray-950">Returns and exchange enquiries</h1>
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
