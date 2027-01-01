import React from "react";
import { whatsappHref } from "@/lib/business";

type CompatibilityRow = {
  code: string;
  models: string;
  yieldOrSpec: string;
  indicativePrice: string;
};

type BrandGroup = {
  brand: string;
  summary: string;
  rows: CompatibilityRow[];
};

const CARTRIDGE_BRANDS: BrandGroup[] = [
  {
    brand: "HP (LaserJet & MFP)",
    summary: "Most popular Vadodara office & GIDC monochrome and high-yield cartridges",
    rows: [
      {
        code: "HP 12A (Q2612A)",
        models: "LaserJet 1010, 1018, 1020 Plus, M1005 MFP, 3050",
        yieldOrSpec: "~2,000 pages (5% coverage)",
        indicativePrice: "Refill from ₹400 · Compatible from ₹600",
      },
      {
        code: "HP 88A (CC388A)",
        models: "LaserJet P1007, P1008, P1106, P1108, M1136, M1213nf, M126nw, M128fn",
        yieldOrSpec: "1,200–1,500 pages",
        indicativePrice: "Refill from ₹400 · Compatible from ₹600",
      },
      {
        code: "HP 78A (CE278A) / 83A (CF283A)",
        models: "LaserJet Pro P1566, P1606dn, M1536dnf, M125a, M127fn, M202dw, M226dn",
        yieldOrSpec: "1,200–1,500 pages (compact tank)",
        indicativePrice: "Refill from ₹400 · Compatible from ₹650",
      },
      {
        code: "HP 05A (CE505A) / 80A (CF280A)",
        models: "LaserJet P2035, P2055dn, Pro 400 M401dn, M425dn MFP",
        yieldOrSpec: "~2,300–2,700 pages",
        indicativePrice: "Refill from ₹450 · Compatible from ₹750",
      },
      {
        code: "HP 77A / 30A / 58A / 87A",
        models: "LaserJet Pro M404dn, M429fdw, M203dn, M227fdw, Enterprise M506/M527",
        yieldOrSpec: "1,200–1,500 (30A) up to 9,000 pages (chip-ready)",
        indicativePrice: "Starting from ₹750 (model-dependent)",
      },
    ],
  },
  {
    brand: "Canon (LBP & imageCLASS)",
    summary: "Widely used in Vadodara accounting firms, schools, and billing counters",
    rows: [
      {
        code: "Canon 303 / 925",
        models: "imageCLASS LBP2900, LBP2900B, LBP6018B, LBP6030w, MF3010",
        yieldOrSpec: "1,200–1,500 pages (925) / ~2,000 (303)",
        indicativePrice: "Refill from ₹400 · Compatible from ₹600",
      },
      {
        code: "Canon 337 (CRG-337)",
        models: "imageCLASS MF232w, MF235, MF244dw, MF246dn, MF249dw, LBP151dw",
        yieldOrSpec: "~2,400 pages",
        indicativePrice: "Refill from ₹400 · Compatible from ₹650",
      },
      {
        code: "Canon 328 / 326",
        models: "imageCLASS LBP6200d, LBP6230dn, MF4412, MF4450, MF4720w, MF4820d",
        yieldOrSpec: "~2,100 pages",
        indicativePrice: "Refill from ₹400 · Compatible from ₹650",
      },
      {
        code: "Canon 051 / 057",
        models: "imageCLASS LBP162dw, MF264dw, MF269dw, LBP226dw, MF445dw",
        yieldOrSpec: "1,200–1,500 (051) / ~3,100 pages (057)",
        indicativePrice: "Starting from ₹700",
      },
    ],
  },
  {
    brand: "Brother (HL, DCP & MFC)",
    summary: "Separate toner & drum systems for high-volume duplex office printing",
    rows: [
      {
        code: "Brother TN-2365 + DR-2365",
        models: "HL-L2321D, HL-L2361DN, DCP-L2520D, DCP-L2541DW, MFC-L2701DW",
        yieldOrSpec: "~2,600 pages (toner) / 12,000 (drum)",
        indicativePrice: "Refill from ₹400 · Compatible from ₹650",
      },
      {
        code: "Brother TN-2280 / TN-2260",
        models: "HL-2240D, HL-2270DW, DCP-7065DN, MFC-7360, MFC-7860DW",
        yieldOrSpec: "~2,600 pages",
        indicativePrice: "Refill from ₹400 · Compatible from ₹650",
      },
      {
        code: "Brother TN-2570 / TN-B021",
        models: "HL-L2440DW, DCP-L2640DW, HL-B2000D, DCP-B7500D, DCP-B7535DW",
        yieldOrSpec: "~2,600–3,000 pages",
        indicativePrice: "Starting from ₹650",
      },
    ],
  },
  {
    brand: "Ricoh (SP & MP Series)",
    summary: "Compact corporate laser printers and departmental A3 copiers",
    rows: [
      {
        code: "Ricoh SP 111 / SP 210 / SP 310",
        models: "SP 111, SP 111SU, SP 210SU, SP 212Nw, SP 310DN, SP 310SFN",
        yieldOrSpec: "1,200–1,500 (SP 111) / up to 3,500 pages",
        indicativePrice: "Refill from ₹450 · Compatible from ₹850",
      },
      {
        code: "Ricoh MP 2014 / MP 2501 / IM 2702",
        models: "Departmental A3 Multifunction Photocopiers across GIDC offices",
        yieldOrSpec: "~9,000–12,000 pages",
        indicativePrice: "Bulk B2B quote on request",
      },
    ],
  },
  {
    brand: "Xerox (Phaser & WorkCentre)",
    summary: "High-duty monochrome and colour office print fleets",
    rows: [
      {
        code: "Xerox 106R02773 / 106R03048",
        models: "Phaser 3020, WorkCentre 3025, WorkCentre 3215 / 3225",
        yieldOrSpec: "1,200–1,500 (3020/3025) / ~3,000 pages",
        indicativePrice: "Refill from ₹450 · Compatible from ₹850",
      },
      {
        code: "Xerox VersaLink / AltaLink Toners",
        models: "B400, B405, C405, B605, WorkCentre 5325 / 5335",
        yieldOrSpec: "High-yield corporate cartridges",
        indicativePrice: "Bulk B2B quote on request",
      },
    ],
  },
  {
    brand: "Kyocera (ECOSYS & TASKalfa)",
    summary: "Long-life ceramic drum printers & heavy-duty industrial copiers",
    rows: [
      {
        code: "Kyocera TK-1158 / TK-1178",
        models: "ECOSYS P2235dn, M2040dn, M2540dn, M2640idw",
        yieldOrSpec: "~3,000–7,200 pages",
        indicativePrice: "Refill from ₹550 · Compatible from ₹950",
      },
      {
        code: "Kyocera TK-4109 / TK-479",
        models: "TASKalfa 1800, 1801, 2200, 2201, 2020, 2320 A3 Copiers",
        yieldOrSpec: "~15,000 pages",
        indicativePrice: "Bulk B2B quote on request",
      },
    ],
  },
];

