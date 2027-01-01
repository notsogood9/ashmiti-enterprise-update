import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceModel, { ModelDetails } from "./ServiceModel";

const services = [
  {
    key: "recycling",
    href: "/services/remanufactured-cartridge",
    category: "01 · Cartridges",
    title: "Toner Cartridge Recycling & Exchange",
    description: "Exchange used toner cartridges for remanufactured replacements to reduce waste.",
  },
  {
    key: "rentals_sales",
    href: "/services/printer-it-equipment",
    category: "02 · Equipment",
    title: "Computer Repair & Equipment Supply",
    description: "Ask about PC repairs, equipment rentals or buying computers, printers and copiers.",
  },
  {
    key: "amc_support",
    href: "/services/printer-amc",
    category: "03 · Maintenance",
    title: "Annual Maintenance Contracts (AMC)",
    description: "Plan routine servicing and get help with printer faults and computer repairs.",
  },
] as const;

export default function ServicesOverview() {
  return (
    <section className="w-full bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header — left-aligned with body copy */}
        <div className="max-w-2xl mb-10 sm:mb-12 text-left">
          <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
            Services Overview
          </p>
          <h2 className="font-heading font-normal text-gray-950 mb-3">
            Office printing and IT services in Vadodara
          </h2>
          <p className="text-gray-600">
            Ashmiti Enterprise helps businesses across Gujarat choose office equipment, maintain it, and reuse toner cartridges.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.key}
              className="group relative flex flex-col items-start text-left rounded-2xl border border-gray-200 bg-[#f8f9f8] p-6 transition-all duration-300 hover:border-emerald-600/50 hover:bg-white hover:shadow-md"
            >
              <span className="text-xs font-medium text-emerald-700 mb-3">
                {service.category}
              </span>

              {/* Direct child of article so pointerenter/leave hover triggers exploded SVG model */}
              <ServiceModel kind={service.key} />

              <div className="w-full flex-1 text-left">
                <h3 className="text-gray-950 mb-2">
                  <Link
                    href={service.href}
                    className="after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-emerald-700"
                  >
                    {service.title}
                  </Link>
                </h3>
                <ModelDetails kind={service.key} description={service.description} />
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium text-emerald-700 group-hover:text-emerald-800 transition-colors">
                <span>Learn more</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
