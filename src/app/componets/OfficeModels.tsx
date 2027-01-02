import styles from "./CartridgeModel.module.css";

function Screen() {
  return (
    <g>
      <rect width="145" height="87" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
      <rect x="5" y="5" width="135" height="74" rx="2" fill="url(#office-screen)" />
      <path fill="#bae6fd" d="M5 64Q40 4 87 42T140 21V79H5Z" />
      <path fill="#38bdf8" d="M5 72Q33 29 77 55T140 34V79H5Z" />
      <path fill="#1d4ed8" d="M5 76Q39 49 79 68T140 50V79H5Z" />
      <circle cx="72" cy="83" r="1.4" fill="#a6e2ff" />
    </g>
  );
}

function PrinterBody({ finish = "printer-shell" }: { finish?: string }) {
  return (
    <g>
      {/* Side & top isometric depth */}
      <path fill="#64748b" d="M0 0l23-17h149v78l-23 17H0z" />
      <path fill="#e2e8f0" d="M0 0l23-17h149L149 0z" />
      {/* Front molded polymer chassis */}
      <rect width="149" height="78" rx="4" fill={`url(#${finish})`} stroke="#cbd5e1" strokeWidth="0.7" />
      {/* Recessed output catch bin */}
      <rect x="9" y="8" width="131" height="38" rx="3" fill="#1e293b" />
      <path fill="#0b1220" d="M16 15h82v22H16z" />
      {/* Paper exit ramp & stopper */}
      <path fill="#64748b" d="M16 37l9-8h73v8z" />
      <path stroke="#94a3b8" strokeWidth="1" d="M25 29h71" />
      {/* Backlit control LCD panel & keypad */}
      <rect x="104" y="13" width="30" height="27" rx="2.5" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
      <rect x="107" y="16" width="24" height="11" rx="1.5" fill="#38bdf8" />
      <path stroke="#082f49" strokeWidth="1.6" d="M110 20h14m-14 3.5h9" />
      {/* Status LED + keypad dots */}
      <circle cx="110" cy="34" r="2.2" fill="var(--accent-bright, #1fa947)" />
      {[117, 123, 129].map((x) => (
        <circle key={x} cx={x} cy="34" r="1.5" fill="#94a3b8" />
      ))}
      {/* Lower cassette bezel */}
      <rect x="7" y="53" width="135" height="19" rx="2" fill="none" stroke="#64748b" strokeWidth="1.5" />
      <rect x="52" y="56" width="45" height="5" rx="2.5" fill="#334155" />
      {/* Side ventilation louvers */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M154 ${24 + i * 4.2}l13-9`} stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Finish({ id }: { id: string }) {
  return (
    <linearGradient id={id} x2="0.25" y2="1">
      <stop stopColor="#ffffff" />
      <stop offset=".52" stopColor="#e2e8f0" />
      <stop offset="1" stopColor="#94a3b8" />
    </linearGradient>
  );
}

export function Equipment() {
  return (
    <g>
      <defs>
        <Finish id="printer-shell" />
        <linearGradient id="office-screen" x2="1" y2="1">
          <stop stopColor="#b6edff" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <g className={styles.desktop}>
        <g transform="translate(16 13) skewY(4)">
          <path fill="#64748b" d="M64 80h18v27l21 7H41l23-7z" />
          <path fill="#cbd5e1" d="M65 94h14v13H65zM45 111h53l5 3H41z" />
          <Screen />
        </g>
      </g>
      <g className={styles.copier}>
        <g transform="translate(225 26) skewY(-5) scale(.72)">
          <path fill="#64748b" d="M0 65h172v74l-23 17H0z" />
          <rect y="66" width="149" height="90" fill="#dbe3ed" />
          {[80, 115].map((y) => (
            <g key={y}>
              <rect x="4" y={y} width="140" height="32" rx="3" fill="#f1f5f9" stroke="#8294a9" />
              <rect x="53" y={y + 2} width="39" height="6" rx="2" fill="#435366" />
            </g>
          ))}
          <PrinterBody />
          <path fill="#334155" d="M0-9l25-17h147v9L148 0H0z" />
          <path fill="#f8fafc" d="M0-9l25-17h147L148-9z" />
        </g>
      </g>
      <g className={styles.laptop}>
        <g transform="translate(48 111) skewY(4) scale(.77)">
          <Screen />
          <path fill="#64748b" d="M0 86h145l-32 28H-32v-6z" />
          <path fill="#cbd5e1" d="M0 86h145l-32 24H-32z" />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${5 - i * 6} ${90 + i * 4}h124`}
              stroke="#1e293b"
              strokeWidth="3"
              strokeDasharray="7 1"
            />
          ))}
          <path fill="#94a3b8" d="M42 101h34l-9 7H33z" />
        </g>
      </g>
      <g className={styles.printer}>
        <g transform="translate(190 146) skewY(-5) scale(.8)">
          <PrinterBody />
          <path fill="white" stroke="#94a3b8" d="M21 28h72L74 50H2z" />
          <path stroke="#16803c" strokeWidth="3" d="M26 33h40" />
          <path stroke="#94a3b8" strokeWidth="2" d="M22 38h55m-59 5h48" />
        </g>
      </g>
    </g>
  );
}