const PRINTER_BRANDS: BrandGroup[] = [
  {
    brand: "HP (LaserJet & Enterprise MFP)",
    summary: "Workhorse A4 monochrome & network multifunction printers",
    rows: [
      {
        code: "HP LaserJet 1020 Plus / P1108",
        models: "Compact single-function A4 monochrome laser (14–18 ppm)",
        yieldOrSpec: "Cartridge: 12A / 88A · Ideal for billing desks",
        indicativePrice: "Rental from ₹1,500/mo · Repair visit from ₹350",
      },
      {
        code: "HP LaserJet M1005 / M126nw / M128fn",
        models: "Print, Scan & Copy MFP with ADF/Wi-Fi options (14–20 ppm)",
        yieldOrSpec: "Cartridge: 12A / 88A · Small & mid-size teams",
        indicativePrice: "Rental from ₹2,000/mo · Repair visit from ₹350",
      },
      {
        code: "HP LaserJet Pro 400 M401dn / M425dn / M429fdw",
        models: "High-speed duplex network laser & MFP (33–38 ppm)",
        yieldOrSpec: "Cartridge: 80A / 77A · Corporate & GIDC offices",
        indicativePrice: "Rental from ₹3,000/mo · Repair visit from ₹450",
      },
    ],
  },
  {
    brand: "Canon (imageCLASS & iR Series)",
    summary: "Dependable A4 duplex MFPs and A3 departmental copiers",
    rows: [
      {
        code: "Canon LBP2900B / LBP6200d",
        models: "Single-function monochrome laser (auto-duplex on 6200d)",
        yieldOrSpec: "Cartridge: 303 / 326 · Low cost per page",
        indicativePrice: "Rental from ₹1,500/mo · Repair visit from ₹350",
      },
      {
        code: "Canon imageCLASS MF244dw / MF246dn / MF269dw",
        models: "Duplex print, scan, copy with LAN/Wi-Fi & ADF (27–28 ppm)",
        yieldOrSpec: "Cartridge: 337 / 051 · Shared office floors",
        indicativePrice: "Rental from ₹2,500/mo · Repair visit from ₹400",
      },
      {
        code: "Canon imageRUNNER (iR) A3 Series",
        models: "Heavy-duty A3/A4 photocopiers for high-volume departments",
        yieldOrSpec: "20,000+ monthly page duty cycle",
        indicativePrice: "Custom monthly / per-page plan",
      },
    ],
  },
  {
    brand: "Brother (HL & DCP Duplex Series)",
    summary: "Fast auto-duplex printing with separate low-cost toner & drum",
    rows: [
      {
        code: "Brother HL-L2321D / HL-L2440DW",
        models: "High-speed auto-duplex laser printer (30–34 ppm)",
        yieldOrSpec: "Toner: TN-2365 / TN-2570 · Accounts & dispatch",
        indicativePrice: "Rental from ₹1,600/mo · Repair visit from ₹350",
      },
      {
        code: "Brother DCP-L2520D / DCP-L2541DW / DCP-L2640DW",
        models: "Auto-duplex Print/Scan/Copy MFP with ADF & network",
        yieldOrSpec: "Toner: TN-2365 / TN-2570 · Multi-user offices",
        indicativePrice: "Rental from ₹2,500/mo · Repair visit from ₹400",
      },
    ],
  },
  {
    brand: "Ricoh (SP & MP Multifunction)",
    summary: "Enterprise A4/A3 copiers & workgroup laser units",
    rows: [
      {
        code: "Ricoh SP 210 / SP 310 Series",
        models: "Compact office laser printers & all-in-ones",
        yieldOrSpec: "Fuser, roller, and toner service supported",
        indicativePrice: "Repair visit from ₹400 · AMC & rental on quote",
      },
      {
        code: "Ricoh MP 2014 / MP 2501 / IM Series",
        models: "A3 network photocopiers for factories and corporate floors",
        yieldOrSpec: "High-volume monthly rental & comprehensive AMC",
        indicativePrice: "Custom monthly / per-page quote",
      },
    ],
  },
  {
    brand: "Xerox (Phaser & WorkCentre)",
    summary: "Commercial monochrome and colour laser workgroup devices",
    rows: [
      {
        code: "Xerox WorkCentre 3025 / 3225 / B215",
        models: "Wireless office multifunction printers",
        yieldOrSpec: "Paper-path, fuser, and consumable support",
        indicativePrice: "Repair visit from ₹450 · Rental on quote",
      },
      {
        code: "Xerox WorkCentre 5325 / VersaLink Series",
        models: "Departmental A3/A4 multifunction systems",
        yieldOrSpec: "Preventive maintenance & spare-part sourcing",
        indicativePrice: "Custom corporate quote",
      },
    ],
  },
  {
    brand: "Kyocera (ECOSYS & TASKalfa)",
    summary: "High-duty laser MFPs built for industrial & GIDC environments",
    rows: [
      {
        code: "Kyocera ECOSYS M2040dn / M2540dn",
        models: "40 ppm heavy-duty A4 network duplex MFP",
        yieldOrSpec: "Toner: TK-1178 · Ideal for 10,000+ pages/month",
        indicativePrice: "Rental from ₹3,000/mo · Repair visit from ₹450",
      },
      {
        code: "Kyocera TASKalfa 1800 / 2020 / 2320",
        models: "A3 copier-printer-scanner for logistics & GIDC plants",
        yieldOrSpec: "Drum, developer, fuser, and AMC coverage",
        indicativePrice: "Custom monthly / per-page quote",
      },
    ],
  },
];

