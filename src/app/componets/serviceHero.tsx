"use client";

import React from "react";
import Link from "next/link";

export default function ServiceHero() {
  return (
    <section className="bg-white pt-20 pb-4 sm:pt-28 sm:pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">Solutions</span>
        </nav>

        <div className="max-w-3xl">
          <p className="hidden sm:block text-xs sm:text-sm font-medium text-emerald-700 mb-3">
            Printing &amp; IT Infrastructure · Vadodara
          </p>
          <h1 className="font-heading font-normal text-gray-950 mb-1.5 sm:mb-4">
            Complete IT and printing solutions for your business
          </h1>
          <p className="text-sm sm:text-lg text-gray-600 leading-relaxed mb-0 sm:mb-3">
            Explore Ashmiti’s portfolio across remanufactured toner cartridges, commercial printers, IT hardware rentals, and managed maintenance contracts.
          </p>
          <p className="hidden sm:block text-sm text-gray-500">
            Based in Vadodara. Ask about model availability, delivery, and the right service plan for your location.
          </p>
        </div>
      </div>
    </section>
  );
}
