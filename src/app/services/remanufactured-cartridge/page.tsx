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
        breadcrumbLabel="Ashmiti Remanufactured Cartridge"
        badge="In-House Remanufacturing"
        title="Ashmiti Remanufactured Cartridge"
        subtitle="Remanufactured in our own Vadodara (Baroda) facility"
        description="We specialize in fully remanufactured laser toner and ink cartridges — including popular HP 12A, 88A, 78A, Canon 337, and Brother TN-2365 series — replacing all major worn components (OPC drum, wiper blade, PCR, and toner) for crisp, leak-free output. Ask about print testing, expected yield, and cartridge compatibility before ordering."
        imageSrc="/cartdige/HP 12A.jpg"
        imageAlt="Ashmiti Remanufactured Cartridge"
        imageCaption="Print-tested before every dispatch · Up to 2.5x usable life"
        highlights={[
          {
            label: "Full Component Rebuild",
            detail: "Worn drums, blades, PCRs, and seals are replaced rather than simply topped up.",
          },
          {
            label: "Multi-Print Quality Check",
            detail: "Every unit is test-printed in-house to verify dark, streak-free pages before delivery.",
          },
          {
            label: "Sustainable Exchange",
            detail: "Empty shells are collected against filled cartridges to cut office printing costs and e-waste.",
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
  "Remanufactured Toner Cartridges in Vadodara",
  "Remanufactured laser toner cartridges and cartridge refilling for HP, Canon, Brother and Samsung office printers in Vadodara. Check compatibility and request a quotation.",
  "/services/remanufactured-cartridge"
);
