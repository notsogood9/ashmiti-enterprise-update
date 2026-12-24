import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/business";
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
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to enquire about Refurbished Business Laptops (Starting from ₹15,000). Please share current available models, specifications, warranty terms, and pricing.",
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
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to enquire about Refurbished Desktop Computers & PCs (Starting from ₹12,000). Please share available configurations, quantity pricing, and warranty details.",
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
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to enquire about Refurbished Laser Printers & MFPs (Starting from ₹8,000). Please share ready-stock models, cartridge compatibility, and quotation details.",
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
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <p className="text-sm font-bold text-green-700">{cat.priceNote}</p>
                  <a
                    href={whatsappHref(cat.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#16803c] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#136c33] transition-colors"
                  >
                    <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 012.89 7c0 5.45-4.44 9.89-9.88 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                    </svg>
                    <span>Enquire on WhatsApp</span>
                  </a>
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
