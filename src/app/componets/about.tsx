"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutUs() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              Ashmiti Enterprise · Since 2002
            </p>
            <h2 className="font-heading font-normal text-gray-950 mb-4">
              Why we remanufacture toner cartridges
            </h2>
            <div className="space-y-3 text-gray-600">
              <p>
                Our founder, Ramnath Mishra, saw that some cartridges stopped working after just a few refills. Replacing them drove up printing costs for local offices.
              </p>
              <p>
                Remanufacturing gives those cartridges a second life. We replace worn parts and replenish the toner so the cartridge can be used again.
              </p>
              <p>
                Our Vadodara team can help you check compatibility and estimate how many pages a replacement cartridge will print.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/aboutus"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 bg-[#16803c] text-white rounded-lg text-[15px] font-medium hover:bg-[#136c33] transition-colors"
              >
                <span>Read the full story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-3 min-h-11 border border-gray-300 text-gray-900 rounded-lg text-[15px] font-medium hover:border-gray-900 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
              <Image
                src="/owern.webp"
                alt="Ashmiti Enterprise toner cartridge remanufacturing and office printing team in Vadodara"
                fill
                loading="eager"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
