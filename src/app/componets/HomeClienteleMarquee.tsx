import Image from "next/image";

const clienteleLogos = [
  { name: "DMart", logo: "/clients/dmart.jpg" },
  { name: "L&T", logo: "/clients/OIP.webp" },
  { name: "Sisecam", logo: "/clients/SISE.IS_BIG.png" },
  { name: "Torrent Power", logo: "/clients/torrent.png" },
  { name: "ONGC", logo: "/clients/ongc.svg" },
  { name: "GAIL", logo: "/clients/gail.svg" },
  { name: "Indian Oil", logo: "/clients/iocl.gif" },
  { name: "Essar", logo: "/clients/essar.svg" },
  { name: "ITC Limited", logo: "/clients/itc.svg" },
  { name: "IDMC Limited", logo: "/clients/idmc.png" },
  { name: "St. Kabir School", logo: "/clients/st-kabir.png" },
  { name: "Reliance Foundation Schools", logo: "/clients/reliance-foundation-school.png" },
  { name: "Collabera India", logo: "/clients/collabera.png" },
  { name: "Income Tax Dept. of India", logo: "/clients/income-tax.png" },
  { name: "EPFO", logo: "/clients/epfo.png" },
  { name: "The Fern Hotels", logo: "/clients/fern-hotels.svg" },
  { name: "Lemon Tree Hotels", logo: "/clients/lemon-tree.png" },
];

export default function HomeClienteleMarquee() {
  return (
    <section
      aria-labelledby="home-clientele-heading"
      className="py-10 sm:py-14 bg-white overflow-hidden"
    >
      <style>{`
        @keyframes clienteleScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .clientele-track {
          display: flex;
          width: max-content;
          animation: clienteleScroll 42s linear infinite;
        }
        .clientele-marquee:hover .clientele-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .clientele-track {
            animation: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mb-8">
        <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-2">
          Our Clientele
        </p>
        <h2
          id="home-clientele-heading"
          className="font-heading font-normal text-gray-950"
        >
          Trusted by leading enterprises and PSUs
        </h2>
      </div>

      <div className="clientele-marquee relative w-full overflow-hidden">
        {/* Subtle edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="clientele-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            >
              {clienteleLogos.map((client) => (
                <div
                  key={`${dup}-${client.name}`}
                  className="flex flex-col items-center justify-center px-2 py-1 min-w-[104px] sm:min-w-[132px]"
                >
                  <div className="client-logo-box h-14 sm:h-16 w-28 sm:w-32 rounded-lg p-2.5 sm:p-3">
                    <div className="relative h-full w-full">
                      <Image
                        src={client.logo}
                        alt={dup === 0 ? `${client.name} logo` : ""}
                        fill
                        sizes="112px"
                        className="object-contain mix-blend-multiply"
                        unoptimized={client.logo.endsWith(".gif")}
                      />
                    </div>
                  </div>
                  <span className="mt-2 text-[11px] sm:text-xs font-medium text-gray-600 whitespace-nowrap">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
