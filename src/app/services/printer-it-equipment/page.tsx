import CartridgeFinder from "@/app/componets/CartridgeFinder";
import ComputerLaptopServices from "@/app/componets/computerLaptopServices";
import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import PrinterServices from "@/app/componets/printerServices";
import ServiceCTA from "@/app/componets/serviceCTA";

export default function PrintersITEquipmentAccessories() {
  return (
    <div className="overflow-x-hidden">
      <div className="catalogue-shell pt-20 sm:pt-24">
        <CartridgeFinder defaultMode="cartridge" />
        <div className="mt-6">
          <h1>Printer Rental & Sales in Vadodara</h1>
          <p className="mt-2 text-sm leading-6 text-gray-600 sm:text-base">
            Find printers by toner code.<br />
            Compare rental and purchase options.
          </p>
        </div>
      </div>
      <PrinterServices />
      <ComputerLaptopServices />

      {/* Cross-link to Rental Spokes */}
      <section className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-green-50/70 border border-green-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Prefer monthly leasing instead of outright hardware purchase?
              </h2>
              <p className="text-sm text-gray-700 mt-1">
                Compare zero-CapEx monthly plans for commercial printers and corporate laptops across Vadodara &amp; Gujarat.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/services/printer-rental"
                className="inline-flex items-center px-4 py-2.5 rounded-lg bg-(--accent) text-white text-sm font-semibold hover:bg-(--accent-hover) transition-colors"
              >
                Printer Rental
              </Link>
              <Link
                href="/services/laptop-rental"
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-emerald-700 bg-white text-emerald-800 text-sm font-semibold hover:bg-emerald-50 transition-colors"
              >
                Laptop Rental
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8" aria-label="Computer services">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["computer-repair", "Computer repair", "Does your desktop fail to start, run slowly or lose its printer connection? Share the model and any error message. For an office visit in Akota or Karelibaug, include the PIN code and number of affected PCs."],
            ["laptop-repair", "Laptop repair", "Tell us whether your laptop works on battery, with the charger, or neither. For Gotri or Subhanpura enquiries, confirm model support and collection options before travelling to Jetalpur."],
            ["computer-sales", "Computer sales", "Buying office PCs in Manjalpur or Waghodia? Send your software requirements, number of users and delivery address. Ask for separate prices for desktops, monitors and installation."],
          ].map(([id, heading, text]) => (
            <article key={id} id={id} className="scroll-mt-24 rounded-xl border border-gray-200 p-5">
              <h2 className="text-lg font-semibold">{heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{text}</p>
              <Link href="/contact#contact-details" className="mt-3 inline-block text-sm font-semibold underline">
                Ask about {heading.toLowerCase()}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <ServiceDetails
        slug="printer-it-equipment"
        description="Complete range of laser printers, photocopiers, multifunction devices (MFPs), desktops, laptops on rent, and genuine IT accessories from HP, Canon, Brother, Dell, and Lenovo across Vadodara (Baroda). Available for outright purchase or flexible monthly computer and printer rental plans."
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
      <ServiceCTA />
    </div>
  );
}

export const metadata = pageMetadata(
  "Computer Sales & Repair in Vadodara",
  "Ask about desktop and laptop repair, computer sales and printer supply in Vadodara. Contact our Jetalpur team for a repair estimate or office equipment quote.",
  "/services/printer-it-equipment"
);
