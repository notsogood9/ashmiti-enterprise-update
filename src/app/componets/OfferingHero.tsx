import React from "react";
import Link from "next/link";
import Image from "next/image";
import ServiceHeroCTA from "@/app/componets/serviceHeroCTA";

type Highlight = {
  label: string;
  detail: string;
};

type OfferingHeroProps = {
  breadcrumbLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  highlights: Highlight[];
};

export default function OfferingHero({
  breadcrumbLabel,
  badge,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  imageCaption,
  highlights,
}: OfferingHeroProps) {
  return (
    <section className="bg-gradient-to-br from-green-50/70 via-white to-emerald-50/40 pt-16 pb-10 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
          <span className="text-gray-300">/</span>
          <Link href="/services" className="hover:text-green-700 transition-colors">Our Offerings</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">{breadcrumbLabel}</span>
        </nav>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
              {badge}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-2.5">
              {title}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-green-800 mb-3">
              {subtitle}
            </p>
            <p className="text-base text-gray-700 leading-relaxed max-w-2xl">
              {description}
            </p>

            <ServiceHeroCTA />

            <p className="mt-3 text-xs sm:text-sm text-gray-600">
              Share your model, quantity, and location. Availability, charges, and service terms are confirmed in your quotation.
            </p>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative mx-auto w-full max-w-sm rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
              <div className="relative h-64 w-full bg-white p-4">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="384px"
                  className="object-contain p-4 mix-blend-multiply"
                  priority
                />
              </div>
              <div className="border-t border-gray-100 bg-green-50/60 px-4 py-2.5 text-center text-xs font-semibold text-green-900">
                {imageCaption}
              </div>
            </div>
          </div>
        </div>

        {/* Key Highlights Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white/90 px-4 py-3.5 shadow-xs"
            >
              <div className="text-sm font-bold text-gray-900">{item.label}</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-0.5">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
