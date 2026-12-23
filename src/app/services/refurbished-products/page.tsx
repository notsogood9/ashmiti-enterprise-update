import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import OfferingHero from "@/app/componets/OfferingHero";
import ServiceCTA from "@/app/componets/serviceCTA";

const refurbishedCategories = [
  {
    title: "Business Laptops",
    priceNote: "Starting from ₹15,000",
    summary: "Enterprise-series HP, Dell, and Lenovo laptops restored for daily office workloads, accounting, and remote teams.",
    points: [
      "Tested battery health, keyboard, display, and ports",
      "Clean OS installation with SSD and RAM upgrade options",
      "Ideal for growing teams seeking dependable value",
    ],
  },
  {
    title: "Desktop Computers & PCs",
    priceNote: "Starting from ₹12,000",
    summary: "Commercial desktop towers and all-in-one systems built for billing desks, back-office operations, and workstations.",
    points: [
      "HP, Dell, and Lenovo commercial-grade chassis",
      "Configurable memory and fast SSD storage options",
      "Stress-tested and ready for immediate desk deployment",
    ],
  },
  {
    title: "Laser Printers & MFPs",
    priceNote: "Starting from ₹8,000",
    summary: "Workhorse laser printers and multifunction devices serviced, calibrated, and print-verified in our Vadodara workshop.",
    points: [
      "Popular HP, Canon, Brother, and Samsung models",
      "Fuser, rollers, and paper path thoroughly serviced",
      "Supplied with verified test prints before dispatch",
    ],
  },
];

const refurbishmentSteps = [
  {
    step: "01",
    title: "Hardware Inspection",
    description: "Complete diagnostic screening of motherboards, drives, fusers, rollers, and structural condition.",
  },
  {
    step: "02",
    title: "Component Restoration",
    description: "Replacement of worn parts, internal dust removal, thermal servicing, and thorough sanitisation.",
  },
  {
    step: "03",
    title: "Performance Testing",
    description: "Multi-cycle load and print-quality testing to verify consistent reliability under office use.",
  },
  {
    step: "04",
    title: "Final QC & Packaging",
    description: "Written configuration check, warranty documentation where applicable, and safe dispatch.",
  },
];

const includedItems = [
  "Fully tested and verified hardware ready for deployment",
  "Written warranty terms confirmed in your quotation where applicable",
  "Original or verified compatible power cables and accessories",
  "Professionally cleaned, sanitised, and securely packed",
  "Ongoing local service and spare-part support from Vadodara",
];

export default function RefurbishedProducts() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Refurbished Products"
        badge="Restored & Verified Hardware"
        title="Refurbished Products"
        subtitle="Professionally restored, fully tested, ready to deploy"
        description="High-quality refurbished IT equipment that delivers dependable office performance at a fraction of new hardware costs. Every laptop, desktop, and laser printer undergoes structured restoration and testing before handover."
        imageSrc="/printer/HP LaserJet 1007 Printer.jpg"
        imageAlt="Refurbished Laser Printer and IT Equipment"
        imageCaption="Multi-point workshop inspected · Business-grade models"
        highlights={[
          {
            label: "Smart Capital Savings",
            detail: "Equip teams with reliable enterprise hardware while keeping IT budgets lean.",
          },
          {
            label: "Workshop Verified",
            detail: "Every device is cleaned, component-checked, and load-tested before dispatch.",
          },
          {
            label: "Circular Sustainability",
            detail: "Extend the productive life of commercial electronics and reduce office e-waste.",
          },
        ]}
      />

      {/* Refurbished Product Range */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Product Range
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our Refurbished Equipment Categories
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Indicative starting prices shown below; final configuration, condition, and written warranty terms are confirmed in your quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {refurbishedCategories.map((cat) => (
              <div
                key={cat.title}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-green-400 hover:shadow-md transition-all"
              >
                <div className="h-1.5 w-12 rounded-full bg-green-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{cat.summary}</p>
                <ul className="space-y-2 text-sm text-gray-700 mb-6 flex-1">
                  {cat.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm font-bold text-green-700">{cat.priceNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Refurbishment Process */}
      <section className="py-12 sm:py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Quality Assurance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our 4-Step Refurbishment Process
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Every machine passes through structured inspection and testing in our Vadodara facility before reaching your desk.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {refurbishmentSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs"
              >
                <span className="inline-block text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-md mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose + What's Included */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1">
                Built for Value
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Why Choose Ashmiti Refurbished Hardware?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Commercial-grade laptops, desktops, and laser printers are engineered for far longer lifespans than consumer retail units. By restoring genuine business hardware in-house, we help offices compare total running costs against new purchases without compromising day-to-day dependability.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Before you commit, we share exact model specifications, physical condition notes, and written warranty coverage so there are no surprises at delivery.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-green-200 bg-green-50/50 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What&apos;s Included</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ServiceDetails slug="refurbished-products" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Refurbished Printers & PCs in Vadodara",
  "Enquire about refurbished printers, laptops and desktops in Vadodara. Confirm model availability, condition, configuration and written warranty terms before purchase.",
  "/services/refurbished-products"
);
