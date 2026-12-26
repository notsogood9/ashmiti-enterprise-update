"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { isLowSpecDevice } from "@/lib/device";

const EnquiryDialog = dynamic(() => import("./EnquiryDialog"), { ssr: false });

const SLIDES = [
  {
    id: 1,
    image: "/slider/printer.webp",
    alt: "Printer Rental and Toner Refilling Services in Vadodara",
    eyebrow: "Vadodara · Trusted since 2002",
    heading: "Printer rental and toner refilling in Vadodara",
    subtitle:
      "Rent commercial laser printers, photocopiers, and MFPs or book reliable cartridge refilling and repair across Vadodara, GIDC estates, and Gujarat.",
    primary: { label: "Explore Printers", href: "/services/printer-it-equipment" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
  {
    id: 2,
    image: "/slider/office.webp",
    alt: "Printer AMC and On-Site IT Maintenance in Vadodara",
    eyebrow: "Annual Maintenance Contracts · Vadodara & GIDC",
    heading: "Printer AMC and on-site repair in Vadodara",
    subtitle:
      "Keep office laser printers, desktops, and laptops running smoothly with preventive AMC plans, genuine spares, and prompt doorstep support.",
    primary: { label: "Explore Plans", href: "/services/printer-amc" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
  {
    id: 3,
    image: "/slider/pc.webp",
    alt: "Refurbished and Rental Laptops and Desktops in Vadodara",
    eyebrow: "Refurbished & Rental IT Hardware",
    heading: "Laptops and computers on rent in Vadodara",
    subtitle:
      "Equip your office team with workshop-tested business laptops, desktop PCs, and refurbished laser printers on flexible purchase or monthly rental plans.",
    primary: { label: "Explore Devices", href: "/services/refurbished-products" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
  {
    id: 4,
    image: "/slider/cartridge.webp",
    alt: "Remanufactured Laser Toner Cartridges in Vadodara",
    eyebrow: "In-House 2.5x Cartridge Remanufacturing",
    heading: "Remanufactured toner cartridges in Vadodara",
    subtitle:
      "Exchange empty HP 12A, 88A, 78A, Canon, and Brother toner cartridges for print-tested remanufactured units rebuilt with fresh drums and blades.",
    primary: { label: "View Cartridge Exchange", href: "/services/remanufactured-cartridge" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
];

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
  const dragStartX = useRef<number | null>(null);
  const dragEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-play slides (pauses on hover, quote modal, reduced motion, or low-spec devices)
  useEffect(() => {
    if (prefersReducedMotion || quoteOpen || isPaused || isLowSpecDevice()) return;
    const timeout = setTimeout(nextSlide, 5600);
    return () => clearTimeout(timeout);
  }, [currentSlide, nextSlide, prefersReducedMotion, quoteOpen, isPaused]);

  const minSwipeDistance = 45;

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragEndX.current = null;
    dragStartX.current = e.clientX;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    dragEndX.current = e.clientX;
  };

  const onPointerUp = () => {
    if (dragStartX.current === null || dragEndX.current === null) {
      dragStartX.current = null;
      return;
    }
    const distance = dragStartX.current - dragEndX.current;
    dragStartX.current = null;
    dragEndX.current = null;
    if (distance > minSwipeDistance) nextSlide();
    if (distance < -minSwipeDistance) prevSlide();
  };

  const activeSlide = SLIDES[currentSlide];

  return (
    <section
      data-hero-section
      aria-label="Featured services"
      className="relative w-full min-h-[400px] sm:min-h-[680px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden bg-gray-950 touch-pan-y cursor-grab active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Visually stable full-bleed photography background with gentle mobile rescale/pan */}
      <div className="absolute inset-0 z-0 select-none">
        {SLIDES.map((slide, index) => {
          const isCurrent = index === currentSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-400 ease-out ${
                isCurrent ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <div
                key={isCurrent ? `active-${slide.id}` : `idle-${slide.id}`}
                className={`relative h-full w-full will-change-transform sm:!transform-none sm:!animate-none ${
                  isCurrent && !prefersReducedMotion ? "hero-ken-burns" : ""
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "low"}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="object-cover object-center saturate-[0.95] contrast-[1.02] brightness-[0.86] sm:saturate-100 sm:contrast-100 sm:brightness-100"
                  sizes="100vw"
                  quality={80}
                />
              </div>
              {/* Layered editorial shading (softly dimmed on mobile for calm readability, unchanged on sm+) */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/88 via-gray-950/55 to-gray-950/35 sm:from-gray-950/92 sm:via-gray-950/60 sm:to-gray-950/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950/68 via-gray-950/30 to-transparent sm:from-gray-950/75 sm:via-gray-950/35 sm:to-transparent" />
            </div>
          );
        })}
      </div>

      {/* Bottom-left editorial content with stable primary H1 and dynamic slide details */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-20 pb-7 sm:pt-28 sm:pb-16">
        <div className="max-w-2xl text-left">
          <h1 className="font-heading font-normal text-[#f4f3ee] mb-2 sm:mb-3">
            Printer Rental, Toner Cartridge Refilling &amp; IT Services in Vadodara
          </h1>

          <div key={activeSlide.id}>
            <p
              style={{ animationDelay: "0ms" }}
              className="hero-reveal hidden sm:inline-flex items-center rounded-full border border-[#f4f3ee]/30 bg-black/30 backdrop-blur-sm px-3 py-0.5 sm:px-3.5 sm:py-1 text-[11px] sm:text-sm font-medium tracking-wide text-emerald-300 mb-2.5 sm:mb-3"
            >
              {activeSlide.eyebrow}
            </p>

            <p
              style={{ animationDelay: "60ms" }}
              className="hero-reveal hidden sm:block text-base sm:text-xl font-medium text-emerald-200 mb-2"
            >
              {activeSlide.heading}
            </p>

            <p
              style={{ animationDelay: "120ms" }}
              className="hero-reveal hidden sm:block text-[13.5px] sm:text-base text-[#e5e3dc]/90 leading-relaxed max-w-xl mb-4 sm:mb-6"
            >
              {activeSlide.subtitle}
            </p>

            <div
              style={{ animationDelay: "180ms" }}
              className="hero-reveal mt-3 sm:mt-0 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <Link
                href={activeSlide.primary.href}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16803c] px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-[15px] font-medium text-[#f8f8f5] hover:bg-[#136c33] transition-all duration-300 active:scale-95 sm:hover:-translate-y-0.5 min-h-10 sm:min-h-11"
              >
                <span>{activeSlide.primary.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center justify-center rounded-lg border border-[#f4f3ee]/40 bg-black/20 backdrop-blur-sm px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-[15px] font-medium text-[#f4f3ee] hover:bg-[#f4f3ee] hover:text-gray-950 transition-all duration-300 active:scale-95 min-h-10 sm:min-h-11 cursor-pointer"
              >
                {activeSlide.secondary.label}
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicators & Manual Prev/Next Controls */}
        <div className="mt-5 sm:mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1" role="tablist" aria-label="Hero slides">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`Show slide ${index + 1}: ${slide.heading}`}
                onClick={() => setCurrentSlide(index)}
                className="flex h-6 min-w-6 items-center justify-center px-1 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "w-8 bg-[#1fa947]"
                      : "w-2 bg-white/45 hover:bg-white/75"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm hover:bg-white/20 transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm hover:bg-white/20 transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle bottom progress bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-white/15 w-full z-30">
        <div
          key={currentSlide}
          style={{ animationDuration: "5600ms" }}
          className="h-full bg-[#1fa947] animate-progress origin-left"
        />
      </div>

      {/* Hero Quote Popup Form (lazy-loaded only when opened) */}
      {quoteOpen && (
        <EnquiryDialog
          open={quoteOpen}
          onClose={() => setQuoteOpen(false)}
          title="Request a Quote"
          defaultService={activeSlide.heading}
        />
      )}
    </section>
  );
}
