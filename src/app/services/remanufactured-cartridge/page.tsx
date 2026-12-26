import ServiceDetails from "@/app/componets/ServiceDetails";
import ModelCompatibilityAccordion from "@/app/componets/ModelCompatibilityAccordion";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import OfferingHero from "@/app/componets/OfferingHero";
import CartridgeServices from "@/app/componets/cartridgeServices";
import ServiceCTA from "@/app/componets/serviceCTA";

export default function AshmitiRemanufacturedCartridge() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Toner Cartridge Refilling & Remanufacturing"
        badge="Vadodara In-House Facility · Bulk & Corporate Supply"
        title="Toner Cartridge Refilling & Remanufacturing in Vadodara"
        subtitle="Compatible & remanufactured laser toner cartridges rebuilt and print-tested in our Vadodara (Baroda) facility"
        description="Ashmiti Enterprise provides toner cartridge refilling, compatible and remanufactured laser cartridges, empty cartridge exchange, and bulk corporate cartridge procurement across Vadodara, GIDC estates, and Gujarat. Every HP 12A, 88A, 78A, 05A, Canon 337, Brother TN-2365, and Samsung unit is stripped, fitted with fresh OPC drums, wiper blades, and calibrated toner, and test-printed to lower your cost per page for high-volume office and industrial printing."
        imageSrc="/cartdige/HP 12A.webp"
        imageAlt="Toner cartridge refilling and remanufacturing in Vadodara by Ashmiti Enterprise"
        imageCaption="Print-tested before dispatch · Lower cost per page for office & GIDC fleets"
        highlights={[
          {
            label: "Full Component Remanufacturing",
            detail: "Worn OPC drums, wiper blades, PCRs, and seals are replaced rather than simply topped up for consistent dark output.",
          },
          {
            label: "Corporate & Bulk Procurement",
            detail: "Scheduled monthly replenishment, GST invoicing, and multi-model compatibility checks for Vadodara offices and GIDC plants.",
          },
          {
            label: "Empty Cartridge Exchange",
            detail: "Trade empty shells against print-tested compatible or remanufactured cartridges to reduce per-page print costs and e-waste.",
          },
        ]}
      />

      {/* Detailed Cartridge Catalog */}
      <CartridgeServices />

      {/* Brand & Model Compatibility Table (Zero-JS SSR) */}
      <ModelCompatibilityAccordion
        variant="cartridge"
        heading="Toner Cartridge Model Compatibility & Indicative Pricing"
        subheading="Expand your printer brand to check HP, Canon, Brother, Ricoh, Xerox, and Kyocera cartridge codes, page yields, and indicative Vadodara refilling or compatible rates."
        contextLabel="Toner Cartridge Refilling Vadodara"
      />

      {/* Cross-link to Bulk Supplier Spoke */}
      <section className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-green-50/70 border border-green-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Procuring cartridges in bulk for a factory, school, or multi-branch office?
              </h2>
              <p className="text-sm text-gray-700 mt-1">
                Explore volume B2B rates, GST invoicing, and scheduled monthly replenishment across Gujarat industrial belts.
              </p>
            </div>
            <Link
              href="/services/bulk-toner-supplier"
              className="shrink-0 inline-flex items-center px-5 py-2.5 rounded-lg bg-[#16803c] text-white text-sm font-semibold hover:bg-[#136c33] transition-colors"
            >
              View Bulk Toner Supply
            </Link>
          </div>
        </div>
      </section>

      <ServiceDetails slug="remanufactured-cartridge" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Toner Cartridge Refilling in Vadodara",
  "Toner cartridge refilling, compatible & remanufactured cartridges, cartridge exchange and bulk corporate supply for HP, Canon & Brother in Vadodara.",
  "/services/remanufactured-cartridge"
);
