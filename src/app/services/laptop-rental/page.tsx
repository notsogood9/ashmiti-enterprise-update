import React from "react";
import Link from "next/link";
import OfferingHero from "@/app/componets/OfferingHero";
import ServiceDetails from "@/app/componets/ServiceDetails";
import ServiceCTA from "@/app/componets/serviceCTA";
import { whatsappHref } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

const laptopRentalPlans = [
  {
    name: "Business Core i5 Laptops (Dell Latitude / Lenovo ThinkPad / HP ProBook)",
    badge: "Most In-Demand",
    priceNote: "Starting from ₹2,500/month (indicative, excl. GST)",
    summary:
      "Commercial-grade laptops ideal for office staff, accounting/Tally, CRM, sales teams, and remote employees across Vadodara & Gujarat.",
    specs: [
      "Intel Core i5 (8th–11th Gen), 8 GB / 16 GB RAM, 256 GB / 512 GB SSD",
      "14-inch Full HD anti-glare display, tested battery & original charger",
      "Flexible monthly tenure with quick local swap support",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to enquire about Business Core i5 Laptop Rental in Vadodara (starting from ₹2,500/mo). Please share available models and bulk pricing.",
  },
  {
    name: "High-Performance Core i7 / Workstation Laptops",
    badge: "Engineering & Dev",
    priceNote: "Starting from ₹3,500/month (indicative, excl. GST)",
    summary:
      "Higher-spec business laptops for software developers, AutoCAD/engineering teams, analytics, and project consultants in GIDC hubs.",
    specs: [
      "Intel Core i7, 16 GB / 32 GB RAM, 512 GB NVMe SSD",
      "HP EliteBook, Dell Latitude/Precision, or Lenovo ThinkPad series",
      "Stress-tested thermals and clean OS ready for deployment",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I need High-Performance Core i7 Laptops on rent in Vadodara. Please share specifications and monthly rental rates.",
  },
  {
    name: "Corporate Desktop PC + Monitor Bundles",
    badge: "Office & Call Centres",
    priceNote: "Starting from ₹1,500/month (indicative, excl. GST)",
    summary:
      "Complete commercial desktop tower, LED monitor, keyboard, and mouse setups for billing floors, back-office operations, and BPO desks.",
    specs: [
      "HP, Dell, or Lenovo commercial SFF/tower chassis with SSD",
      "19-inch to 22-inch LED monitors included",
      "Bulk deployment with uniform configurations for teams",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like a quotation for Corporate Desktop PC + Monitor Rentals in Vadodara. Quantity required: ",
  },
  {
    name: "Short-Term Training, Audit & Event Batches (5–50+ Units)",
    badge: "Bulk & Short-Term",
    priceNote: "Custom weekly / monthly batch pricing (excl. GST)",
    summary:
      "Matched batches of laptops deployed for corporate training workshops, campus exams, seasonal audits, and temporary project offices.",
    specs: [
      "Matched hardware batch delivered & tested across Vadodara & Gujarat",
      "Optional backup units included on bulk orders",
      "Compliant B2B GST invoicing and scheduled pickup",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, we need a short-term bulk batch of rental laptops in Vadodara/Gujarat for training/audit. Please share availability and rates.",
  },
];

const configMatrix = [
  {
    tier: "Standard Office",
    cpu: "Intel Core i5 (8th–10th Gen)",
    ramSsd: "8 GB RAM · 256 GB SSD",
    brands: "Dell Latitude, HP ProBook, Lenovo ThinkPad",
    bestFor: "Tally, MS Office, ERP, billing, HR & admin",
    price: "From ₹2,500/mo",
  },
  {
    tier: "Power / Multitasking",
    cpu: "Intel Core i5 / i7 (10th–11th Gen)",
    ramSsd: "16 GB RAM · 512 GB NVMe SSD",
    brands: "Dell Latitude, HP EliteBook, ThinkPad T-Series",
    bestFor: "Software dev, heavy Excel, design & managers",
    price: "From ₹3,500/mo",
  },
  {
    tier: "Desktop Workstation",
    cpu: "Intel Core i5 + 19\"–22\" Monitor",
    ramSsd: "8 GB / 16 GB RAM · 256 GB+ SSD",
    brands: "HP ProDesk, Dell OptiPlex, Lenovo ThinkCentre",
    bestFor: "Fixed office desks, GIDC dispatch & accounts",
    price: "From ₹1,500/mo",
  },
];

export default function LaptopRentalPage() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Laptop & Desktop Rental in Vadodara"
        badge="Corporate IT Rentals · Bulk & Monthly Plans"
        title="Corporate Laptop & Desktop Rental in Vadodara"
        subtitle="Business-grade Dell Latitude, Lenovo ThinkPad & HP ProBook rentals for offices, training batches & GIDC teams"
        description="Scale your workforce without locking up capital in rapidly depreciating hardware. Ashmiti Enterprise supplies tested business laptops and desktop PC bundles on monthly or project-term rent across Vadodara, Makarpura GIDC, Savli GIDC, Nandesari GIDC, Halol, Ankleshwar, and Bharuch — starting from ₹2,500/month for corporate Core i5 laptops and ₹1,500/month for desktop PCs (indicative, excl. GST) with GST invoicing and local replacement support."
        imageSrc="/plan-laptop.webp"
        imageAlt="Business laptop available for corporate rental in Vadodara by Ashmiti Enterprise"
        imageCaption="Tested commercial series · RAM/SSD configured · Local Vadodara support"
        highlights={[
          {
            label: "Starting from ₹2,500/month",
            detail: "Indicative Vadodara market pricing (excl. GST) for commercial Core i5 laptops with SSD.",
          },
          {
            label: "Bulk & Short-Term Ready",
            detail: "Deploy 1 to 50+ matched systems for new hires, audits, training batches, or project offices.",
          },
          {
            label: "Quick Local Replacement",
            detail: "Direct hardware support from our Jetalpur, Vadodara technical desk to keep teams productive.",
          },
        ]}
      />

      {/* In-Demand Rental Plans */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              In-Demand IT Rental Configurations
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Business Laptops &amp; Desktops on Rent
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Looking to buy restored business laptops outright instead of renting? Explore our{" "}
              <Link href="/services/refurbished-products" className="text-emerald-800 underline hover:text-emerald-900">
                Refurbished Products
              </Link>{" "}
              or{" "}
              <Link href="/services/printer-it-equipment" className="text-emerald-800 underline hover:text-emerald-900">
                Commercial IT Equipment
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {laptopRentalPlans.map((item) => (
              <article
                key={item.name}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-green-400 hover:shadow-md transition-all"
              >
                <div className="mb-3">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-green-800 bg-green-50 px-2.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.summary}</p>
                <ul className="space-y-2 text-sm text-gray-700 mb-5 flex-1">
                  {item.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <p className="text-sm font-bold text-emerald-800">{item.priceNote}</p>
                  <a
                    href={whatsappHref(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[#16803c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#136c33] transition-colors"
                  >
                    Request Rental Quote on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pure SSR Configuration Matrix */}
      <section className="py-12 sm:py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Quick Spec Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Standard Corporate Rental Tiers
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Indicative monthly rates (excl. GST) — volume discounts apply on orders of 5+ units or 6–12 month tenures.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-600 border-b border-gray-200">
                  <th className="py-3 px-4 font-semibold">Tier</th>
                  <th className="py-3 px-4 font-semibold">Processor</th>
                  <th className="py-3 px-4 font-semibold">Memory &amp; Storage</th>
                  <th className="py-3 px-4 font-semibold">Commercial Series</th>
                  <th className="py-3 px-4 font-semibold">Best Suited For</th>
                  <th className="py-3 px-4 font-semibold">Indicative Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {configMatrix.map((row) => (
                  <tr key={row.tier} className="hover:bg-green-50/30 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-gray-900 whitespace-nowrap">{row.tier}</td>
                    <td className="py-3.5 px-4 text-gray-700">{row.cpu}</td>
                    <td className="py-3.5 px-4 text-gray-700">{row.ramSsd}</td>
                    <td className="py-3.5 px-4 text-gray-600">{row.brands}</td>
                    <td className="py-3.5 px-4 text-gray-600">{row.bestFor}</td>
                    <td className="py-3.5 px-4 font-semibold text-emerald-800 whitespace-nowrap">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ServiceDetails slug="laptop-rental" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Laptop & Desktop Rental in Vadodara | Corporate IT Leasing",
  "Rent commercial Dell Latitude, Lenovo ThinkPad & HP ProBook laptops and desktop PCs in Vadodara from ₹2,500/month. Bulk corporate & GIDC plans with GST billing.",
  "/services/laptop-rental"
);
