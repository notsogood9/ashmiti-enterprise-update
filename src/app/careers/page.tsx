import { business } from "@/lib/business";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import ApplicationForm from "./ApplicationForm";

export const metadata = pageMetadata(
  "Careers in Vadodara (0–1 Yr Exp)",
  "Apply for 0–1 year jobs in Vadodara at Ashmiti Enterprise: Tally accountant, printer & computer technician, cartridge refilling, B2B sales & dispatch.",
  "/careers"
);

const jobPostings = [
  {
    title: "Tally Accountant (0–1 Year Experience)",
    description:
      "Handle daily accounting entries in TallyPrime, bank reconciliation, GST billing, and invoice tracking for B2B printing and IT contracts in Vadodara.",
  },
  {
    title: "Field Technician – Printer Repair (0–1 Year Experience)",
    description:
      "Visit client offices across Vadodara to diagnose paper jams, print-quality defects, connectivity faults, and perform preventive AMC servicing.",
  },
  {
    title: "Computer Repair Technician (0–1 Year Experience)",
    description:
      "Diagnose and repair desktop PCs and business laptops, perform RAM/SSD upgrades, install Windows OS and drivers, and run pre-delivery quality checks.",
  },
  {
    title: "Cartridge Remanufacturing Technician (0–1 Year Experience)",
    description:
      "In-house laser toner cartridge inspection, component replacement (OPC drum, blade, PCR), refilling, and multi-print quality testing in Vadodara. Training provided.",
  },
  {
    title: "B2B Sales & Client Relations Executive (0–1 Year Experience)",
    description:
      "Connect with offices and GIDC units in Vadodara for printer rentals, AMC, and remanufactured cartridges, prepare quotations, and follow up on enquiries.",
  },
  {
    title: "Service Coordinator & Front Desk Executive (0–1 Year Experience)",
    description:
      "Handle client calls and WhatsApp enquiries, log printer and cartridge service tickets, and coordinate daily technician visit schedules at Lalita Tower, Vadodara.",
  },
  {
    title: "Inventory & Dispatch Executive (0–1 Year Experience)",
    description:
      "Manage warehouse stock of laser printers, toner cartridges, and spare parts, pack outgoing deliveries, and track empty cartridge collections in Vadodara.",
  },
];

const careersSchema = {
  "@context": "https://schema.org",
  "@graph": jobPostings.map((job) => ({
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: "2026-12-23",
    validThrough: "2027-06-30T23:59:59+05:30",
    employmentType: "FULL_TIME",
    experienceRequirements: "0 to 1 year experience; freshers welcome",
    hiringOrganization: {
      "@type": "Organization",
      "@id": absoluteUrl("/#business"),
      name: business.name,
      sameAs: absoluteUrl("/"),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: business.streetAddress,
        addressLocality: business.locality,
        addressRegion: business.region,
        postalCode: business.postalCode,
        addressCountry: "IN",
      },
    },
  })),
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#f8f9f8] px-5 sm:px-6 lg:px-8 pb-12 pt-24 sm:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(careersSchema) }}
      />
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs sm:text-sm font-medium text-emerald-700">Careers · Vadodara</p>
          <h1 className="font-heading font-normal text-gray-950 mb-4">Work with Ashmiti Enterprise</h1>
          <p className="leading-relaxed text-gray-600">
            Explore our entry-level (0–1 year experience) openings below or <a href="#application" className="font-medium text-emerald-800 underline">send a general application</a>. Freshers with strong willingness to learn are welcome.
          </p>
        </header>
        <ApplicationForm />
      </div>
    </div>
  );
}
