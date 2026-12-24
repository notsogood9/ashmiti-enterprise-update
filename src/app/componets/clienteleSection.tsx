"use client";

import React, { useState } from "react";
import Image from "next/image";

type ClientItem = {
  name: string;
  category: string;
  logo: string;
};

const featuredClients: ClientItem[] = [
  { name: "DMart", category: "Retail", logo: "/clients/dmart.jpg" },
  { name: "L&T", category: "Engineering & Infrastructure", logo: "/clients/OIP.webp" },
  { name: "Sisecam", category: "Glass & Manufacturing", logo: "/clients/SISE.IS_BIG.png" },
  { name: "Torrent Power", category: "Energy & Utilities", logo: "/clients/torrent.png" },
  { name: "Diamond Power", category: "Power & Infrastructure", logo: "/clients/diamond-power.png" },
  { name: "ONGC", category: "Oil & Gas PSU", logo: "/clients/ongc.svg" },
  { name: "GAIL", category: "Natural Gas PSU", logo: "/clients/gail.svg" },
  { name: "Indian Oil", category: "Oil & Gas PSU", logo: "/clients/iocl.gif" },
  { name: "Essar", category: "Energy & Infrastructure", logo: "/clients/essar.svg" },
  { name: "ITC Limited", category: "Conglomerate", logo: "/clients/itc.svg" },
  { name: "IDMC Limited", category: "Engineering & Dairy Tech", logo: "/clients/idmc.png" },
  { name: "St. Kabir School", category: "Education", logo: "/clients/st-kabir.png" },
  { name: "Reliance Foundation Schools", category: "Education", logo: "/clients/reliance-foundation-school.png" },
  { name: "Collabera India", category: "IT & Consulting", logo: "/clients/collabera.png" },
  { name: "Income Tax Dept. of India", category: "Government of India", logo: "/clients/income-tax.png" },
  { name: "EPFO", category: "Government Organisation", logo: "/clients/epfo.png" },
  { name: "The Fern Hotels", category: "Hospitality", logo: "/clients/fern-hotels.svg" },
  { name: "Lemon Tree Hotels", category: "Hospitality", logo: "/clients/lemon-tree.png" },
];

const moreClients: ClientItem[] = [
  { name: "AMI", category: "Manufacturing", logo: "/clients/ami.png" },
];

export default function ClienteleSection() {
  const [showMore, setShowMore] = useState(false);
  const visibleClients = showMore
    ? [...featuredClients, ...moreClients]
    : featuredClients;

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
            Our Clientele
          </p>
          <h2 className="font-heading font-normal text-gray-950 mb-3">
            Trusted by leading enterprises and PSUs
          </h2>
          <p className="text-gray-600">
            Serving major corporations, industrial plants, retail chains, and public-sector organisations with dependable printing and IT support.
          </p>
        </div>

        {/* Client Logos Grid (uniform logo-first presentation with subtle, consistent labels) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-7 sm:gap-x-8 sm:gap-y-10">
          {visibleClients.map((client) => (
            <div
              key={client.name}
              className="group flex flex-col items-center justify-center text-center min-w-0 px-1"
            >
              <div className="client-logo-box w-full h-16 sm:h-[72px] mb-2 rounded-lg p-2.5 sm:p-3">
                <div className="relative h-full w-full">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 180px"
                    className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                    unoptimized={client.logo.endsWith(".gif")}
                  />
                </div>
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-gray-600 leading-tight truncate max-w-full">
                {client.name}
              </span>
            </div>
          ))}
        </div>

        {/* View More Toggle */}
        <div className="mt-8 sm:mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors cursor-pointer"
          >
            {showMore ? "View Less" : "View More"}
            <svg
              className={`w-4 h-4 transition-transform ${showMore ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {showMore && (
            <p className="mt-4 text-xs sm:text-sm text-gray-600">
              And many more corporate offices, GIDC units, hospitals, and educational institutions across Gujarat &amp; India.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
