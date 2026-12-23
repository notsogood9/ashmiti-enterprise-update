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
  { name: "ONGC", category: "Oil & Gas PSU", logo: "/clients/ongc.svg" },
  { name: "GAIL", category: "Natural Gas PSU", logo: "/clients/gail.svg" },
  { name: "Indian Oil", category: "Oil & Gas PSU", logo: "/clients/iocl.gif" },
  { name: "Essar", category: "Energy & Infrastructure", logo: "/clients/essar.svg" },
  { name: "ITC Limited", category: "Conglomerate", logo: "/clients/itc.svg" },
  { name: "IDMC Limited", category: "Engineering & Dairy Tech", logo: "/clients/idmc.png" },
];

const moreClients: ClientItem[] = [
  { name: "EPFO", category: "Government Organisation", logo: "/clients/epfo.png" },
  { name: "AMI", category: "Manufacturing", logo: "/clients/ami.png" },
];

export default function ClienteleSection() {
  const [showMore, setShowMore] = useState(false);
  const visibleClients = showMore
    ? [...featuredClients, ...moreClients]
    : featuredClients;

  return (
    <section className="py-14 sm:py-20 bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-4">
            Our Clientele
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Trusted by Leading Enterprises &amp; PSUs
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Serving major corporations, industrial plants, retail chains, and public-sector organisations with dependable printing and IT support.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-5">
          {visibleClients.map((client) => (
            <div
              key={client.name}
              className="group bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-3 sm:p-5 flex flex-col items-center justify-center text-center shadow-sm hover:border-green-400 hover:shadow-md transition-all min-w-0"
            >
              <div className="relative w-full h-12 sm:h-20 mb-2 sm:mb-3">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="(max-width: 640px) 30vw, (max-width: 1024px) 28vw, 220px"
                  className="object-contain p-0.5 sm:p-1 group-hover:scale-105 transition-transform duration-300"
                  unoptimized={client.logo.endsWith(".gif")}
                />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">
                {client.name}
              </h3>
              <span className="hidden sm:inline-block mt-1 text-xs text-gray-500">
                {client.category}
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
