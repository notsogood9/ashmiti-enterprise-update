import React from "react";
import Link from "next/link";
import OfferingHero from "@/app/componets/OfferingHero";
import ModelCompatibilityAccordion from "@/app/componets/ModelCompatibilityAccordion";
import ServiceDetails from "@/app/componets/ServiceDetails";
import ServiceCTA from "@/app/componets/serviceCTA";
import { whatsappHref } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

const bulkPackages = [
  {
    name: "High-Demand Office Compatible Cartridges (HP 12A, 88A, 78A, 83A, 05A)",
    badge: "Most In-Demand B2B",
    priceNote: "Starting from ₹450/unit (indicative, excl. GST — volume tiers)",
    summary:
      "Print-tested compatible and remanufactured laser cartridges supplied in cartons or scheduled monthly batches for offices, schools, and hospitals.",
    points: [
      "Consistent dark print density & full rated page yield",
      "Compliant GST tax invoicing with HSN code for corporate procurement",
      "Written replacement cover on manufacturing or seal defects",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, we want a B2B bulk quotation for Compatible HP Toner Cartridges (12A/88A/78A/83A/05A) for our Gujarat office/plant. Monthly quantity: ",
  },
  {
    name: "Canon 337 / 925 & Brother TN-2365 Corporate Supply Packs",
    badge: "Multi-Department Fleets",
    priceNote: "Starting from ₹450–₹550/unit (indicative, excl. GST)",
    summary:
      "Dedicated recurring stock for Canon imageCLASS and Brother duplex fleets deployed across accounts, HR, and factory dispatch desks.",
    points: [
      "Separate Brother drum units (DR-2365) & toner packs in stock",
      "Model-wise packing labelled for multi-branch distribution",
      "Scheduled monthly dispatch across Vadodara & Gujarat",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, please share bulk corporate pricing for Canon 337/925 and Brother TN-2365 compatible cartridges.",
  },
  {
    name: "Industrial & A3 Copier Toners (Ricoh, Xerox, Kyocera)",
    badge: "GIDC & Heavy Volume",
    priceNote: "Volume B2B rate card on request (excl. GST)",
    summary:
      "High-yield monochrome and departmental copier cartridges for manufacturing plants across Makarpura, Savli, Nandesari, Halol, Ankleshwar, and Bharuch.",
    points: [
      "Supports Kyocera TK-1178/TK-4109, Ricoh SP/MP & Xerox fleets",
      "Reduces cost per page significantly vs. retail OEM boxes",
      "Single-vendor billing alongside printer AMC or rentals",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, we need bulk industrial / A3 copier toners (Ricoh / Xerox / Kyocera) for our GIDC unit in Gujarat. Please share a quotation.",
  },
  {
    name: "Scheduled Monthly Replenishment + Empty Shell Exchange",
    badge: "Lowest Cost Per Page",
    priceNote: "Custom contract pricing with shell buyback credit",
    summary:
      "Combine monthly bulk compatible cartridge delivery with organised pickup of empty shells to maximise savings and meet ESG / e-waste goals.",
    points: [
      "Dedicated buffer stock held at our Vadodara warehouse",
      "Single point of contact for procurement & technical queries",
      "GeM, MSME (Udyam), and GST registered supplier since 2002",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, we are interested in setting up a Scheduled Monthly Bulk Cartridge Supply + Empty Shell Exchange contract in Gujarat.",
  },
];

export default function BulkTonerSupplierPage() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Bulk Toner Cartridge Supplier in Gujarat"
        badge="B2B Wholesale · GST Invoicing · GeM & MSME Registered"
        title="Bulk & Corporate Compatible Toner Cartridge Supplier in Gujarat"
        subtitle="Reliable wholesale compatible & remanufactured toner supply for offices, institutions & GIDC industrial estates"
        description="Ashmiti Enterprise supplies print-tested compatible and remanufactured laser toner cartridges in bulk across Vadodara, Makarpura GIDC, Savli GIDC, Nandesari GIDC, Waghodia, Halol, Ankleshwar, Bharuch, Ahmedabad, and Surat. Starting from ₹450/unit (indicative, excl. GST) with volume pricing, GST invoicing, and scheduled monthly replenishment."
        imageSrc="/aboutImages/warehouse-inventory.webp"
        imageAlt="Bulk compatible toner cartridge warehouse inventory at Ashmiti Enterprise Vadodara"
        imageCaption="Ready corporate buffer stock · GST & MSME registered supplier since 2002"
        highlights={[
          {
            label: "Volume Rates from ₹450/unit",
            detail: "Indicative B2B starting price (excl. GST) scaled by cartridge model, order quantity, and contract frequency.",
          },
          {
            label: "Gujarat Industrial Corridor Delivery",
            detail: "Direct supply to Makarpura, Savli, Nandesari, Waghodia, Halol, Ankleshwar, Bharuch & major Gujarat cities.",
          },
          {
            label: "Print-Tested Quality Assurance",
            detail: "Every batch is checked for dark output, chip recognition, and clean seals with written replacement terms.",
          },
        ]}
      />

      {/* In-Demand Bulk Packages */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Corporate &amp; Industrial Supply
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              In-Demand Bulk Toner Supply Programs
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Need individual cartridge refilling or single-unit empty shell exchange in Vadodara? Visit our{" "}
              <Link href="/services/remanufactured-cartridge" className="text-emerald-800 underline hover:text-emerald-900">
                Toner Cartridge Refilling &amp; Remanufacturing
              </Link>{" "}
              page.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bulkPackages.map((pkg) => (
              <article
                key={pkg.name}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-green-400 hover:shadow-md transition-all"
              >
                <div className="mb-3">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-green-800 bg-green-50 px-2.5 py-0.5 rounded-full">
                    {pkg.badge}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{pkg.summary}</p>
                <ul className="space-y-2 text-sm text-gray-700 mb-5 flex-1">
                  {pkg.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <p className="text-sm font-bold text-emerald-800">{pkg.priceNote}</p>
                  <a
                    href={whatsappHref(pkg.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[#16803c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#136c33] transition-colors"
                  >
                    Request Bulk Rate Card on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ModelCompatibilityAccordion
        variant="cartridge"
        heading="Bulk Compatible Toner Cartridge Compatibility Matrix"
        subheading="Expand your printer brand to check ready-stock HP, Canon, Brother, Ricoh, Xerox, and Kyocera cartridge codes and indicative starting rates."
        contextLabel="Bulk Toner Supplier Gujarat"
      />

      <ServiceDetails slug="bulk-toner-supplier" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Bulk Toner Cartridge Supplier in Gujarat | B2B Compatible Cartridges",
  "Wholesale & corporate compatible toner cartridge supplier in Vadodara, GIDC & Gujarat. HP, Canon, Brother, Ricoh, Xerox & Kyocera from ₹450/unit with GST billing.",
  "/services/bulk-toner-supplier"
);
