import CartridgeFinder from "@/app/componets/CartridgeFinder";
import ServiceDetails from "@/app/componets/ServiceDetails";
import ModelCompatibilityAccordion from "@/app/componets/ModelCompatibilityAccordion";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import CartridgeServices from "@/app/componets/cartridgeServices";
import ServiceCTA from "@/app/componets/serviceCTA";

export default function AshmitiRemanufacturedCartridge() {
  return (
    <div className="overflow-x-hidden">
      <div className="catalogue-shell pt-20 sm:pt-24">
        <CartridgeFinder defaultMode="printer" />
        <div className="mt-6">
          <h1>Toner Cartridges & Refilling in Vadodara</h1>
          <p className="mt-2 text-sm leading-6 text-gray-600 sm:text-base">
            Find toner by printer model.<br />
            Compare refills and replacements.
          </p>
        </div>
      </div>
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
              className="shrink-0 inline-flex items-center px-5 py-2.5 rounded-lg bg-(--accent) text-white text-sm font-semibold hover:bg-(--accent-hover) transition-colors"
            >
              View Bulk Toner Supply
            </Link>
          </div>
        </div>
      </section>

      <section id="toner-refilling" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-7">
        <h2 className="text-xl font-semibold">Toner refilling or cartridge exchange?</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-700">A faded page can indicate low toner. Repeating marks may point to a worn drum. Share the printer model, cartridge code and a sample print so we can advise on refilling or exchange. Include your PIN code to check collection options in Gorwa, Harni or Ranoli.</p>
        <Link href="/contact#contact-details" className="mt-3 inline-block font-semibold underline">Check your cartridge model</Link>
      </section>

      <ServiceDetails
        slug="remanufactured-cartridge"
        description="Ashmiti Enterprise provides toner cartridge refilling, compatible and remanufactured laser cartridges, empty cartridge exchange, and bulk corporate cartridge procurement across Vadodara, GIDC estates, and Gujarat. Every HP 12A, 88A, 78A, 05A, Canon 337, Brother TN-2365, and Samsung unit is stripped, fitted with fresh OPC drums, wiper blades, and calibrated toner, and test-printed to lower your cost per page for high-volume office and industrial printing."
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
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Toner Cartridge Refilling in Vadodara",
  "HP 12A and 88A toner refilling, Canon 337 cartridge exchange and compatible laser cartridges for offices in Gorwa (390016) and across Vadodara.",
  "/services/remanufactured-cartridge"
);
