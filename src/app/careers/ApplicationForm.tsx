"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/lib/business";
import { submitEnquiry } from "@/lib/submit-enquiry";

const endpoint = process.env.NEXT_PUBLIC_CAREERS_FORMSPREE_ENDPOINT?.trim() || business.formEndpoint;
const field = "mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 font-normal";

type Opening = {
  title: string;
  experience: string;
  type: string;
  vacancies: string;
  summary: string;
  responsibilities: string[];
  skills: string;
  externalUrl?: string;
  externalLabel?: string;
};

const openings: Opening[] = [
  {
    title: "Tally Accountant",
    experience: "0–1 Year",
    type: "Full-time · Vadodara",
    vacancies: "1 vacancy",
    externalUrl: "https://in.indeed.com/job/accounts-executive-finance-accounts-4adbb710b78e2aec",
    externalLabel: "Indeed",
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
    externalLabel: "Indeed",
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
    externalLabel: "Indeed",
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

function isResumeLink(value: string) {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  if (url.username || url.password) return false;
  if (url.origin === "https://docs.google.com") {
    return /^\/document\/(?:u\/\d+\/)?d\/[\w-]+(?:\/|$)/.test(url.pathname);
  }
  if (url.origin !== "https://drive.google.com") return false;
  return /^\/file\/(?:u\/\d+\/)?d\/[\w-]+(?:\/|$)/.test(url.pathname) ||
    (url.pathname === "/open" && /^[\w-]+$/.test(url.searchParams.get("id") ?? ""));
}

export default function ApplicationForm() {
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  function chooseRole(title: string) {
    if (status === "sent") {
      pending.current = false;
      setStatus("idle");
    }
    setRole(title);
    formRef.current?.scrollIntoView({ block: "start" });
    formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = String(data.get("resumeLink") ?? "").trim();
    if (!isResumeLink(resume)) {
      setError("Paste a Google Drive file or Google Docs document link. Folder links aren’t accepted.");
      form.querySelector<HTMLInputElement>("#resume")?.focus();
      return;
    }
    data.set("resumeLink", resume);
    if (data.get("_gotcha")) return;
    pending.current = true;
    setStatus("sending");
    try {
      await submitEnquiry(endpoint, data);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
      pending.current = false;
    }
  }

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[5fr_6fr] lg:gap-10">
      <section aria-labelledby="openings">
        <h2 id="openings" className="mb-4">Current openings (0–1 Year Experience)</h2>
        <div className="space-y-4">
          {openings.map((job) => {
            const hasLink = Boolean(job.externalUrl);
            return (
              <article
                key={job.title}
                className={`group relative rounded-2xl border border-gray-200 bg-white p-5 shadow-xs ${
                  hasLink
                    ? "cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600/50 hover:shadow-md focus-within:ring-2 focus-within:ring-emerald-600/40"
                    : ""
                }`}
              >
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
                  {job.externalUrl ? (
                    <a
                      href={job.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors group-hover:text-emerald-700 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      <span>{job.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-emerald-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    job.title
                  )}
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
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {job.externalUrl && (
                    <span
                      aria-hidden="true"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-(--accent) px-4 text-sm font-semibold text-white transition-colors group-hover:bg-(--accent-hover)"
                    >
                      <span>View on {job.externalLabel ?? "Job Board"}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={status === "sending"}
                    onClick={() => chooseRole(job.title)}
                    className="relative z-10 min-h-11 rounded-lg bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    Apply for this role<span className="sr-only"> – {job.title}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <form ref={formRef} id="application" action={endpoint} method="post" onSubmit={submit}
        className="min-w-0 scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:sticky lg:top-24">
        <h2 className="mb-2">NEW IDEAS: COME TO ASHMITI</h2>
        <p className="mb-3 text-sm leading-relaxed text-gray-700">
          Apply for a listed role or tell us how you’d like to contribute. We welcome general applications even when your role isn’t listed.
        </p>
        <div role="status">
          {status === "sent" && <p className="mt-4 rounded-lg bg-emerald-50 p-4 text-emerald-900">Thank you. Your application has been received. <button type="button" className="underline" onClick={() => chooseRole("")}>Start another application</button></p>}
        </div>
        {status !== "sent" && <>
          <p className="mb-6 text-sm text-gray-600">All fields are required unless marked optional.</p>
          <input type="hidden" name="_subject" value={`Careers – ${openings.find(job => job.title === role)?.title ?? "General application"}`} />
          <input type="hidden" name="source" value="Careers" />
          <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
          <fieldset disabled={status === "sending"} className="grid gap-5 text-sm font-medium sm:grid-cols-2">
            <label>Full name
              <input className={field} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} />
            </label>
            <label>Phone number
              <input className={field} type="tel" name="phone" autoComplete="tel" required pattern="[+]?[0-9][0-9 ]{6,18}" placeholder="+91 98765 43210" />
            </label>
            <label className="sm:col-span-2">Email address
              <input className={field} type="email" name="email" autoComplete="email" required maxLength={254} />
            </label>
            <label className="sm:col-span-2">Role or area of interest
              <input className={field} name="role" value={role} onChange={e => setRole(e.target.value)} list="career-roles" required pattern=".*\S.*" maxLength={120} placeholder="Choose a role or enter your own" />
              <datalist id="career-roles">
                {openings.map(job => <option key={job.title} value={job.title} />)}
                <option value="General application" />
              </datalist>
            </label>
            <label className="sm:col-span-2">About yourself (optional)
              <textarea className={field} rows={4} name="message" maxLength={2000} placeholder="Tell us about your skills, training or experience." />
            </label>
            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="resume">Résumé link (Google Drive or Google Docs)</label>
              <p id="resume-help" className="mt-1 font-normal text-gray-600">
                Open your résumé, select Share and copy the link. Give the hiring team viewer access to this file only.
              </p>
              <input type="url" id="resume" name="resumeLink" required maxLength={2048}
                placeholder="https://drive.google.com/file/d/…" className={field}
                aria-describedby="resume-help resume-error" aria-invalid={!!error}
                onChange={() => setError("")} />
              <p id="resume-error" role="alert" className="mt-1 text-blue-800">{error}</p>
            </div>
            <label className="flex items-start gap-3 font-normal leading-relaxed sm:col-span-2">
              <input type="checkbox" name="consent" value="Yes" required className="mt-1 size-4 shrink-0 accent-emerald-700" />
              I agree to share my details and résumé link with Ashmiti Enterprise through Formspree for recruitment purposes.
            </label>
            {status === "failed" && <p role="alert" className="text-blue-800 sm:col-span-2">
              We couldn’t confirm your submission. Your entries are still here. Try again or
              {" "}<a className="underline" href={business.phoneHref}>call us at {business.phone}</a> for help.
            </p>}
            <button disabled={!!error} className="rounded-lg bg-emerald-800 px-5 py-3.5 font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 sm:col-span-2">
              {status === "sending" ? "Submitting…" : "Submit application"}
            </button>
          </fieldset>
        </>}
      </form>
    </div>
  );
}
