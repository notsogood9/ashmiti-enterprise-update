import { pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import ServiceHero from "../componets/serviceHero";
import ServicesOverview from "../componets/servicesOverview";
import CartridgeServices from "../componets/cartridgeServices";
import PrinterServices from "@/app/componets/printerServices";
import ComputerLaptopServices from "@/app/componets/computerLaptopServices";
import ServiceCTA from "../componets/serviceCTA";

const bulkHighlights = [
  {
    title: "Volume Pricing & GST Invoicing",
    detail: "Structured B2B rates with compliant GST billing for multi-department and GIDC requirements.",
  },
  {
    title: "Scheduled Replenishment",
    detail: "Planned monthly or weekly cartridge and consumable deliveries matched to your office print cycle.",
  },
  {
    title: "Empty Shell Exchange",
    detail: "Organised pickup of used cartridges against filled replacements to keep e-waste out of landfills.",
  },
  {
    title: "Dedicated Single-Point Support",
    detail: "Direct coordination with our Vadodara team for quotes, compatibility checks, and rapid service calls.",
  },
];

function OurOfferingsPage() {
  return (
    <div className="overflow-x-hidden">
      <ServiceHero />
      <ServicesOverview />

      {/* Corporate & Bulk Supply Band */}
      <section id="products" className="py-12 sm:py-16 bg-white scroll-mt-24 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Corporate &amp; Institutional Supply
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Tailored Bulk Orders &amp; Multi-Office Contracts
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Whether you manage a single office floor or multi-city branches, we align cartridge supply, printer rentals, and AMC under one dependable partner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {bulkHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5 hover:border-green-400 hover:bg-white transition-all"
              >
                <div className="h-1.5 w-10 rounded-full bg-green-600 mb-4" />
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-green-50/70 border border-green-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900">
                Looking for a custom multi-printer or bulk cartridge quotation?
              </h3>
              <p className="text-sm text-gray-700 mt-0.5">
                Share your printer models and approximate monthly volume for a tailored B2B proposal.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
            >
              Request Bulk Quote
            </Link>
          </div>
        </div>
      </section>

      <CartridgeServices />
      <PrinterServices />
      <ComputerLaptopServices />
      <ServiceCTA />
    </div>
  );
}

export default OurOfferingsPage;

export const metadata = pageMetadata(
  "Printing & IT Services in Vadodara",
  "Explore cartridge refilling, remanufactured toner, printer rentals, AMC, refurbished products and IT equipment from Ashmiti Enterprise in Vadodara.",
  "/services"
);
