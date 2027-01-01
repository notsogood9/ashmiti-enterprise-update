import { ArrowUpRight } from "lucide-react";

type Opening = {
  title: string;
  experience: string;
  type: string;
  vacancies: string;
  summary: string;
  responsibilities: string[];
  skills: string;
  externalUrl: string;

};

const openings: Opening[] = [
  {
    title: "Tally Accountant",
    experience: "0–1 Year",
    type: "Full-time · Vadodara",
    vacancies: "1 vacancy",
    externalUrl: "https://in.indeed.com/job/accounts-executive-finance-accounts-4adbb710b78e2aec",
    summary:
      "Handle daily accounting entries, GST billing, and invoice tracking for B2B printing and IT equipment contracts.",
    responsibilities: [
      "Record daily purchases, sales, receipts, and payment vouchers accurately in TallyPrime.",
      "Reconcile bank statements, track client receivables/payables, and follow up on pending invoices.",
      "Prepare monthly GST invoicing data and basic Excel summaries for review.",
    ],
    skills: "B.Com / accounting graduate or fresher with TallyPrime, basic GST invoicing, and MS Excel familiarity.",
  },
  {
    title: "Computer Repair Technician",
    experience: "0–1 Year",
    type: "Full-time · Vadodara",
    vacancies: "1 vacancy",
    externalUrl: "https://in.indeed.com/viewjob?jk=713294b10e79c1be&from=shareddesktop_copy",
    summary:
      "Repair, upgrade, and prepare desktop PCs and business laptops for rental, AMC, and refurbished deployments.",
    responsibilities: [
      "Diagnose hardware and software faults on desktops and laptops, including RAM, SSD, and power issues.",
      "Install and configure Windows OS, drivers, printer software, and basic office LAN/Wi-Fi settings.",
      "Run pre-delivery quality checks and document completed repairs while safeguarding client data.",
    ],
    skills: "Basic PC/laptop hardware diagnostics, Windows installation/troubleshooting, and careful handling of equipment.",
  },
  {
    title: "Field Toner Cartridge Technician",
    experience: "0–1 Year",
    type: "Full-time · Vadodara (Field & Workshop)",
    vacancies: "1 vacancy",
    externalUrl: "https://in.indeed.com/viewjob?jk=93d31fd3dba1a70d&from=shareddesktop_copy",
    summary:
      "Handle laser toner cartridge rebuilding, refilling, print-testing, and on-site cartridge exchange and checks across Vadodara (training provided).",
    responsibilities: [
      "Inspect empty laser cartridges and replace worn OPC drums, wiper blades, PCRs, and seals.",
      "Refill calibrated toner, run multi-page print-quality checks, and pack tested cartridges cleanly.",
      "Visit corporate offices across Vadodara & GIDC for cartridge exchanges, basic printer checks, and empty-shell pickups.",
    ],
    skills: "Attention to detail, willingness to learn hands-on cartridge assembly, neat service habits, and two-wheeler licence preferred.",
  },
];

export default function JobOpenings() {
  return (
    <section aria-labelledby="openings">
      <h2 id="openings" className="mb-4">Current openings (0–1 Year Experience)</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {openings.map(job => (
          <article key={job.title}
            className="group relative flex cursor-pointer flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600/50 hover:shadow-md focus-within:ring-2 focus-within:ring-emerald-600/40">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 border border-emerald-200">
              Exp: {job.experience}
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-700">
              {job.vacancies}
            </span>
            <span className="text-gray-500 font-medium">{job.type}</span>
          </div>
          <h3 className="my-2 text-lg font-bold text-gray-900">
            <a
                href={job.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors group-hover:text-emerald-700 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                <span>{job.title}</span><span className="sr-only"> — Apply on Indeed</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-emerald-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
          </h3>
          <p className="text-sm leading-relaxed text-gray-700">{job.summary}</p>
          <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700">
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            <strong>Useful skills</strong> · {job.skills}
          </p>
            <div className="mt-auto pt-3">
              <span aria-hidden="true" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-(--accent) px-4 text-sm font-semibold text-white transition-colors group-hover:bg-(--accent-hover)">
                Apply on Indeed
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
