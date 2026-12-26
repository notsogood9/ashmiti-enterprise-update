import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import OfferingHero from "@/app/componets/OfferingHero";
import PrinterServices from "@/app/componets/printerServices";
import ServiceCTA from "@/app/componets/serviceCTA";

export default function PrintersITEquipmentAccessories() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Printers, IT Equipment & Accessories"
        badge="B2B Equipment Supply"
        title="Printers, IT Equipment & Accessories"
        subtitle="Enterprise-grade technology sourced from reputed B2B distributors"
        description="Complete range of laser printers, photocopiers, multifunction devices (MFPs), desktops, laptops on rent, and genuine IT accessories from HP, Canon, Brother, Dell, and Lenovo across Vadodara (Baroda). Available for outright purchase or flexible monthly computer and printer rental plans."
        imageSrc="/printer/Canon LBP6200d.webp"
        imageAlt="Commercial Laser Printers and IT Equipment"
        imageCaption="Outright purchase & flexible rental plans · Vadodara & Gujarat"
        highlights={[
          {
            label: "Matched to Your Workload",
            detail: "We recommend printer models based on actual monthly page volume and toner economics.",
          },
          {
            label: "Rent or Buy Flexibility",
            detail: "Choose outright ownership or low-commitment monthly rental contracts for teams.",
          },
          {
            label: "Installation & Support",
            detail: "Local setup, driver configuration, and ongoing cartridge & AMC support from one partner.",
          },
        ]}
      />

      {/* Detailed Printer Catalog */}
      <PrinterServices />

      {/* Cross-link to Rental Spokes */}
      <section className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-green-50/70 border border-green-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Prefer monthly leasing instead of outright hardware purchase?
              </h2>
              <p className="text-sm text-gray-700 mt-1">
                Compare zero-CapEx monthly plans for commercial printers and corporate laptops across Vadodara &amp; Gujarat.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/services/printer-rental"
                className="inline-flex items-center px-4 py-2.5 rounded-lg bg-[#16803c] text-white text-sm font-semibold hover:bg-[#136c33] transition-colors"
              >
                Printer Rental
              </Link>
              <Link
                href="/services/laptop-rental"
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-emerald-700 bg-white text-emerald-800 text-sm font-semibold hover:bg-emerald-50 transition-colors"
              >
                Laptop Rental
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceDetails slug="printer-it-equipment" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Printers & IT Equipment in Vadodara",
  "Source office printers, computers and IT accessories in Vadodara. Share your workload and specifications for equipment recommendations and a quotation.",
  "/services/printer-it-equipment"
);
