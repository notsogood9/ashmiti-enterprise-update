"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Check } from "lucide-react";
import { business } from "@/lib/business";

const BENEFITS = [
  "Free consultation — no obligation",
  "Flexible rental and payment plans",
  "Quick installation and setup",
  "Reliable ongoing support",
];

export default function CTA() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-[#f8f9f8] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base font-medium text-emerald-700 mb-3">
                Free consultation · Vadodara &amp; Gujarat
              </p>

              <h2 className="font-heading font-normal text-gray-950 mb-4">
                Request a quote for your office
              </h2>

              <p className="text-base sm:text-lg text-gray-600 mb-6 max-w-2xl leading-relaxed">
                Tell us your location and the equipment you need. For a printer quote, include your monthly page count and whether you print in colour.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {BENEFITS.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm sm:text-base text-gray-700">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16803c] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#136c33] transition-colors min-h-11"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={business.ctaPhoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3.5 text-[15px] font-medium text-gray-900 hover:border-gray-900 transition-colors min-h-11"
                >
                  <Phone className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                <span>Business Printing Support</span>
                <span aria-hidden="true">·</span>
                <span>Serving businesses since 2002</span>
              </div>
            </div>

            {/* Right: Clean framed 3:2 visual */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
                <Image
                  src="/hero2.webp"
                  alt="Ashmiti Enterprise printing and IT technology solutions"
                  fill
                  loading="eager"
                  decoding="async"
                  sizes="(max-width: 1280px) 42vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