export function Maintenance() {
  return (
    <g>
      <defs>
        <Finish id="service-shell" />
        <linearGradient id="service-roller" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="35%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#090f1a" />
        </linearGradient>
        <linearGradient id="fuser-silicone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="32%" stopColor="#fb923c" />
          <stop offset="55%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
        <linearGradient id="fuser-ptfe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="35%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="scanner-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="48%" stopColor="#1e293b" />
          <stop offset="52%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Main Isometric Laser Printer Dissection */}
      <g transform="translate(106 112) skewY(-6)">
        {/* Subtle CAD alignment guide lines (shown when expanded) */}
        <g className={styles.guides} stroke="#16803c" strokeWidth="1" strokeDasharray="3 3" fill="none">
          <line x1="12" y1="-58" x2="12" y2="66" />
          <line x1="142" y1="-58" x2="142" y2="66" />
          <line x1="-68" y1="22" x2="16" y2="22" />
        </g>

        {/* 2. Main Printer Chassis & Internal Toner/Laser Bay */}
        <PrinterBody finish="service-shell" />
        {/* Open top toner bay cavity with laser scanner window & cartridge rails */}
        <path fill="#0f172a" d="M10-3l16-12h132L142-3z" />
        <path fill="#1e293b" d="M18-4l12-9h112l-12 9z" />
        {/* Laser scanner glass slit */}
        <path stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.8" d="M44-9h68" />
        {/* Cartridge guide rails */}
        <path stroke="#64748b" strokeWidth="2" d="M24-4l10-8M124-4l10-8" />

        {/* 5. 250-Sheet Sliding Input Paper Cassette */}
        <g className={styles.tray}>
          <path fill="#334155" d="M7 63h135l-24 28H-17v-8z" />
          <path fill="#94a3b8" d="M7 63h135l-24 22H-17z" />
          {/* Adjustable blue paper side guides */}
          <path fill="#2563eb" d="M12 64h6l-18 17h-6zM129 64h6l-18 17h-6z" />
          {/* Paper ream stack */}
          <path fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" d="M19 63h108l-19 18H0z" />
          <path stroke="#e2e8f0" strokeWidth="1" d="M8 77h102M12 73h102" />
          {/* Cassette front handle face */}
          <path fill="url(#service-shell)" stroke="#94a3b8" strokeWidth="0.7" d="M-17 83h135v14H-17z" />
          <rect x="28" y="87" width="44" height="5" rx="2.5" fill="#334155" />
        </g>

        {/* 4. Pickup & Feed Roller Assembly */}
        <g className={styles.feed}>
          {/* Steel drive shaft */}
          <rect x="2" y="-27" width="160" height="6" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
          {/* End clutch gear */}
          <ellipse cx="161" cy="-24" rx="4.5" ry="9" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" strokeDasharray="2 1" />
          {/* Three ribbed D-shaped rubber pickup rollers */}
          {[18, 66, 114].map((x) => (
            <g key={x}>
              <rect x={x} y="-35" width="32" height="22" rx="5" fill="url(#service-roller)" />
              <path
                stroke="#020617"
                strokeWidth="1.8"
                d={`M${x + 6}-34v20m6.5-20v20m6.5-20v20m6.5-20v20`}
              />
              <path stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1" d={`M${x + 3}-31h26`} />
            </g>
          ))}
        </g>

        {/* 1. Flatbed Scanner & ADF Lid */}
        <g className={styles.lid}>
          <path fill="#475569" d="M0-62h149l23-17v15l-23 17H0z" />
          <path fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.8" d="M0-62l23-17h149l-23 17z" />
          {/* Recessed flatbed glass platen */}
          <path fill="url(#scanner-glass)" d="M16-64l17-12h116l-17 12z" />
          {/* Optical CCD scan bar carriage */}
          <path stroke="#10b981" strokeWidth="2.4" d="M56-64l17-12" />
          <path stroke="#a7f3d0" strokeWidth="0.9" d="M56-64l17-12" />
          {/* Front lid edge & accent strip */}
          <path fill="#e2e8f0" d="M0-62h149v10H0z" />
          <rect x="108" y="-59" width="30" height="3.5" rx="1.5" fill="var(--accent, #16803c)" />
        </g>

        {/* 3. Fuser Unit (Heat & Silicone Pressure Rollers) — slides out left when dissected */}
        <g className={styles.fuser}>
          <g transform="translate(-86 8)">
            {/* Black heat-resistant fuser housing frame */}
            <path fill="#1e293b" stroke="#475569" strokeWidth="0.8" d="M0 0h66l10-8v38l-10 8H0z" />
            <path fill="#334155" d="M0 0l10-8h66L66 0z" />
            {/* Upper dark PTFE heating sleeve */}
            <rect x="6" y="5" width="52" height="11" rx="4" fill="url(#fuser-ptfe)" />
            <path stroke="#e2e8f0" strokeOpacity="0.6" strokeWidth="1" d="M10 8.5h44" />
            {/* Lower orange-red silicone pressure roller */}
            <rect x="6" y="18" width="52" height="12" rx="4.5" fill="url(#fuser-silicone)" />
            <path stroke="#fed7aa" strokeOpacity="0.7" strokeWidth="1.2" d="M10 21.5h44" />
            {/* Nylon fuser drive gear & thermistor clip */}
            <ellipse cx="64" cy="18" rx="5" ry="11" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" strokeDasharray="2 1" />
            <rect x="24" y="-3" width="16" height="4" rx="1" fill="#f59e0b" />
          </g>
        </g>
      </g>
    </g>
  );
}
