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
    <section className="bg-white pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
          <span className="text-gray-300">/</span>
          <Link href="/services" className="hover:text-emerald-700 transition-colors">Our Offerings</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">{breadcrumbLabel}</span>
        </nav>

        {/* Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              {badge}
            </p>
            <h1 className="font-heading font-normal text-gray-950 mb-2.5">
              {title}
            </h1>
            <p className="font-heading font-normal text-xl sm:text-2xl text-emerald-800 mb-3 leading-snug">
              {subtitle}
            </p>
            <p className="text-base text-gray-600 leading-relaxed max-w-2xl">
              {description}
            </p>

            <ServiceHeroCTA />

            <p className="mt-3 text-xs sm:text-sm text-gray-500">
              Share your model, quantity, and location. Availability, charges, and service terms are confirmed in your quotation.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-gray-200 bg-[#f8f9f8]">
              <div className="product-stage relative aspect-[2/1] sm:aspect-[16/10] w-full">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-contain p-4 mix-blend-multiply"
                  priority
                />
              </div>
              <div className="border-t border-gray-200 bg-[#f8f9f8] px-4 py-2.5 text-center text-xs font-medium text-gray-700">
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
              className="rounded-xl border border-gray-200 bg-[#f8f9f8] px-5 py-4"
            >
              <div className="text-sm font-medium text-gray-950">{item.label}</div>
              <div className="text-sm text-gray-600 mt-1 leading-relaxed">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
