import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import React from "react";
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
