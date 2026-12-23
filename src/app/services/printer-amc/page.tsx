import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import OfferingHero from "@/app/componets/OfferingHero";
import ServiceCTA from "@/app/componets/serviceCTA";

const amcSolutions = [
  {
    title: "Printer Rental Plans",
    summary: "Deploy commercial laser printers and MFPs with zero upfront capital cost and flexible monthly tenures.",
    points: [
      "Modern HP, Canon, and Brother models available",
      "Cartridge supply and servicing can be bundled",
      "Easy capacity upgrades as your team grows",
    ],
  },
  {
    title: "Annual Maintenance Contracts (AMC)",
    summary: "Scheduled preventive servicing and priority breakdown support to keep existing office printers running smoothly.",
    points: [
      "Planned preventive maintenance visits",
      "Comprehensive or non-comprehensive coverage options",
      "Standby unit support where included in agreement",
    ],
  },
  {
    title: "Pay-Per-Print & Managed Print (MPS)",
    summary: "Transparent per-page billing that brings equipment, consumables, and maintenance into one predictable invoice.",
    points: [
      "Pay strictly for actual pages printed",
      "Fleet usage tracking and cost optimisation",
      "Ideal for high-volume offices and multi-floor teams",
    ],
  },
  {
    title: "Doorstep On-Site Support",
    summary: "Trained Vadodara field technicians who diagnose jams, print defects, and network issues directly at your office.",
    points: [
      "Prompt on-site visits across Vadodara & GIDC",
      "Clear service logs and honest spare-part guidance",
      "Reduced downtime for billing and admin desks",
    ],
  },
  {
    title: "Single-Partner Fleet Accountability",
    summary: "One local partner managing hardware health, toner replenishment, and spare parts without vendor finger-pointing.",
    points: [
      "Single point of contact for all printing issues",
      "Proactive component checks before breakdowns",
      "Consistent quality across multi-branch locations",
    ],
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
        breadcrumbLabel="Printer & AMC Services"
        badge="Rentals & Maintenance"
        title="Printer & AMC Services"
        subtitle="We manage your printing, so you can focus on your business"
        description="Flexible printer rental and Annual Maintenance Contract (AMC) arrangements for office teams, with clear written coverage and prompt local service for continuous uptime. Discuss your print volume, service location, and required coverage with us."
        imageSrc="/printer/HP LaserJet Pro M1536dnf MFP.jpg"
        imageAlt="Managed Printer Rental and AMC Services"
        imageCaption="Preventive maintenance · Standby support · Transparent SLAs"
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

      {/* Service Solutions Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              Service Models
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our Managed Printing &amp; AMC Solutions
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Choose the engagement model that fits your team size, print volume, and maintenance preference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amcSolutions.map((sol) => (
              <div
                key={sol.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-green-400 hover:shadow-md transition-all"
              >
                <div className="h-1.5 w-12 rounded-full bg-green-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{sol.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{sol.summary}</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  {sol.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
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

      <ServiceDetails slug="printer-amc" />
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Printer Rental & AMC in Vadodara",
  "Discuss printer rentals, annual maintenance contracts and office equipment support in Vadodara. Confirm coverage, consumables and response terms in your quotation.",
  "/services/printer-amc"
);
