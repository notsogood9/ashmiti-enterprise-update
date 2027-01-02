import React from "react";
import Link from "next/link";
import { business } from "@/lib/business";

type OfferingCard = {
  badge: string;
  title: string;
  summary: string;
  options: string[];
  benefits: string[];
  availability: string;
  related?: [string, string][];
  href: string;
  ctaLabel: string;
  quoteLabel: string;
};

const offerings: OfferingCard[] = [
  {
    badge: "In-House Facility",
    title: "Compatible Cartridge",
    summary:
      "Fully rebuilt laser toner cartridges for HP, Canon, Brother, and Samsung office printers — print-tested before dispatch.",
    options: [
      "HP 12A, 88A, 78A, Canon 337 & Brother TN series",
      "Empty-shell exchange or outright purchase",
      "Scheduled monthly bulk supply for offices",
    ],
    benefits: [
      "Fresh OPC drum, wiper blade, PCR, and toner in every rebuild",
      "Up to 2.5x usable shell life with crisp, leak-free print yield",
      "Substantial per-page savings while cutting office e-waste",
    ],
    availability:
      "Ready stock across Vadodara (Baroda) & GIDC belts; scheduled pickup and exchange available.",
    related: [["bulk-toner-supplier", "Bulk toner supply"]],
    href: "/services/remanufactured-cartridge",
    ctaLabel: "Explore Cartridges",
    quoteLabel: "Cartridge Quote",
  },
  {
    badge: "Workshop Verified",
    title: "Refurbished Products",
    summary:
      "Commercial-grade laptops, desktop PCs, and laser printers restored, stress-tested, and configured for immediate office use.",
    options: [
      "Business laptops (HP, Dell, Lenovo) from ₹15,000",
      "Commercial desktop towers & all-in-ones from ₹12,000",
      "Serviced laser printers & MFPs from ₹8,000",
    ],
    benefits: [
      "4-step hardware inspection, servicing, and load testing",
      "RAM, SSD, and OS configuration tailored to your workload",
      "Written warranty and condition terms confirmed before purchase",
    ],
    availability:
      "Stock varies by model and batch — confirm current availability and specifications in your quotation.",
    href: "/services/refurbished-products",
    ctaLabel: "Explore Refurbished",
    quoteLabel: "Refurbished Quote",
  },
  {
    badge: "Uptime & Support",
    title: "Printer & AMC Services",
    summary:
      "Flexible printer rental plans and Annual Maintenance Contracts (AMC) backed by our local Vadodara field engineers.",
    options: [
      "Monthly printer & photocopier rental plans",
      "Comprehensive & non-comprehensive AMC contracts",
      "Pay-per-print & Managed Print Services (MPS)",
    ],
    benefits: [
      "Scheduled preventive maintenance to prevent billing downtime",
      "Prompt on-site troubleshooting across Vadodara & GIDC",
      "Standby printer support where included in your agreement",
    ],
    availability:
      "On-site support Mon–Sat (10 AM–6 PM IST) in Vadodara, plus multi-city enterprise contracts across 7 states.",
    related: [["printer-rental", "Printer rental"], ["printer-repair", "Printer repair"]],
    href: "/services/printer-amc",
    ctaLabel: "Explore AMC plans",
    quoteLabel: "AMC Quote",
  },
  {
    badge: "B2B Sourcing",
    title: "Computer Repair, Printer & IT Supply",
    summary:
      "Request desktop or laptop repair, or source office computers, printers, multifunction copiers and accessories.",
    options: [
      "Commercial laser printers, MFPs, and photocopiers",
      "Outright purchase or flexible monthly/yearly rental",
      "Workstation desktops, laptops, and networking accessories",
    ],
    benefits: [
      "Model guidance matched to your monthly page volume",
      "On-site installation, driver setup, and network configuration",
      "Single local partner for hardware, cartridges, and future AMC",
    ],
    availability:
      "Standard models ready in Vadodara; bulk and specialized enterprise configurations delivered on order.",
    related: [["laptop-rental", "Laptop & desktop rental"]],
    href: "/services/printer-it-equipment",
    ctaLabel: "Computer Repair & Supply",
    quoteLabel: "Equipment Quote",
  },
];

export default function ServicesOverview() {
  return (
    <section id="our-offerings" className="py-12 sm:py-16 bg-gray-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
            Four Core Offerings
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Solutions
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Compare options, key benefits, and local availability across cartridges, refurbished hardware, managed print AMC, and office IT equipment.
          </p>
        </div>

        <div id="products" className="grid scroll-mt-24 grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {offerings.map((item) => (
            <article
              key={item.title}
              className="group relative cursor-pointer bg-white border border-gray-200 rounded-2xl shadow-sm p-5 sm:p-7 flex flex-col gap-5 hover:border-green-400 hover:shadow-md transition-all"
            >
              {/* Header */}
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-green-800 bg-green-50 px-2.5 py-0.5 rounded-full mb-2">
                  {item.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="after:absolute after:inset-0 after:z-10 after:rounded-2xl group-hover:text-green-800 transition-colors focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-green-600"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {/* Options */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                  Available Options
                </p>
                <ul className="space-y-1.5 text-sm text-gray-700">
                  {item.options.map((opt) => (
                    <li key={opt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-600 shrink-0" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                  Key Benefits
                </p>
                <ul className="space-y-1.5 text-sm text-gray-700">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <svg
                        className="mt-0.5 h-4 w-4 text-green-600 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Availability */}
              <div className="rounded-xl bg-green-50/70 border border-green-100 px-3.5 py-2.5 text-xs sm:text-sm text-gray-700">
                <strong className="text-green-900">Availability: </strong>
                {item.availability}
              </div>

              {item.related && (
                <div className="relative z-20 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  {item.related.map(([slug, label]) => (
                    <Link key={slug} prefetch={false} href={`/services/${slug}`} className="underline underline-offset-4 hover:text-green-800">
                      {label}
                    </Link>
                  ))}
                </div>
              )}
              {/* CTA Buttons */}
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                <Link
                  href={item.href}
                  prefetch={false}
                  className="relative z-20 flex-1 min-w-[140px] inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
                >
                  {item.ctaLabel}
                </Link>
                <Link
                  href="/contact"
                  className="relative z-20 inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-800 text-sm font-semibold hover:border-green-600 hover:text-green-700 transition-colors"
                >
                  {item.quoteLabel}
                </Link>
                <a
                  href={business.ctaPhoneHref}
                  className="relative z-20 inline-flex items-center justify-center px-3.5 py-2.5 rounded-lg bg-gray-100 text-gray-800 text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                  Call
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
