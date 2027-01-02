import Link from "next/link";
import { ArrowRight } from "lucide-react";

function RealisticPrinterAnimation() {
  return (
    <div className="product-stage relative w-full aspect-[3/2] rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center p-3 sm:p-4">
      <svg
        viewBox="0 0 420 280"
        className="w-full h-full max-w-[390px]"
        role="img"
        aria-label="Realistic animated commercial multifunction laser printer printing a business document"
      >
        <defs>
          {/* Ambient studio ground shadow */}
          <radialGradient id="mfpGroundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.28" />
            <stop offset="68%" stopColor="#0f172a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          {/* Matte graphite upper chassis & ADF */}
          <linearGradient id="mfpTopShell" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4b5563" />
            <stop offset="45%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1f2937" />
          </linearGradient>

          {/* Brushed charcoal main body */}
          <linearGradient id="mfpMainBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="50%" stopColor="#263040" />
            <stop offset="100%" stopColor="#17202e" />
          </linearGradient>

          {/* Lower cassette drawer body */}
          <linearGradient id="mfpCassette" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#283242" />
            <stop offset="100%" stopColor="#141c28" />
          </linearGradient>

          {/* Recessed dark output cavity */}
          <linearGradient id="mfpCavity" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#060a12" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          {/* Illuminated LCD touchscreen */}
          <linearGradient id="mfpLcdScreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="55%" stopColor="#142947" />
            <stop offset="100%" stopColor="#0c1a30" />
          </linearGradient>

          {/* Realistic paper shading with subtle bend */}
          <linearGradient id="mfpPaperGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="14%" stopColor="#ffffff" />
            <stop offset="86%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#e5e9f0" />
          </linearGradient>

          {/* Soft glow for optical scanner beam */}
          <linearGradient id="mfpLaserBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-bright, #1fa947)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent-bright, #1fa947)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--accent-bright, #1fa947)" stopOpacity="0" />
          </linearGradient>

          {/* Soft shadow cast by emerging page */}
          <filter id="mfpPaperShadow" x="-15%" y="-15%" width="130%" height="145%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#020617" floodOpacity="0.32" />
          </filter>

          {/* Clip for ADF input sheet sliding into feeder */}
          <clipPath id="mfpAdfClip">
            <rect x="116" y="14" width="160" height="40" />
          </clipPath>

          {/* Clip for output sheet emerging from print cavity */}
          <clipPath id="mfpOutputClip">
            <rect x="108" y="128" width="176" height="104" rx="4" />
          </clipPath>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="210" cy="252" rx="148" ry="12" fill="url(#mfpGroundShadow)" />

        {/* === TOP AUTOMATIC DOCUMENT FEEDER (ADF) === */}
        {/* ADF rear paper tray lip */}
        <path
          d="M112 52 L126 32 Q130 27 137 27 L258 27 Q265 27 269 32 L284 52 Z"
          fill="#2d3748"
          stroke="#4b5563"
          strokeWidth="1"
        />

        {/* Animated paper stack feeding into ADF */}
        <g clipPath="url(#mfpAdfClip)">
          <g className="printer-feed">
            <path
              d="M142 20 L250 20 L258 54 L134 54 Z"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
            <line x1="154" y1="30" x2="218" y2="30" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
            <line x1="152" y1="38" x2="236" y2="38" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
            <line x1="150" y1="46" x2="224" y2="46" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* ADF top cover housing */}
        <path
          d="M92 52 Q92 44 102 44 L318 44 Q328 44 328 52 L334 74 L86 74 Z"
          fill="url(#mfpTopShell)"
        />
        {/* Specular top ridge highlight */}
        <line x1="102" y1="45.5" x2="318" y2="45.5" stroke="#9ca3af" strokeOpacity="0.45" strokeWidth="1.2" />
        {/* ADF slot recess */}
        <rect x="128" y="54" width="136" height="5" rx="2.5" fill="#111827" />
        {/* ADF hinge & scanner lid seam */}
        <rect x="82" y="72" width="256" height="8" rx="3" fill="#1e293b" />
        <line x1="86" y1="73" x2="334" y2="73" stroke="#64748b" strokeOpacity="0.35" strokeWidth="1" />

        {/* === SCANNER BED & OPTICAL LASER SWEEP === */}
        <rect x="74" y="80" width="272" height="16" rx="4" fill="#1a2434" />
        {/* Tinted scanner glass slit */}
        <rect x="92" y="85" width="194" height="5" rx="2.5" fill="#090e18" />
        <rect
          x="94"
          y="85.5"
          width="48"
          height="4"
          rx="2"
          fill="url(#mfpLaserBeam)"
          className="printer-scan"
        />

        {/* === MAIN COMMERCIAL MFP CHASSIS === */}
        <rect x="64" y="94" width="292" height="148" rx="12" fill="url(#mfpMainBody)" />
        {/* Subtle chassis top rim highlight */}
        <line x1="76" y1="95.5" x2="344" y2="95.5" stroke="#94a3b8" strokeOpacity="0.28" strokeWidth="1.2" />

        {/* Side air-ventilation louvers (left & right industrial detail) */}
        <g stroke="#0f172a" strokeWidth="2" strokeLinecap="round" opacity="0.65">
          <line x1="74" y1="118" x2="86" y2="118" />
          <line x1="74" y1="125" x2="86" y2="125" />
          <line x1="74" y1="132" x2="86" y2="132" />
          <line x1="74" y1="139" x2="86" y2="139" />
          <line x1="74" y1="146" x2="86" y2="146" />
        </g>

        {/* === TILTED COLOR LCD CONTROL PANEL (RIGHT BEZEL) === */}
        <g transform="translate(292, 99)">
          {/* Panel bezel housing */}
          <rect x="0" y="0" width="56" height="44" rx="7" fill="#0d1421" stroke="#475569" strokeWidth="1" />
          {/* Backlit LCD screen */}
          <rect x="5" y="5" width="46" height="25" rx="3" fill="url(#mfpLcdScreen)" />
          {/* Tiny UI header & print progress bar on LCD */}
          <rect x="9" y="9" width="18" height="3" rx="1.5" fill="#93c5fd" opacity="0.85" />
          <rect x="9" y="15" width="38" height="3" rx="1.5" fill="#0f172a" />
          <rect x="9" y="15" width="26" height="3" rx="1.5" fill="var(--accent-bright, #1fa947)" className="animate-pulse" />
          <rect x="9" y="22" width="12" height="4" rx="1.5" fill="#3b82f6" opacity="0.7" />
          <rect x="24" y="22" width="12" height="4" rx="1.5" fill="#64748b" opacity="0.6" />
          {/* Status LED & tactile micro-buttons */}
          <circle cx="11" cy="37" r="2.6" fill="var(--accent-bright, #1fa947)" className="animate-pulse" />
          <circle cx="22" cy="37" r="2" fill="#64748b" />
          <circle cx="32" cy="37" r="2" fill="#64748b" />
          <rect x="40" y="35" width="10" height="4" rx="2" fill="#334155" />
        </g>

        {/* === DEEP RECESSED OUTPUT CAVITY & EXIT ROLLERS === */}
        <rect x="98" y="108" width="186" height="58" rx="6" fill="url(#mfpCavity)" />
        {/* Inner shadow lip */}
        <rect x="98" y="108" width="186" height="10" rx="4" fill="#030712" opacity="0.85" />
        {/* Exit rollers inside cavity */}
        <rect x="118" y="122" width="32" height="5" rx="2.5" fill="#334155" />
        <rect x="175" y="122" width="32" height="5" rx="2.5" fill="#334155" />
        <rect x="232" y="122" width="32" height="5" rx="2.5" fill="#334155" />
        {/* Angled output catch tray shelf */}
        <path
          d="M98 160 L284 160 L276 170 L106 170 Z"
          fill="#1f2937"
          stroke="#475569"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* === REALISTIC EMERGING PRINTED BUSINESS SHEET === */}
        <g clipPath="url(#mfpOutputClip)">
          <g className="printer-sheet" filter="url(#mfpPaperShadow)">
            {/* Subtle perspective-angled A4 sheet */}
            <path
              d="M126 122 L256 122 L264 208 Q264.5 212 260 212 L122 212 Q117.5 212 118 208 Z"
              fill="url(#mfpPaperGrad)"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            {/* Document letterhead accent bar */}
            <rect x="136" y="134" width="46" height="5" rx="2.5" fill="var(--accent, #16803c)" />
            <rect x="224" y="134" width="22" height="5" rx="2" fill="#e2e8f0" />

            {/* Crisp printed invoice / report lines */}
            <rect
              x="136"
              y="147"
              width="110"
              height="4"
              rx="2"
              fill="#334155"
              className="printer-line-1"
            />
            <rect
              x="136"
              y="157"
              width="94"
              height="3.5"
              rx="1.75"
              fill="#64748b"
              className="printer-line-2"
            />
            <rect
              x="136"
              y="167"
              width="78"
              height="3.5"
              rx="1.75"
              fill="#94a3b8"
              className="printer-line-3"
            />

            {/* Mini chart bars & quality-verified check seal */}
            <g className="printer-line-3">
              <rect x="136" y="185" width="8" height="14" rx="1.5" fill="#cbd5e1" />
              <rect x="148" y="180" width="8" height="19" rx="1.5" fill="#94a3b8" />
              <rect x="160" y="176" width="8" height="23" rx="1.5" fill="var(--accent, #16803c)" opacity="0.85" />
              <rect x="172" y="183" width="8" height="16" rx="1.5" fill="#cbd5e1" />
            </g>

            <circle cx="238" cy="192" r="9" fill="var(--accent-soft, #ecfdf5)" stroke="var(--accent, #16803c)" strokeOpacity="0.35" strokeWidth="1" />
            <path
              d="M234 192l2.6 2.6 5.2-5.4"
              fill="none"
              stroke="var(--accent, #16803c)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* === DUAL LOWER PAPER CASSETTE TRAYS (TRAY 1 & TRAY 2) === */}
        {/* Tray 1 */}
        <rect x="78" y="178" width="264" height="26" rx="5" fill="url(#mfpCassette)" stroke="#334155" strokeWidth="1" />
        <rect x="176" y="186" width="68" height="8" rx="4" fill="#0f172a" />
        <line x1="184" y1="189" x2="236" y2="189" stroke="#64748b" strokeOpacity="0.45" strokeWidth="1" />
        {/* Paper level gauge on Tray 1 */}
        <rect x="322" y="184" width="6" height="14" rx="3" fill="#0f172a" />
        <rect x="323.5" y="187" width="3" height="9.5" rx="1.5" fill="var(--accent-bright, #1fa947)" opacity="0.85" />

        {/* Tray 2 */}
        <rect x="78" y="210" width="264" height="24" rx="5" fill="url(#mfpCassette)" stroke="#334155" strokeWidth="1" />
        <rect x="176" y="218" width="68" height="7" rx="3.5" fill="#0f172a" />
        {/* Paper level gauge on Tray 2 */}
        <rect x="322" y="215" width="6" height="14" rx="3" fill="#0f172a" />
        <rect x="323.5" y="218" width="3" height="9.5" rx="1.5" fill="#60a5fa" opacity="0.8" />

        {/* Rubberized machine feet */}
        <rect x="84" y="242" width="28" height="6" rx="3" fill="#0f172a" />
        <rect x="308" y="242" width="28" height="6" rx="3" fill="#0f172a" />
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
              Vadodara · Since 2002
            </p>
            <h2
              id="what-we-do-heading"
              className="font-heading font-normal text-gray-950 mb-4"
            >
              How can we help with your printer?
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Share your printer model or monthly duty cycle. We configure managed rentals, remanufactured toner cartridges, and component-level laser printer repairs across Vadodara.
            </p>
            <nav aria-label="Printer services" className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              {[
                ["printer-rental", "Rent a printer"],
                ["remanufactured-cartridge", "Refill a toner cartridge"],
                ["printer-repair", "Book a repair"],
                ["printer-amc", "Annual maintenance"],
              ].map(([slug, title]) => (
                <Link
                  prefetch={false}
                  key={slug}
                  href={`/services/${slug}`}
                  className="group flex min-h-11 min-w-0 items-center justify-between gap-2 rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-[15px] font-semibold text-gray-900 hover:border-emerald-600 hover:text-emerald-800 transition-colors focus-visible:outline-2"
                >
                  <span className="min-w-0 truncate">{title}</span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-emerald-700 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </nav>
            <Link
              prefetch={false}
              href="/cartridge-finder"
              className="mt-3.5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-900"
            >
              Find a cartridge or matching printer <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <RealisticPrinterAnimation />
          </div>
        </div>

        {/* Three horizontal unboxed technical highlights */}
        <div className="mt-8 pt-7 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div>
            <h3 className="font-heading font-normal text-gray-950 mb-1.5">
              Managed uptime, not box-moving
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              End-to-end accountability for optical print density, cost-per-page (CPP) governance, and fleet availability across every billing cycle.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-normal text-gray-950 mb-1.5">
              Component-level bench diagnostics
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              In-house OPC drum, PCR, and wiper/doctor blade remanufacturing alongside fuser assembly, formatter, and pickup-roller diagnostics at our Vadodara workshop.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-normal text-gray-950 mb-1.5">
              SLA-driven field dispatch
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Prompt on-site fault isolation, preventive AMC calibration, and print-tested cartridge exchanges engineered to eliminate office print downtime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
