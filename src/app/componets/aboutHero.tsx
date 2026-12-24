"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import SocialLinks from "./SocialLinks";

export default function AboutHero() {
  return (
    <section className="bg-white pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-emerald-700 transition-colors">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">About Us</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-8 sm:mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              Ashmiti Enterprise · Since 2002
            </p>
            <h1 className="font-heading font-normal text-gray-950 mb-4">
              Your infrastructure. Our responsibility.
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
              Ashmiti Enterprise has evolved from a printing cost-solution provider into a comprehensive IT infrastructure partner, bridging{" "}
              <strong className="font-medium text-gray-900">operational efficiency</strong> and{" "}
              <strong className="font-medium text-gray-900">sustainable practices</strong> for enterprise clients.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#16803c] px-5 py-3 text-[15px] font-medium text-white hover:bg-[#136c33] transition-colors min-h-11"
            >
              Contact Us
            </Link>
            <Link
              href="/services#our-offerings"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3 text-[15px] font-medium text-gray-900 hover:border-gray-900 transition-colors min-h-11"
            >
              Our Services
            </Link>
          </div>
        </div>

        {/* 2:1 Editorial Photograph */}
        <div className="relative w-full aspect-[2/1] rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
          <Image
            src="/aboutImages/about-hero-equipment.jpg"
            alt="Enterprise laser printer, remanufactured toner cartridges, laptop and desktop workstation at Ashmiti Enterprise"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 flex flex-wrap items-center justify-between gap-3 text-white">
            <span className="text-xs sm:text-sm font-medium text-white/95">
              Printing &amp; IT — equipment, remanufactured cartridges, and on-site service in Vadodara.
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <span className="text-xs font-medium text-gray-500">Connect with us</span>
          <SocialLinks variant="light" />
        </div>
      </div>
    </section>
  );
}
