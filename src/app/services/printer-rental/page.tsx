import React from "react";
import Link from "next/link";
import OfferingHero from "@/app/componets/OfferingHero";
import ModelCompatibilityAccordion from "@/app/componets/ModelCompatibilityAccordion";
import ServiceDetails from "@/app/componets/ServiceDetails";
import ServiceCTA from "@/app/componets/serviceCTA";
import { whatsappHref } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

const rentalProducts = [
  {
    name: "Compact Office Laser Printer (HP 1020 Plus / P1108 / Canon LBP2900B)",
    badge: "Billing & Admin Desks",
    priceNote: "Starting from ₹1,500/month (indicative, excl. GST)",
    summary:
      "Reliable A4 monochrome laser printers for reception desks, accounts teams, and small offices printing 1,500–3,000 pages per month.",
    specs: [
      "Speed: 14–18 ppm crisp monochrome output",
      "Cartridge: HP 12A / 88A or Canon 303 (optional bundled refill)",
      "Zero upfront hardware purchase cost",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like a quotation for Compact Office Laser Printer Rental in Vadodara (starting from ₹1,500/mo). Please share available models and plan terms.",
  },
  {
    name: "All-in-One Duplex Wi-Fi MFP (Brother DCP-L2541DW / Canon MF246dn)",
    badge: "Most In-Demand",
    priceNote: "Starting from ₹2,000/month (indicative, excl. GST)",
    summary:
      "Print, scan, and copy with automatic duplex, ADF, and LAN/Wi-Fi sharing — ideal for 5–20 member corporate floors and GIDC offices.",
    specs: [
      "Speed: 27–30 ppm with automatic two-sided printing",
      "35-sheet Auto Document Feeder (ADF) for fast invoice scanning",
      "Preventive maintenance & toner replenishment options available",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to enquire about All-in-One Duplex Wi-Fi MFP Rental (Brother DCP-L2541DW / Canon MF246dn) in Vadodara. Please share monthly rental and per-page plans.",
  },
  {
    name: "High-Speed Network Laser MFP (HP Pro 400 M425dn / Kyocera M2040dn)",
    badge: "Heavy-Duty Workgroup",
    priceNote: "Starting from ₹2,800/month (indicative, excl. GST)",
    summary:
      "Built for high-volume dispatch, logistics, hospitals, and factory offices across Makarpura, Savli, Nandesari, and Halol GIDC.",
    specs: [
      "Speed: 33–40 ppm heavy-duty network duplex engine",
      "Handles 10,000+ pages/month with high-yield cartridges",
      "Priority local technician support & standby unit option",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, we need a Heavy-Duty Network Laser MFP on rent (HP Pro 400 / Kyocera M2040dn) for our office/plant. Please share monthly rental quotation.",
  },
  {
    name: "A3 Departmental Photocopier (Canon iR / Ricoh MP / Kyocera TASKalfa)",
    badge: "Enterprise & GIDC",
    priceNote: "Custom monthly or pay-per-print plan (excl. GST)",
    summary:
      "Multi-tray A3/A4 photocopiers for engineering drawings, manufacturing compliance docs, educational institutes, and large branches.",
    specs: [
      "A3 & A4 print, scan-to-email, and network copy",
      "Transparent cost-per-copy (CPC) billing with GST invoice",
      "Consumables, drum, and spares bundled under one SLA",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like a quotation for an A3 Departmental Photocopier on rent / pay-per-print in Vadodara or Gujarat GIDC.",
  },
];

export default function PrinterRentalPage() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Printer Rental in Vadodara"
        badge="Zero CapEx · Monthly & Pay-Per-Print Plans"
        title="Printer Rental in Vadodara"
        subtitle="Commercial laser printers, duplex MFPs & A3 copiers on flexible monthly rent across Vadodara & Gujarat GIDC"
        description="Equip your office, factory, or project site with commercial HP, Canon, Brother, Ricoh, and Kyocera printers without heavy upfront capital expenditure. Rental plans start from ₹1,500/month (indicative, excl. GST) with optional bundled toner cartridges, preventive servicing, and doorstep support from our Vadodara engineers."
        imageSrc="/printer/HP Laserjet Pro 400 MFP.webp"
        imageAlt="Commercial HP LaserJet Pro 400 MFP available for printer rental in Vadodara"
        imageCaption="Monthly rental & per-page plans · Installed & supported locally in Vadodara"
        highlights={[
          {
            label: "Starting from ₹1,500/month",
            detail: "Indicative Vadodara market pricing (excl. GST) tailored to your printer class and monthly page volume.",
          },
          {
            label: "Optional All-Inclusive Cartridges",
            detail: "Bundle print-tested toner cartridges and preventive maintenance into one predictable GST invoice.",
          },
          {
            label: "Vadodara & GIDC Coverage",
            detail: "Fast deployment across Jetalpur, Alkapuri, Makarpura GIDC, Savli GIDC, Nandesari GIDC, Halol & Ankleshwar.",
          },
        ]}
      />

      {/* In-Demand Rental Products */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              In-Demand Rental Printers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Popular Office Printers &amp; Copiers on Rent
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Compare workhorse models by monthly volume and indicative starting rental. Already own printers and only need maintenance? View our{" "}
              <Link href="/services/printer-amc" className="text-emerald-800 underline hover:text-emerald-900">
                Printer AMC plans
              </Link>{" "}
              or{" "}
              <Link href="/services/printer-repair" className="text-emerald-800 underline hover:text-emerald-900">
                On-Site Printer Repair
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rentalProducts.map((item) => (
              <article
                key={item.name}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-green-400 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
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
                    Get Rental Quote on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ModelCompatibilityAccordion
        variant="printer"
        heading="Supported Commercial Printer Models for Rental"
        subheading="Browse available HP, Canon, Brother, Ricoh, Xerox, and Kyocera models supported for monthly office rental across Vadodara and Gujarat."
        contextLabel="Printer Rental Vadodara"
      />

      <ServiceDetails slug="printer-rental" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Printer Rental in Vadodara | Monthly MFP & Copier Leasing",
  "Rent commercial HP, Canon, Brother & Kyocera laser printers and MFPs in Vadodara from ₹1,500/month. Flexible monthly & pay-per-print plans with local support.",
  "/services/printer-rental"
);
