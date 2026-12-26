import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import React from "react";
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
