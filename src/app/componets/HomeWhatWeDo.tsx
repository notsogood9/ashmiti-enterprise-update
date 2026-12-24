"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

function PrinterAnimationSnippet() {
  return (
    <div className="product-stage relative w-full aspect-[3/2] rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center p-4">
      <style>{`
        @keyframes sheetPrint {
          0% {
            transform: translateY(-48px);
            opacity: 0;
          }
          14% {
            opacity: 1;
          }
          68% {
            transform: translateY(14px);
            opacity: 1;
          }
          86% {
            transform: translateY(22px);
            opacity: 1;
          }
          100% {
            transform: translateY(34px);
            opacity: 0;
          }
        }
        @keyframes lineReveal {
          0%, 15% {
            transform: scaleX(0);
            opacity: 0.2;
          }
          55%, 100% {
            transform: scaleX(1);
            opacity: 1;
          }
        }
        @keyframes scanBeam {
          0%, 100% {
            transform: translateX(0);
            opacity: 0.35;
          }
          50% {
            transform: translateX(132px);
            opacity: 0.9;
          }
        }
        @keyframes feedPaper {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(7px);
          }
        }
        .printer-sheet {
          animation: sheetPrint 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .printer-line-1 {
          transform-origin: 120px 146px;
          animation: lineReveal 3.6s ease-out infinite;
        }
        .printer-line-2 {
          transform-origin: 120px 158px;
          animation: lineReveal 3.6s ease-out 0.14s infinite;
        }
        .printer-line-3 {
          transform-origin: 120px 170px;
          animation: lineReveal 3.6s ease-out 0.28s infinite;
        }
        .printer-scan {
          animation: scanBeam 2.4s ease-in-out infinite;
        }
        .printer-feed {
          animation: feedPaper 3.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .printer-sheet,
          .printer-line-1,
          .printer-line-2,
          .printer-line-3,
          .printer-scan,
          .printer-feed {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 360 240"
        className="w-full h-full max-w-[340px]"
        role="img"
        aria-label="Animated commercial laser printer smoothly printing a document page"
      >
        <defs>
          <clipPath id="outputSlotClip">
            <rect x="98" y="130" width="164" height="96" rx="4" />
          </clipPath>
          <linearGradient id="printerBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="printerTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="180" cy="218" rx="112" ry="9" fill="#0f172a" opacity="0.14" />

        {/* Input paper tray stack (top) */}
        <g className="printer-feed">
          <rect x="114" y="24" width="132" height="46" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="128" y1="38" x2="206" y2="38" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="128" y1="48" x2="228" y2="48" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Printer upper chassis */}
        <rect x="64" y="64" width="232" height="32" rx="10" fill="url(#printerTop)" />
        {/* Printer main body */}
        <rect x="52" y="84" width="256" height="84" rx="12" fill="url(#printerBody)" />
        {/* Control panel strip */}
        <rect x="74" y="96" width="84" height="12" rx="6" fill="#0b1220" />
        <circle cx="88" cy="102" r="3.5" fill="var(--accent-bright, #1fa947)" className="animate-pulse" />
        <circle cx="101" cy="102" r="2.5" fill="#64748b" />
        <rect x="114" y="100" width="32" height="4" rx="2" fill="#334155" />

        {/* Laser print head sweep bar */}
        <rect x="104" y="120" width="152" height="4" rx="2" fill="#0b1220" />
        <rect
          x="104"
          y="120"
          width="20"
          height="4"
          rx="2"
          fill="var(--accent-bright, #1fa947)"
          className="printer-scan"
        />

        {/* Output tray recess */}
        <rect x="92" y="130" width="176" height="22" rx="4" fill="#020617" />

        {/* Smoothly emerging printed page */}
        <g clipPath="url(#outputSlotClip)">
          <g className="printer-sheet">
            <rect
              x="108"
              y="126"
              width="144"
              height="78"
              rx="4"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <rect
              x="120"
              y="138"
              width="48"
              height="5"
              rx="2.5"
              fill="var(--accent, #16803c)"
            />
            <rect
              x="120"
              y="150"
              width="118"
              height="4"
              rx="2"
              fill="#334155"
              className="printer-line-1"
            />
            <rect
              x="120"
              y="161"
              width="102"
              height="4"
              rx="2"
              fill="#64748b"
              className="printer-line-2"
            />
            <rect
              x="120"
              y="172"
              width="86"
              height="4"
              rx="2"
              fill="#94a3b8"
              className="printer-line-3"
            />
            <circle cx="234" cy="188" r="6" fill="var(--accent-soft, #ecfdf5)" />
            <path
              d="M231.5 188l1.8 1.8 3.2-3.4"
              fill="none"
              stroke="var(--accent, #16803c)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Bottom paper-tray drawer handle */}
        <rect x="136" y="158" width="88" height="4" rx="2" fill="#334155" opacity="0.5" />
      </svg>

      <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-gray-950/80 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
        Print-tested output · Ready for office duty
      </span>
    </div>
  );
}

export default function HomeWhatWeDo() {
  return (
    <section aria-labelledby="what-we-do-heading" className="what-we-do-surface py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              Cartridge Supplies · Printer Rentals · Servicing
            </p>
            <h2
              id="what-we-do-heading"
              className="font-heading font-normal text-gray-950 mb-4"
            >
              What we do
            </h2>
            <div className="space-y-3 text-gray-600 leading-relaxed">
              <p>
                We help businesses keep their printing budgets predictable and their office machines dependable when heavy workloads, billing cycles, and tight deadlines demand nonstop output.
              </p>
              <p>
                Instead of letting empty cartridges turn into recurring replacement costs, we rebuild each laser cartridge in-house — stripping down the shell, replacing worn OPC drums, wiper blades, and rollers, refilling calibrated toner, and test-printing every unit so your printer can reuse it smoothly cycle after cycle.
              </p>
              <p>
                Beyond cartridge supplies, our Vadodara technicians deploy duty-cycle matched rental printers and handle component-level fuser, roller, and AMC servicing so your team stays productive without unexpected downtime.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 bg-[#16803c] text-white rounded-lg text-[15px] font-medium hover:bg-[#136c33] transition-colors"
              >
                <span>Explore our offerings</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-3 min-h-11 border border-gray-300 bg-white text-gray-900 rounded-lg text-[15px] font-medium hover:border-gray-900 transition-colors"
              >
                Request a quote
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PrinterAnimationSnippet />
          </div>
        </div>

        {/* Three horizontal unboxed editorial highlights */}
        <div className="mt-8 pt-7 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div>
            <h3 className="font-heading font-normal text-gray-950 mb-1.5">
              Not a reseller, a reliable partner
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Rather than simply supplying boxed hardware and stepping away, we stay accountable for print quality, per-page budgets, and equipment uptime across every billing cycle.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-normal text-gray-950 mb-1.5">
              Technician knowledge
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our Vadodara bench handles cartridge rebuilding, drum and blade replacements, and fuser or roller diagnostics in-house — so every recommendation comes from hands-on technical experience.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-normal text-gray-950 mb-1.5">
              Service that serves
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              From urgent printer faults during peak office hours to planned AMC servicing and cartridge exchanges, our team responds promptly to keep your workplace moving without disruption.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
