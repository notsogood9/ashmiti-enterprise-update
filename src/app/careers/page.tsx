import Link from "next/link";
import { business } from "@/lib/business";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import ApplicationForm from "./ApplicationForm";

export const metadata = pageMetadata(
  "Careers in Vadodara (0–1 Yr Exp)",
  "Apply for 3 open roles in Vadodara at Ashmiti Enterprise: Tally Accountant, Computer Repair Technician, and Field Toner Cartridge Technician.",
  "/careers"
);

const jobPostings = [
  {
    title: "Tally Accountant (0–1 Year Experience)",
    vacancies: 1,
    externalUrl: "https://in.indeed.com/job/accounts-executive-finance-accounts-4adbb710b78e2aec",
    description:
      "Handle daily accounting entries in TallyPrime, bank reconciliation, GST billing, and invoice tracking for B2B printing and IT contracts in Vadodara.",
  },
  {
    title: "Computer Repair Technician (0–1 Year Experience)",
    vacancies: 1,
    externalUrl: "https://in.indeed.com/viewjob?jk=713294b10e79c1be&from=shareddesktop_copy",
    description:
      "Diagnose and repair desktop PCs and business laptops, perform RAM/SSD upgrades, install Windows OS and drivers, and run pre-delivery quality checks.",
  },
  {
    title: "Field Toner Cartridge Technician (0–1 Year Experience)",
    vacancies: 1,
    externalUrl: "https://in.indeed.com/viewjob?jk=93d31fd3dba1a70d&from=shareddesktop_copy",
    description:
      "Handle laser toner cartridge inspection, remanufacturing (OPC drum, wiper blade, PCR), refilling, multi-print testing, and client-site cartridge exchange across Vadodara. Training provided.",
  },
];

const totalPositions = jobPostings.length;
const totalVacancies = jobPostings.reduce((sum, job) => sum + job.vacancies, 0);

const careersSchemaGraph = [
  ...jobPostings.map((job) => ({
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: "2026-12-23",
    validThrough: "2027-06-30T23:59:59+05:30",
    employmentType: "FULL_TIME",
    experienceRequirements: "0 to 1 year experience; freshers welcome",
    ...(job.externalUrl ? { url: job.externalUrl } : {}),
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
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Careers", item: absoluteUrl("/careers") },
    ],
  },
];

const careersJsonLd = {
  "@context": "https://schema.org",
  "@graph": careersSchemaGraph,
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#f8f9f8] px-5 sm:px-6 lg:px-8 pb-12 pt-24 sm:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(careersJsonLd) }}
      />
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium" aria-current="page">Careers</span>
        </nav>
        <header className="mb-8 max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <p className="text-xs sm:text-sm font-medium text-emerald-700">Careers · Vadodara</p>
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-medium text-emerald-800">
              {totalPositions} Open Positions · {totalVacancies} Total Vacancies
            </span>
          </div>
          <h1 className="font-heading font-normal text-gray-950 mb-4">Work with Ashmiti Enterprise</h1>
          <p className="leading-relaxed text-gray-600">
            Explore our {totalPositions} entry-level (0–1 year experience) openings below or{" "}
            <a href="#application" className="font-medium text-emerald-800 underline">
              send a general application
            </a>
            . Freshers with strong willingness to learn are welcome.
          </p>
        </header>
        <ApplicationForm />
        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap items-center gap-4 text-sm">
          <span className="font-medium text-gray-700">Learn more about Ashmiti Enterprise:</span>
          <Link href="/aboutus" className="font-medium text-emerald-800 underline hover:text-emerald-900">About Us</Link>
          <Link href="/services" className="font-medium text-emerald-800 underline hover:text-emerald-900">Printing &amp; IT Solutions</Link>
          <Link href="/contact" className="font-medium text-emerald-800 underline hover:text-emerald-900">Contact Vadodara Office</Link>
        </div>
      </div>
    </div>
  );
}
