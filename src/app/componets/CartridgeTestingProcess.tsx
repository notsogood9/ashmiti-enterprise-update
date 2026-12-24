import React from "react";

const testingSteps = [
  {
    step: "01",
    title: "Collection of Cartridges",
    description:
      "Scheduled pickup of used laser toner cartridges directly from client offices across Vadodara and GIDC estates.",
    stage: "collection" as const,
  },
  {
    step: "02",
    title: "Handpicking Working Shells",
    description:
      "Every incoming batch is sorted by hand to select structurally sound, genuine empty cartridges for remanufacturing.",
    stage: "handpick" as const,
  },
  {
    step: "03",
    title: "Multi-Print & Anomaly Testing",
    description:
      "Each selected unit is analysed through multiple test print requests to detect drum, blade, PCR, and gear anomalies.",
    stage: "testing" as const,
  },
  {
    step: "04",
    title: "Upgraded Parts — Up to 2.5x Life",
    description:
      "Cartridges are rebuilt with new upgraded internal components and premium toner, extending usable life by up to 2.5x.",
    stage: "upgrade" as const,
  },
];

function CollectionStageArt() {
  return (
    <svg viewBox="0 0 240 130" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="c1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-soft)" />
          <stop offset="100%" stopColor="var(--surface-card)" />
        </linearGradient>
        <linearGradient id="c1-cart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="240" height="130" fill="url(#c1-bg)" />

      {/* Conveyor track */}
      <line x1="16" y1="102" x2="224" y2="102" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6 6" className="ct-track" />

      {/* Collection crate on right */}
      <g transform="translate(150 56)">
        <rect x="0" y="14" width="66" height="34" rx="6" fill="var(--accent)" />
        <rect x="4" y="18" width="58" height="26" rx="4" fill="var(--accent-hover)" />
        <path d="M-4 14 L8 4 H58 L70 14 Z" fill="var(--accent-bright)" />
        <text x="33" y="35" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff" letterSpacing="0.8">
          PICKUP
        </text>
      </g>

      {/* Animated cartridges gliding into the crate */}
      <g className="ct-glide-1">
        <rect x="26" y="76" width="44" height="18" rx="4" fill="url(#c1-cart)" />
        <rect x="34" y="81" width="18" height="4" rx="2" fill="var(--accent-bright)" />
        <circle cx="64" cy="85" r="3" fill="var(--accent-text)" />
      </g>

      <g className="ct-glide-2">
        <rect x="26" y="76" width="44" height="18" rx="4" fill="url(#c1-cart)" />
        <rect x="34" y="81" width="18" height="4" rx="2" fill="var(--accent-bright)" />
        <circle cx="64" cy="85" r="3" fill="var(--accent-text)" />
      </g>

      {/* Location pulse pin */}
      <g transform="translate(46 34)">
        <circle cx="0" cy="0" r="12" fill="var(--accent-bright)" opacity="0.22" className="ct-pulse-ring" />
        <circle cx="0" cy="0" r="6" fill="var(--accent)" />
        <circle cx="0" cy="0" r="2.5" fill="#ffffff" />
      </g>
    </svg>
  );
}

function HandpickStageArt() {
  return (
    <svg viewBox="0 0 240 130" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="c2-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-soft)" />
          <stop offset="100%" stopColor="var(--surface-card)" />
        </linearGradient>
      </defs>
      <rect width="240" height="130" fill="url(#c2-bg)" />

      {/* Shelf line */}
      <line x1="20" y1="100" x2="220" y2="100" stroke="#e2e8f0" strokeWidth="2" />

      {/* Shell 1 (dimmed / rejected) */}
      <g transform="translate(28 74)" opacity="0.45">
        <rect x="0" y="0" width="46" height="22" rx="4" fill="#64748b" />
        <rect x="8" y="6" width="22" height="4" rx="2" fill="#cbd5e1" />
        <path d="M36 7 L42 13 M42 7 L36 13" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Shell 2 (selected & lifted) */}
      <g className="ct-lift">
        <g transform="translate(97 70)">
          <rect x="0" y="0" width="48" height="24" rx="5" fill="#0f172a" stroke="var(--accent-bright)" strokeWidth="2" />
          <rect x="8" y="6" width="24" height="4.5" rx="2" fill="var(--accent-bright)" />
          <circle cx="40" cy="12" r="4" fill="var(--accent)" />
          <path d="M38.2 12 L39.5 13.3 L42 10.6" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Shell 3 (waiting) */}
      <g transform="translate(166 74)" opacity="0.65">
        <rect x="0" y="0" width="46" height="22" rx="4" fill="#334155" />
        <rect x="8" y="6" width="22" height="4" rx="2" fill="var(--accent-text)" />
      </g>

      {/* Scanning inspection reticle */}
      <g className="ct-inspect">
        <circle cx="121" cy="56" r="19" fill="var(--accent-soft)" fillOpacity="0.65" stroke="var(--accent-bright)" strokeWidth="2.5" />
        <line x1="135" y1="70" x2="146" y2="81" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M114 56 L119 61 L129 50" fill="none" stroke="var(--accent-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function TestingStageArt() {
  return (
    <svg viewBox="0 0 240 130" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="c3-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-soft)" />
          <stop offset="100%" stopColor="var(--surface-card)" />
        </linearGradient>
        <linearGradient id="c3-drum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-hover)" />
          <stop offset="45%" stopColor="var(--accent-bright)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="240" height="130" fill="url(#c3-bg)" />

      {/* OPC Drum assembly */}
      <g transform="translate(32 28)">
        <rect x="0" y="10" width="176" height="26" rx="13" fill="url(#c3-drum)" />
        <rect x="-8" y="20" width="192" height="6" rx="3" fill="#94a3b8" opacity="0.55" />
        {/* Gear rotating on left */}
        <g transform="translate(12 23)">
          <circle r="10" fill="#0f172a" stroke="var(--accent-bright)" strokeWidth="3" strokeDasharray="4 3" className="ct-spin" />
          <circle r="3.5" fill="var(--accent-text)" />
        </g>
        {/* Laser diagnostic scan bar */}
        <rect x="24" y="4" width="4" height="38" rx="2" fill="var(--accent-bright)" className="ct-scan-x" />
      </g>

      {/* Test print page sliding out */}
      <g className="ct-sheet">
        <rect x="68" y="64" width="104" height="52" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="78" y="74" width="56" height="4" rx="2" fill="#1e293b" />
        <rect x="78" y="83" width="84" height="3" rx="1.5" fill="#64748b" />
        <rect x="78" y="91" width="72" height="3" rx="1.5" fill="#94a3b8" />
        <rect x="78" y="99" width="44" height="3" rx="1.5" fill="var(--accent)" />
        <circle cx="158" cy="100" r="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <path d="M155.5 100 L157.3 101.8 L160.8 98.2" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function UpgradeStageArt() {
  return (
    <svg viewBox="0 0 240 130" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="c4-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-soft)" />
          <stop offset="100%" stopColor="var(--surface-card)" />
        </linearGradient>
      </defs>
      <rect width="240" height="130" fill="url(#c4-bg)" />

      {/* Center glow */}
      <circle cx="120" cy="70" r="44" fill="var(--accent-bright)" opacity="0.14" className="ct-pulse-ring" />

      {/* Top Hopper snapping down */}
      <g className="ct-snap-top">
        <rect x="58" y="42" width="124" height="24" rx="6" fill="#0f172a" />
        <rect x="96" y="35" width="48" height="9" rx="3" fill="#334155" />
        <rect x="74" y="51" width="60" height="5" rx="2.5" fill="var(--accent-bright)" />
      </g>

      {/* Upgraded OPC Drum snapping up */}
      <g className="ct-snap-bottom">
        <rect x="64" y="70" width="112" height="16" rx="8" fill="var(--accent)" />
        <rect x="72" y="74" width="96" height="3" rx="1.5" fill="var(--accent-text)" opacity="0.8" />
        {/* Smart gold chip */}
        <rect x="164" y="68" width="14" height="14" rx="2.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
      </g>

      {/* 2.5x Life badge */}
      <g transform="translate(174 22)" className="ct-badge-pop">
        <rect x="-26" y="-12" width="52" height="22" rx="11" fill="var(--accent)" />
        <text x="0" y="2.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">
          2.5× LIFE
        </text>
      </g>
    </svg>
  );
}

export default function CartridgeTestingProcess() {
  return (
    <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 sm:p-10">
      <style>{`
        @keyframes ctGlide {
          0%   { transform: translateX(-16px); opacity: 0; }
          18%  { opacity: 1; }
          75%  { transform: translateX(108px); opacity: 1; }
          100% { transform: translateX(124px); opacity: 0; }
        }
        @keyframes ctTrack {
          from { stroke-dashoffset: 24; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes ctPulseRing {
          0%, 100% { transform: scale(0.92); opacity: 0.16; }
          50%      { transform: scale(1.18); opacity: 0.34; }
        }
        @keyframes ctLift {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes ctInspect {
          0%, 100% { transform: translate(-22px, 4px); }
          45%, 60% { transform: translate(0px, -4px); }
          85%      { transform: translate(20px, 4px); }
        }
        @keyframes ctSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes ctScanX {
          0%, 100% { transform: translateX(0px); opacity: 0.85; }
          50%      { transform: translateX(124px); opacity: 1; }
        }
        @keyframes ctSheet {
          0%, 100% { transform: translateY(4px); }
          50%      { transform: translateY(-3px); }
        }
        @keyframes ctSnapTop {
          0%, 100% { transform: translateY(-7px); }
          40%, 70% { transform: translateY(2px); }
        }
        @keyframes ctSnapBottom {
          0%, 100% { transform: translateY(7px); }
          40%, 70% { transform: translateY(-2px); }
        }
        @keyframes ctBadgePop {
          0%, 100% { transform: translate(174px, 22px) scale(0.96); }
          50%      { transform: translate(174px, 22px) scale(1.06); }
        }

        .ct-track      { animation: ctTrack 1.2s linear infinite; }
        .ct-glide-1    { animation: ctGlide 3.2s ease-in-out infinite; }
        .ct-glide-2    { animation: ctGlide 3.2s ease-in-out 1.6s infinite; }
        .ct-pulse-ring { transform-box: fill-box; transform-origin: center; animation: ctPulseRing 2.6s ease-in-out infinite; }
        .ct-lift       { animation: ctLift 3s ease-in-out infinite; }
        .ct-inspect    { animation: ctInspect 4.2s ease-in-out infinite; }
        .ct-spin       { transform-box: fill-box; transform-origin: center; animation: ctSpin 4s linear infinite; }
        .ct-scan-x     { animation: ctScanX 2.8s ease-in-out infinite; }
        .ct-sheet      { animation: ctSheet 2.8s ease-in-out infinite; }
        .ct-snap-top   { animation: ctSnapTop 3.2s ease-in-out infinite; }
        .ct-snap-bottom{ animation: ctSnapBottom 3.2s ease-in-out infinite; }
        .ct-badge-pop  { transform-box: fill-box; transform-origin: center; animation: ctBadgePop 2.4s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .ct-track, .ct-glide-1, .ct-glide-2, .ct-pulse-ring,
          .ct-lift, .ct-inspect, .ct-spin, .ct-scan-x,
          .ct-sheet, .ct-snap-top, .ct-snap-bottom, .ct-badge-pop {
            animation: none !important;
          }
        }
      `}</style>

      <div className="text-center max-w-3xl mx-auto mb-8">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Our 4-Step Cartridge Testing Process (Up to 2.5x Longer Life)
        </h3>
        <p className="text-sm sm:text-base text-gray-600">
          Every cartridge is inspected and rebuilt in our Vadodara facility before it reaches your printer.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {testingSteps.map((item) => (
          <div
            key={item.step}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm flex flex-col min-w-0"
          >
            {/* Self-contained stage animation fitted inside the card */}
            <div className="h-24 sm:h-36 w-full border-b border-green-100 bg-green-50/40 overflow-hidden">
              {item.stage === "collection" && <CollectionStageArt />}
              {item.stage === "handpick" && <HandpickStageArt />}
              {item.stage === "testing" && <TestingStageArt />}
              {item.stage === "upgrade" && <UpgradeStageArt />}
            </div>

            <div className="p-3 sm:p-5 flex-1">
              <span className="inline-block text-[10px] sm:text-xs font-bold text-green-700 bg-green-50 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md mb-2 sm:mb-3">
                STEP {item.step}
              </span>
              <h4 className="text-xs sm:text-base font-bold text-gray-900 mb-1 sm:mb-2 leading-snug">{item.title}</h4>
              <p className="text-[11px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
