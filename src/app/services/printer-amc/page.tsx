import Link from "next/link";
import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/business";
import React from "react";
import OfferingHero from "@/app/componets/OfferingHero";
import ServiceCTA from "@/app/componets/serviceCTA";

const amcSolutions = [
  {
    title: "Printer Rental Plans",
    summary: "Rent office laser printers without an upfront purchase.",
    points: [
      "Modern HP, Canon, and Brother models available",
      "Cartridge supply and servicing can be bundled",
      "Easy capacity upgrades as your team grows",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to enquire about Office Printer Rental Plans. Please share available laser printer/MFP models and monthly rental options.",
  },
  {
    title: "Annual Maintenance Contracts (AMC)",
    summary: "Schedule servicing and get priority help with breakdowns.",
    points: [
      "Planned preventive maintenance visits",
      "Comprehensive or non-comprehensive coverage options",
      "Standby unit support where included in agreement",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like a quotation for a Printer Annual Maintenance Contract (AMC). Please share comprehensive and non-comprehensive coverage details.",
  },
  {
    title: "Pay-Per-Print & Managed Print (MPS)",
    summary: "Pay per page for equipment, toner and maintenance.",
    points: [
      "Pay strictly for actual pages printed",
      "Fleet usage tracking and cost optimisation",
      "Ideal for high-volume offices and multi-floor teams",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I would like to discuss Pay-Per-Print / Managed Print Services (MPS) for our office printing volume. Please share per-page plan details.",
  },
  {
    title: "Doorstep On-Site Support",
    summary: "Get on-site help with jams, poor prints and network faults.",
    points: [
      "Prompt on-site visits across Vadodara & GIDC",
      "Clear service logs and honest spare-part guidance",
      "Reduced downtime for billing and admin desks",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, I need Doorstep On-Site Printer Support in Vadodara. Please let me know technician availability and inspection charges.",
  },
  {
    title: "Single-Partner Fleet Accountability",
    summary: "Manage toner, spare parts and servicing under one agreement.",
    points: [
      "Single point of contact for all printing issues",
      "Proactive component checks before breakdowns",
      "Consistent quality across multi-branch locations",
    ],
    whatsappMessage:
      "Hello Ashmiti Enterprise, we are looking for a single-partner printing & cartridge management plan for our office fleet. Please share how we can set up a consultation.",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Workload Consultation",
    description: "We review your current printers, monthly print volume, and office locations.",
  },
  {
    step: "02",
    title: "Tailored Proposal",
    description: "You receive a clear written plan covering rental, AMC scope, consumables, and response terms.",
  },
  {
    step: "03",
    title: "Setup & Onboarding",
    description: "Our technicians install, network-configure, and test-print every device on site.",
  },
  {
    step: "04",
    title: "Ongoing Care",
    description: "Scheduled preventive visits, cartridge supply, and prompt support keep your fleet online.",
  },
];

export default function ManagedPrintingAndRentalServices() {
  return (
    <div className="overflow-x-hidden">
      <OfferingHero
        breadcrumbLabel="Printer AMC in Vadodara"
        badge="Annual Maintenance Contracts · Starting from ₹2,500/yr"
        title="Printer AMC (Annual Maintenance Contracts) in Vadodara"
        subtitle="Scheduled preventive servicing & priority breakdown cover for office laser printers and MFPs"
        imageSrc="/printer/HP LaserJet Pro M1536dnf MFP.webp"
        imageAlt="Printer Annual Maintenance Contract (AMC) service in Vadodara by Ashmiti Enterprise"
        imageCaption="Preventive maintenance · Standby support · Transparent written SLAs"
      />

      {/* Service Solutions Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Service Models
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our Printer AMC &amp; Managed Support Plans
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Choose the annual maintenance tier that fits your fleet size. Need a{" "}
              <Link href="/services/printer-rental" className="text-emerald-800 underline hover:text-emerald-900">
                monthly printer rental
              </Link>{" "}
              or a single{" "}
              <Link href="/services/printer-repair" className="text-emerald-800 underline hover:text-emerald-900">
                on-site printer repair visit
              </Link>
              ? Explore our dedicated pages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amcSolutions.map((sol) => (
              <div
                key={sol.title}
                className="flex min-w-0 flex-col rounded-2xl border border-green-200 bg-white p-5 shadow-sm transition-all hover:border-green-500 hover:shadow-md sm:p-6"
              >
                <div className="h-1.5 w-12 rounded-full bg-green-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{sol.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{sol.summary}</p>
                <ul className="space-y-2 text-sm text-gray-700 mb-6 flex-1">
                  {sol.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-gray-100">
                  <a
                    href={whatsappHref(sol.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-medium text-white hover:bg-(--accent-hover) transition-colors"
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

      {/* Financial & Operational Benefits */}
      <section className="py-12 sm:py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Business Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Offices Choose Managed Print &amp; AMC
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Clear financial predictability paired with reliable day-to-day operational continuity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Financial Benefits</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Zero heavy upfront capital expenditure on rental plans</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Predictable monthly or annual budgeting with GST invoicing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Lower total cost of ownership through preventive upkeep</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Transparent quotation terms with no hidden callout fees</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Operational Benefits</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Written maintenance scope tailored to your equipment list</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Continuous uptime backed by prompt local service visits</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Standby equipment arrangement during extended workshop repairs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-green-600 shrink-0" />
                  <span>Single team handling printers, spares, and compatible cartridges</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Simple Onboarding
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Four straightforward steps to move your office onto dependable managed printing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="bg-gray-50 rounded-xl border border-gray-200 p-5"
              >
                <span className="inline-block text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-md mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="printer-amc" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-7">
        <h2 className="text-xl font-semibold">Printer AMC for multiple sites</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-700">Comparing annual maintenance costs for sites in Nandesari, Savli or Makarpura GIDC? List the printers at each site, monthly page counts and working hours. Ask which parts, travel charges and standby arrangements the quote covers.</p>
        <Link href="/contact#contact-details" className="mt-3 inline-block font-semibold underline">Request a site-by-site AMC quote</Link>
      </section>

      <ServiceDetails
        slug="printer-amc"
        description="Protect your office printing fleet with transparent Annual Maintenance Contracts (AMC) starting from ₹2,500/year per device (indicative, excl. GST). Choose comprehensive or non-comprehensive SLA coverage backed by our local Vadodara engineers across Jetalpur, Alkapuri, Makarpura GIDC, Savli GIDC, Nandesari GIDC, Halol, Ankleshwar, and Bharuch."
        highlights={[
          {
            label: "Predictable Monthly Costs",
            detail: "Eliminate surprise repair bills with structured rental, AMC, or per-page plans.",
          },
          {
            label: "Local Vadodara Engineers",
            detail: "On-site troubleshooting and preventive care by our in-house service technicians.",
          },
          {
            label: "Uptime-First Coverage",
            detail: "Scheduled servicing and standby options designed to keep critical desks printing.",
          },
        ]}
      />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Printer AMC in Vadodara | Annual Maintenance Contracts",
  "Printer AMC in Vadodara from ₹2,500/year. Ask about preventive maintenance and on-site support in Nandesari (391340) and Manjusar GIDC (391776).",
  "/services/printer-amc"
);
