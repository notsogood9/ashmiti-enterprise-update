import Link from "next/link";
import { Store, Factory, GraduationCap, Hotel, Hospital, Landmark } from "lucide-react";

const sectors = [
  [Store, "Retail & supermarkets", "Match invoice volume and paper size to a billing printer.", "printer-it-equipment", "Compare printers"],
  [Factory, "Oil & gas operations", "Plan preventive maintenance around dispatch shifts and site access.", "printer-amc", "Check AMC coverage"],
  [GraduationCap, "Schools & colleges", "Compare monthly page limits for exam papers and two-sided handouts.", "printer-rental", "Compare rentals"],
  [Hotel, "Hotels & hospitality", "Keep reception running when a printer jams or drops off the network.", "printer-repair", "Request a repair"],
  [Hospital, "Hospitals & healthcare", "Match cartridges to printers across admissions, billing and lab desks.", "bulk-toner-supplier", "Plan toner supply"],
  [Landmark, "Banks & finance", "Compare refills and cartridge exchange for statements and forms.", "remanufactured-cartridge", "Check cartridge options"],
] as const;

export default function Industries() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <h2 className="font-heading mb-6 text-gray-950">Industries we serve</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map(([Icon, name, need, slug, label]) => (
            <article key={slug} className="flex flex-col rounded-2xl border border-gray-200 bg-[#f8f9f8] p-5">
              <h3 className="flex items-center gap-3 font-semibold">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-emerald-700" />{name}
              </h3>
              <p className="my-3 grow text-sm leading-relaxed text-gray-600">{need}</p>
              <Link href={`/services/${slug}`} prefetch={false} className="text-sm font-semibold text-emerald-800 underline underline-offset-4">{label}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
