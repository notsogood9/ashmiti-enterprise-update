import React from "react";
import Link from "next/link";
import OfferingHero from "@/app/componets/OfferingHero";
import ModelCompatibilityAccordion from "@/app/componets/ModelCompatibilityAccordion";
import ServiceDetails from "@/app/componets/ServiceDetails";
import ServiceCTA from "@/app/componets/serviceCTA";
import { whatsappHref } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

const repairServices = [
  {
    name: "On-Site Laser Printer Inspection & Diagnostics",
    badge: "Doorstep Service",
    priceNote: "Starting from ₹350/visit (indicative, excl. GST)",
    summary: "Get a fault diagnosis and a written repair estimate at your office.",
    points: [
      "Covers HP, Canon, Brother, Ricoh, Xerox, and Kyocera printers",
      "Transparent fault report before replacing any spare part",
      "No contract lock-in — pay strictly for the completed repair",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I need an On-Site Printer Repair visit in Vadodara (inspection starting from ₹350). My printer model is: ",
  },
  {
    name: "Fuser Film, Pressure Roller & Smudge-Print Repair",
    badge: "Most In-Demand",
    priceNote: "Starting from ₹750 (indicative, excl. GST — model-dependent)",
    summary: "Fix smudged toner, wrinkled pages and jams at the paper exit.",
    points: [
      "High-grade Teflon fuser films & silicone grease servicing",
      "Full fuser assembly inspection and thermal test printing",
      "Extends printer life by tens of thousands of pages",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, my laser printer has paper crinkling / toner smudging / fuser issues. Please share fuser repair estimate in Vadodara.",
  },
  {
    name: "Pickup Roller, Separation Pad & Paper-Jam Overhaul",
    badge: "Fast Turnaround",
    priceNote: "Starting from ₹450 (indicative, excl. GST — model-dependent)",
    summary: "Fix missed pickups, repeated jams and double feeding.",
    points: [
      "Replaces hardened rubber pickup rollers and separation pads",
      "Complete internal dust extraction and paper-path alignment",
      "Verified with multi-page continuous feed test prints",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, my printer is jamming or not picking up paper properly. Please share pickup roller repair availability in Vadodara.",
  },
  {
    name: "Formatter Board, Laser Scanner & ADF Servicing",
    badge: "Workshop Precision",
    priceNote: "Quoted after diagnosis (excl. GST)",
    summary: "Diagnose scanner errors and USB or network connection faults.",
    points: [
      "Tested formatter boards, power supplies, and scanner assemblies",
      "Ideal for high-value HP Pro 400, Canon MF, and Brother MFPs",
      "Optional standby printer arrangement for AMC clients",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I need printer board / scanner / ADF repair in Vadodara. Please share workshop inspection details.",
  },
];

export default function PrinterRepairPage() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Printer Repair in Vadodara"
        badge="Doorstep Technicians · No Contract Lock-In"
        title="On-Site Printer Repair & Service in Vadodara"
        subtitle="Fast laser printer & MFP breakdown repair for HP, Canon, Brother, Ricoh, Xerox & Kyocera across Vadodara & GIDC"
        imageSrc="/aboutImages/workshop-1600.webp"
        imageAlt="Ashmiti Enterprise printer repair workshop and technician diagnostics in Vadodara"
        imageCaption="In-house Jetalpur workshop · Transparent diagnostics & tested spares"
      />

      {/* In-Demand Repair Services */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Common Breakdown Repairs
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Laser Printer &amp; MFP Repair Services
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Book a single breakdown repair or protect multiple office printers under a scheduled{" "}
              <Link href="/services/printer-amc" className="text-emerald-800 underline hover:text-emerald-900">
                Printer AMC contract
              </Link>
              . If print quality issues are cartridge-related, see{" "}
              <Link href="/services/remanufactured-cartridge" className="text-emerald-800 underline hover:text-emerald-900">
                Toner Cartridge Refilling
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {repairServices.map((item) => (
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
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <p className="text-sm font-bold text-emerald-800">{item.priceNote}</p>
                  <a
                    href={whatsappHref(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-semibold text-white hover:bg-(--accent-hover) transition-colors"
                  >
                    Book Repair on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ModelCompatibilityAccordion
        variant="printer"
        heading="Printer Brands & Models We Repair in Vadodara"
        subheading="Check supported HP, Canon, Brother, Ricoh, Xerox, and Kyocera office laser printers and copiers serviced by our Vadodara engineers."
        contextLabel="Printer Repair Vadodara"
      />

      <section id="printer-repair" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-7">
        <h2 className="text-xl font-semibold">Printer repair at your office</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-700">For paper jams, tell us which tray feeds the paper and where it stops. For faded prints, include the cartridge code and a sample without confidential details. Ask us to confirm the visit fee for your address in Bhayli, Padra or elsewhere in Vadodara.</p>
        <Link href="/contact#contact-details" className="mt-3 inline-block font-semibold underline">Request a printer repair estimate</Link>
      </section>

      <ServiceDetails
        slug="printer-repair"
        description="Stop losing billing hours to paper jams, fuser failures, or faded prints. Ashmiti Enterprise provides doorstep printer repair and workshop servicing across Jetalpur, Alkapuri, Makarpura GIDC, Savli GIDC, Nandesari GIDC, Waghodia, and Halol — with inspection visits starting from ₹350 (indicative, excl. GST) and clear written spare-part estimates."
        highlights={[
          {
            label: "Visits Starting from ₹350",
            detail: "Indicative Vadodara inspection charge (excl. GST); spare parts are quoted clearly before replacement.",
          },
          {
            label: "Multi-Brand Expertise",
            detail: "20+ years repairing HP LaserJet, Canon imageCLASS, Brother DCP/HL, Ricoh, Xerox, and Kyocera fleets.",
          },
          {
            label: "Ready Spare-Part Stock",
            detail: "Fuser films, pickup rollers, separation pads, and scanner assemblies stocked locally in Vadodara.",
          },
        ]}
      />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Printer Repair in Vadodara | Laser & MFP Service",
  "Request on-site laser printer repair for paper jams, faded prints or feed errors in Makarpura GIDC (390010) and across Vadodara. Visits from ₹350 before GST.",
  "/services/printer-repair"
);
