"use client";
import Image from "next/image";

import React, { useState, useEffect, useRef } from "react";
import { isLowSpecDevice } from "@/lib/device";

interface IndustriesProps {
  /** Tailwind color class used for controls (e.g. 'green-600', 'blue-500') */
  themeColor?: string;
}

export default function Industries({}: IndustriesProps) {
  const industries = [
    {
      title: "Retail & Supermarkets",
      img: "https://images.unsplash.com/photo-1561715276-a2d087060f1d?auto=format&fit=crop&w=800&q=75",
      description:
        "Smart printing systems designed for billing counters, POS stations, and inventory management.",
    },
    {
      title: "Oil & Gas Corporations",
      img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=75",
      description:
        "Printer and computer support for site offices and operations teams.",
    },
    {
      title: "Educational Institutions",
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=75",
      description:
        "Reliable and affordable printing solutions for schools, colleges, and universities.",
    },
    {
      title: "Hotels & Hospitality",
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=75",
      description:
        "Printing and IT support for reception desks, reservations and billing.",
    },
    {
      title: "Hospitals & Healthcare",
      img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=75",
      description:
        "Mission-critical printing solutions for labs, admissions, and medical records.",
    },
    {
      title: "Banks & Financial Services",
      img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=75",
      description:
        "Printing support for branch offices, account statements and customer forms.",
    },
  ];

  const totalItems = industries.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);
  const isInViewRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const isUserInteracting = useRef(false);
  const minSwipeDistance = 50; // px

  // 🔹 RESPONSIVE ITEMS PER VIEW
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2); // Tablet
      } else {
        setItemsPerView(3); // Desktop
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);

    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  // 🔹 AUTO SCROLL (only runs while visible in viewport, tab is active, and not low-spec)
  useEffect(() => {
    if (isLowSpecDevice() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    const interval = setInterval(() => {
      if (!isInViewRef.current || isUserInteracting.current || document.hidden) return;
      setCurrentIndex((prev) =>
        prev + 1 > totalItems - itemsPerView ? 0 : prev + 1
      );
    }, 5000);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [totalItems, itemsPerView]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + 1 > totalItems - itemsPerView ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? totalItems - itemsPerView : prev - 1
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isUserInteracting.current = true;
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    isUserInteracting.current = false;
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > minSwipeDistance) {
      if (delta > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-20 bg-white">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mb-8 sm:mb-10">
        <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
          Sector Experience
        </p>
        <h2 className="font-heading font-normal text-gray-950 mb-3">
          Industries we serve
        </h2>
        <p className="text-gray-600 max-w-2xl">
          From billing counters to school offices, each workplace has different printing needs.
        </p>
      </div>

      {/* SLIDER */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">
        <div
          className="overflow-hidden touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {industries.map((industry, index) => (
              <div
                key={index}
                className={`flex min-w-0 shrink-0 sm:px-3 ${
                  itemsPerView === 1
                    ? "w-full"
                    : itemsPerView === 2
                    ? "w-1/2"
                    : "w-1/3"
                }`}
              >
                <article className="w-full bg-[#f8f9f8] rounded-2xl overflow-hidden border border-gray-200 transition-colors hover:border-emerald-600/50">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-gray-100">
                    <Image
                      fill
                      loading="eager"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      src={industry.img}
                      alt={industry.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-gray-950 mb-2">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* NAV BUTTONS */}
        <button
          type="button"
          onClick={prevSlide}
          className="flex items-center justify-center absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/95 text-gray-900 border border-gray-200 rounded-full hover:border-gray-900 transition-colors text-xl leading-none cursor-pointer z-10"
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="flex items-center justify-center absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/95 text-gray-900 border border-gray-200 rounded-full hover:border-gray-900 transition-colors text-xl leading-none cursor-pointer z-10"
          aria-label="Next slide"
        >
          ›
        </button>

        {/* DOTS */}
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from(
            { length: Math.max(1, totalItems - itemsPerView + 1) },
            (_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === currentIndex ? "w-6 bg-[#16803c]" : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}
