import styles from "./CartridgeModel.module.css";

export default function CartridgeModel() {
  return (
    <>
      <defs>
        {/* Matte ABS polymer housing gradients */}
        <linearGradient id="toner-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b5a6e" />
          <stop offset="22%" stopColor="#283445" />
          <stop offset="72%" stopColor="#17202e" />
          <stop offset="100%" stopColor="#0c121b" />
        </linearGradient>
        <linearGradient id="toner-shell-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="55%" stopColor="#475569" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        {/* Photoreceptive OPC imaging drum */}
        <linearGradient id="toner-drum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="18%" stopColor="#0d9488" />
          <stop offset="34%" stopColor="#99f6e4" />
          <stop offset="46%" stopColor="#14b8a6" />
          <stop offset="76%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#042f2e" />
        </linearGradient>
        {/* Brushed steel / aluminum roller & blade */}
        <linearGradient id="toner-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="28%" stopColor="#f1f5f9" />
          <stop offset="52%" stopColor="#cbd5e1" />
          <stop offset="78%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        {/* Magnetic developer sleeve */}
        <linearGradient id="toner-dev" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="30%" stopColor="#64748b" />
          <stop offset="48%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        {/* Polyurethane metering / wiper blade lip */}
        <linearGradient id="toner-poly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        {/* Gold IC chip contact pads */}
        <linearGradient id="toner-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <radialGradient id="toner-shadow">
          <stop stopColor="#0f172a" stopOpacity=".24" />
          <stop offset="1" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(0 30) skewY(-9)">
        <ellipse cx="180" cy="154" rx="154" ry="20" fill="url(#toner-shadow)" className={styles.shadow} />

        {/* Subtle CAD explosion guide axes (shown when dissected) */}
        <g className={styles.guides} stroke="#16803c" strokeWidth="1" strokeDasharray="3 3" fill="none">
          <line x1="92" y1="30" x2="92" y2="176" />
          <line x1="274" y1="30" x2="274" y2="176" />
          <line x1="26" y1="108" x2="342" y2="108" />
        </g>

        {/* 7. Right Smart IC Chip End Cap */}
        <g className={styles.right}>
          <path fill="#0f1724" d="M279 60h18l23 16v64h-24l-17-14z" />
          <path fill="url(#toner-shell-top)" d="M279 60h18l23 16h-24z" />
          <path fill="#253142" stroke="#475569" strokeWidth="0.7" d="M296 76h24v64h-24z" />
          {/* Molded alignment boss & rib */}
          <path fill="#1e293b" d="M300 79h16v4h-16z" />
          {/* Smart IC Chip PCB with 4 gold contacts */}
          <rect x="299" y="86" width="17" height="22" rx="2" fill="#065f46" stroke="#10b981" strokeWidth="0.8" />
          {[301.5, 305.5, 309.5, 313].map((x) => (
            <rect key={x} x={x} y="90" width="2.4" height="11" rx="0.6" fill="url(#toner-gold)" />
          ))}
          <path stroke="#34d399" strokeWidth="0.6" d="M301 104h13" />
          {/* Bearing hub & recessed screw */}
          <circle cx="308" cy="124" r="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.2" />
          <circle cx="308" cy="124" r="4" fill="url(#toner-metal)" />
          <circle cx="308" cy="124" r="1.4" fill="#1e293b" />
        </g>

        {/* 5. Waste Toner Housing (Lower Cavity) */}
        <g className={styles.base}>
          <path fill="#334155" d="M61 114h215l23 14H83z" />
          <path fill="#0c1320" d="M61 114l22 14v22l-22-17z" />
          {/* Internal waste chamber cavity */}
          <path fill="#090f19" d="M88 117h182l13 8H97z" />
          <path fill="url(#toner-shell)" d="M83 126h216v19h-13v5H94v-4H83z" />
          {/* Recovery film strip */}
          <path stroke="#94a3b8" strokeWidth="1.2" d="M87 127h208" />
          <path stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1" d="M90 125h200" />
          {/* Molded structural cooling/rigidity fins */}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} stroke="#0b111d" strokeWidth="2.8" d={`M${99 + i * 11.5} 131v11`} />
          ))}
        </g>

        {/* 4. Photoreceptive OPC Imaging Drum */}
        <g className={styles.drum}>
          {/* Steel axle shaft */}
          <rect x="55" y="111.5" width="254" height="4.5" rx="2" fill="url(#toner-metal)" />
          {/* Anodized OPC cylinder */}
          <rect x="78" y="102" width="210" height="23" rx="3.5" fill="url(#toner-drum)" />
          {/* Specular optical sheen line */}
          <path stroke="#ccfbf1" strokeOpacity=".85" strokeWidth="1.6" d="M84 109h198" />
          <path stroke="#042f2e" strokeOpacity=".55" strokeWidth="1" d="M84 122h198" />
          {/* End flanges */}
          {[76, 286].map((x) => (
            <rect key={x} x={x} y="101" width="8" height="25" rx="1.8" fill="url(#toner-shell)" />
          ))}
          {/* Helical drive gear on left end */}
          <ellipse cx="75" cy="113.5" rx="8.5" ry="12.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.6" strokeDasharray="2.5 1.3" />
          <ellipse cx="75" cy="113.5" rx="4.2" ry="6.2" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.8" />
          {/* Brass grounding contact on right end */}
          <ellipse cx="294" cy="113.5" rx="3" ry="5" fill="url(#toner-gold)" />
        </g>

        {/* 3. Doctor & Wiper Blade Assembly */}
        <g className={styles.blade}>
          {/* Stamped steel bracket */}
          <path fill="url(#toner-metal)" d="M75 89h210l8 5.5v6.5H83l-8-5z" />
          {/* Precision polyurethane metering lip */}
          <path fill="url(#toner-poly)" d="M83 98.5h210v3H83z" />
          <path stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" d="M83 94.5h209" />
          {/* Mounting screws with cross slots */}
          {[93, 188, 281].map((x) => (
            <g key={x}>
              <circle cx={x} cy="93.5" r="2.4" fill="#334155" stroke="#cbd5e1" strokeWidth="0.6" />
              <path stroke="#94a3b8" strokeWidth="0.7" d={`M${x - 1.2} 93.5h2.4M${x} 92.3v2.4`} />
            </g>
          ))}
        </g>

        {/* 2. Magnetic Developer Roller & PCR */}
        <g className={styles.roller}>
          <rect x="56" y="88" width="244" height="4.5" rx="2" fill="url(#toner-metal)" />
          <rect x="71" y="82.5" width="213" height="15" rx="5" fill="url(#toner-dev)" />
          {/* Metallic sleeve specular reflection */}
          <path stroke="#cbd5e1" strokeOpacity="0.65" strokeWidth="1.2" d="M78 86.5h200" />
          {/* White nylon spacer collars */}
          {[73, 279].map((x) => (
            <rect key={x} x={x} y="82" width="4.5" height="16" rx="1" fill="#e2e8f0" />
          ))}
          <ellipse cx="71.5" cy="90" rx="4.5" ry="7.2" fill="#475569" stroke="#94a3b8" strokeWidth="0.8" />
        </g>

        {/* 1. Molded Toner Hopper Assembly */}
        <g className={styles.hopper}>
          <path fill="#15202e" d="M58 61h217l24 17v35H80l-22-16z" />
          <path fill="url(#toner-shell-top)" d="M58 61h217l24 17H80z" />
          <path fill="url(#toner-shell)" d="M80 78h219v35H80z" />
          {/* Recessed front channel */}
          <path fill="#0f1826" d="M87 84h202v22H87z" />
          <path stroke="#94a3b8" strokeOpacity="0.6" d="M80 78h218M68 65h199" />
          {/* Structural ABS ribs */}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} stroke="#2c3a4e" strokeWidth="3.5" d={`M${94 + i * 12} 86v18`} />
          ))}
          {/* Top grip handle */}
          <path fill="#1e293b" fillRule="evenodd" d="M124 72V53h92l10 7v12z M137 71h74V60h-74z" />
          <path fill="#64748b" d="M124 53l-6-4.5h91l7 4.5z" />
          {/* Fill port cap on top-left */}
          <ellipse cx="96" cy="67" rx="9" ry="4" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          {/* Pull-seal tab on right side */}
          <path fill="#f59e0b" d="M277 65h12l4 3h-12z" />
          {/* Technical model label & barcode */}
          <rect x="136" y="83" width="96" height="24" rx="2" fill="#f8fafc" />
          <rect x="136" y="83" width="9" height="24" rx="1" fill="var(--accent, #16803c)" />
          <text x="150" y="93.5" fontSize="7.5" fontWeight="700" fill="#0f172a" letterSpacing="0.4">
            LASER TONER
          </text>
          <text x="150" y="102" fontSize="5.8" fontWeight="600" fill="#475569">
            OPC · 2.5x TESTED
          </text>
          <path stroke="#1e293b" strokeWidth="11" strokeDasharray="1.2 1.8 2 1 1 2 1.5 1" d="M204 95h22" />
        </g>

        {/* 6. Left Drive Gear End Cap */}
        <g className={styles.left}>
          <path fill="#0f1724" d="M43 61h22l21 17v61H64l-21-17z" />
          <path fill="url(#toner-shell-top)" d="M43 61h22l21 17H64z" />
          <path fill="url(#toner-shell)" stroke="#475569" strokeWidth="0.6" d="M64 78h22v61H64z" />
          {/* Meshed spur gear train */}
          <ellipse cx="53" cy="102" rx="14" ry="19" fill="#1e293b" stroke="#64748b" strokeWidth="3.5" strokeDasharray="3.5 2" />
          <ellipse cx="53" cy="102" rx="8.5" ry="11.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
          <ellipse cx="53" cy="102" rx="3.8" ry="5" fill="url(#toner-metal)" />
          {/* Secondary idler gear */}
          <ellipse cx="55" cy="126" rx="7" ry="9" fill="#334155" stroke="#94a3b8" strokeWidth="2" strokeDasharray="2.5 1.5" />
          <ellipse cx="55" cy="126" rx="2.5" ry="3.2" fill="#cbd5e1" />
          {/* Torx screw bosses */}
          {[87, 130].map((y) => (
            <g key={y}>
              <circle cx="75" cy={y} r="3.2" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.8" />
              <circle cx="75" cy={y} r="1.2" fill="#cbd5e1" />
            </g>
          ))}
        </g>
      </g>
    </>
  );
}
