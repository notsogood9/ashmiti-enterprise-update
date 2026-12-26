import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import ServiceHero from "../componets/serviceHero";
import ServicesOverview from "../componets/servicesOverview";
import CartridgeServices from "../componets/cartridgeServices";
import PrinterServices from "@/app/componets/printerServices";
import ComputerLaptopServices from "@/app/componets/computerLaptopServices";
import ServiceCTA from "../componets/serviceCTA";

const specializedServices = [
  {
    title: "Printer Rental in Vadodara",
    price: "Starting from ₹1,500/mo",
    summary: "Monthly commercial laser printer, duplex MFP & A3 copier leasing with optional bundled toner.",
    href: "/services/printer-rental",
  },
  {
    title: "On-Site Printer Repair",
    price: "Visit starting from ₹350",
    summary: "Doorstep breakdown repair for fuser films, rollers, paper jams & boards with no contract lock-in.",
    href: "/services/printer-repair",
  },
  {
    title: "Laptop & Desktop Rental",
    price: "Starting from ₹2,500/mo",
    summary: "Commercial Dell, Lenovo & HP laptop and desktop bundles for corporate teams, training & audits.",
    href: "/services/laptop-rental",
  },
  {
    title: "Bulk Toner Supplier Gujarat",
    price: "Starting from ₹500/unit",
    summary: "Wholesale compatible & remanufactured toner supply with GST invoicing across Gujarat GIDC hubs.",
    href: "/services/bulk-toner-supplier",
  },
];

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

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Solutions", item: absoluteUrl("/services") },
  ],
};

function OurOfferingsPage() {
  return (
    <div className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(servicesSchema) }}
      />
      <ServiceHero />
      <ServicesOverview />

      {/* Specialized Commercial Service Spokes */}
      <section className="py-10 sm:py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-2">
              Dedicated Vadodara &amp; Gujarat Services
            </p>
            <h2 className="font-heading font-normal text-gray-950 mb-2">
              Specialized Rental, Repair &amp; Bulk Supply Programs
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Jump directly to focused service pages with model compatibility tables and indicative starting rates (excl. GST).
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specializedServices.map((item) => (
              <div
                key={item.href}
                className="group relative flex flex-col rounded-xl border border-gray-200 bg-[#f8f9f8] p-5 hover:border-emerald-600 hover:bg-white transition-all"
              >
                <span className="text-xs font-semibold text-emerald-800 mb-2">{item.price}</span>
                <h3 className="font-heading font-normal text-lg text-gray-950 group-hover:text-emerald-800 transition-colors mb-2">
                  <Link href={item.href} className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-emerald-700">
                    {item.title}
                  </Link>
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">{item.summary}</p>
                <span aria-hidden="true" className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-800">
                  Explore details →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate & Bulk Supply Band */}
      <section id="products" className="py-12 sm:py-16 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              Corporate &amp; Institutional Supply
            </p>
            <h2 className="font-heading font-normal text-gray-950 mb-3">
              Tailored bulk orders and multi-office contracts
            </h2>
            <p className="text-gray-600">
              Whether you manage a single office floor or multi-city branches, we align cartridge supply, printer rentals, and AMC under one dependable partner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {bulkHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-[#f8f9f8] p-5 hover:border-emerald-600/50 hover:bg-white transition-colors"
              >
                <div className="h-1 w-8 rounded-full bg-[#16803c] mb-4" />
                <h3 className="font-heading font-normal text-gray-950 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-green-50/70 border border-green-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading font-normal text-gray-950">
                Looking for a custom multi-printer or bulk cartridge quotation?
              </h3>
              <p className="text-sm text-gray-700 mt-1">
                Share your printer models and approximate monthly volume for a tailored B2B proposal.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center px-5 py-3 rounded-lg bg-[#16803c] text-white text-[15px] font-medium hover:bg-[#136c33] transition-colors"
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
  "Printer, Toner & IT Solutions Vadodara",
  "Explore cartridge refilling, remanufactured toner, printer rentals, AMC, refurbished products and IT equipment solutions from Ashmiti Enterprise in Vadodara.",
  "/services"
);