type Props = {
  variant: "cartridge" | "printer";
  heading: string;
  subheading: string;
  contextLabel: string;
};

export default function ModelCompatibilityAccordion({
  variant,
  heading,
  subheading,
  contextLabel,
}: Props) {
  const groups = variant === "cartridge" ? CARTRIDGE_BRANDS : PRINTER_BRANDS;
  const col1Label = variant === "cartridge" ? "Cartridge Code" : "Printer Model";
  const col2Label = variant === "cartridge" ? "Compatible Printers" : "Category & Speed";
  const col3Label = variant === "cartridge" ? "Est. Yield" : "Consumable / Fit";

  return (
    <section className="py-12 sm:py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
            Brand &amp; Model Compatibility
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            {subheading}
          </p>
        </div>

        <div className="space-y-3">
          {groups.map((group, idx) => (
            <details
              key={group.brand}
              open={idx === 0}
              className="group rounded-xl border border-gray-200 bg-white overflow-hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50 transition-colors [&::-webkit-details-marker]:hidden">
                <div>
                  <span className="block text-base sm:text-lg font-bold text-gray-900">
                    {group.brand}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                    {group.summary}
                  </p>
                </div>
                <span
                  className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-700 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>

              <div className="border-t border-gray-100 overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-50/80 text-xs uppercase tracking-wider text-gray-600 border-b border-gray-200">
                      <th className="py-3 px-4 font-semibold">{col1Label}</th>
                      <th className="py-3 px-4 font-semibold">{col2Label}</th>
                      <th className="py-3 px-4 font-semibold">{col3Label}</th>
                      <th className="py-3 px-4 font-semibold">Indicative Pricing (excl. GST)</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {group.rows.map((row) => (
                      <tr key={row.code} className="hover:bg-green-50/30 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-gray-900 whitespace-nowrap">
                          {row.code}
                        </td>
                        <td className="py-3.5 px-4 text-gray-700 min-w-[200px]">
                          {row.models}
                        </td>
                        <td className="py-3.5 px-4 text-gray-600 min-w-[160px]">
                          {row.yieldOrSpec}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-emerald-800 whitespace-nowrap">
                          {row.indicativePrice}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <a
                            href={whatsappHref(
                              `Hello Ashmiti Enterprise, I need a quotation for ${row.code} (${contextLabel}). Please share current availability and pricing.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center rounded-md bg-(--accent) px-3 py-1.5 text-xs font-semibold text-white hover:bg-(--accent-hover) transition-colors"
                          >
                            Get Quote
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
        </div>

        <p className="mt-4 text-xs text-gray-600">
          * Prices shown are indicative Vadodara market starting ranges (excluding GST) and vary by exact model, chip requirement, shell condition, and order volume. Don&apos;t see your model? Share the exact code on WhatsApp for instant confirmation.
        </p>
      </div>
    </section>
  );
}
