"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback, useRef } from "react";

const SLIDES = [
  {
    id: 1,
    image: "/slider/printer.jpg",
    alt: "Printer Rental and Toner Refilling Services in Vadodara",
    top: "Vadodara (Baroda) · Trusted Since 2002",
    big: "Printer Rental & Toner Refilling in Vadodara",
    subtitle:
      "Rent commercial laser printers, photocopiers, and MFPs or book reliable cartridge refilling and repair across Vadodara, GIDC estates, and Gujarat.",
    primary: { label: "Explore Printers", href: "/services/printer-it-equipment" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
  {
    id: 2,
    image: "/slider/office.jpg",
    alt: "Printer AMC and On-Site IT Maintenance in Vadodara",
    top: "Annual Maintenance Contracts · Vadodara & GIDC",
    big: "Printer AMC & On-Site Repair in Vadodara",
    subtitle:
      "Keep office laser printers, desktops, and laptops running smoothly with preventive AMC plans, genuine spares, and prompt doorstep support.",
    primary: { label: "Explore Plans", href: "/services/printer-amc" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
  {
    id: 3,
    image: "/slider/pc.jpg",
    alt: "Refurbished and Rental Laptops and Desktops in Vadodara",
    top: "Refurbished & Rental IT Hardware",
    big: "Laptops & Computers on Rent in Vadodara",
    subtitle:
      "Equip your office team with workshop-tested business laptops, desktop PCs, and refurbished laser printers on flexible purchase or monthly rental plans.",
    primary: { label: "Explore Devices", href: "/services/refurbished-products" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
  {
    id: 4,
    image: "/slider/cartridge.jpg",
    alt: "Remanufactured Laser Toner Cartridges in Vadodara",
    top: "In-House 2.5x Cartridge Remanufacturing",
    big: "Remanufactured Toner Cartridges in Vadodara",
    subtitle:
      "Exchange empty HP 12A, 88A, 78A, Canon, and Brother toner cartridges for print-tested remanufactured units rebuilt with fresh drums and blades.",
    primary: { label: "View Cartridge Exchange", href: "/services/remanufactured-cartridge" },
    secondary: { label: "Get a Quote", href: "/contact" },
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [displayedChars, setDisplayedChars] = useState(SLIDES[0].big.length);
  const hasMounted = useRef(false);

  // Swipe Logic Refs
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-play (4.2s per slide: enough for word-stroke typing + reading while showing 2+ slides)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(nextSlide, 4200);
    return () => clearInterval(interval);
  }, [nextSlide]);

  // Character-by-character word stroke (typewriter) animation on each slide
  useEffect(() => {
    const fullText = SLIDES[currentSlide].big;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let charIndex = hasMounted.current ? 0 : 1;
    hasMounted.current = true;
    const timer = setInterval(() => {
      charIndex += 1;
      setDisplayedChars(charIndex);
      if (charIndex >= fullText.length) {
        clearInterval(timer);
      }
    }, 42);

    return () => clearInterval(timer);
  }, [currentSlide]);


  // Swipe Logic
  const minSwipeDistance = 50;
  
  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };
  
  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };
  
  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  return (
    <section
      className="relative w-full min-h-[24rem] sm:min-h-[760px] overflow-hidden bg-gray-900 font-sans group"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* 1. BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0 select-none">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="relative w-full h-full">
              {/* Added sizes prop for better mobile optimization */}
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 100vw"
                quality={85}
              />
              {/* Darker overlay on mobile for text readability */}
              <div className="absolute inset-0 bg-black/60 sm:bg-black/50" />
            </div>
          </div>
        ))}
      </div>

      {/* 2. CONTENT LAYER */}
      <div className="relative z-20 w-full min-h-[24rem] sm:min-h-[760px] flex flex-col justify-center items-center px-4 md:px-12 text-center pt-[72px] pb-10 sm:pt-32 sm:pb-24">
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center">
          
          {/* Top Tagline */}
          <div className="animate-fade-in mb-2 sm:mb-4">
            <span className="inline-block py-0.5 sm:py-1 px-2.5 sm:px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-gray-100 font-medium tracking-wide text-[10px] sm:text-xs md:text-sm uppercase">
              {SLIDES[currentSlide].top}
            </span>
          </div>

          <div className="min-h-[2lh] sm:min-h-[120px] lg:min-h-[160px] flex items-center justify-center mb-2.5 sm:mb-6">
            <h1 className="text-white font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight drop-shadow-xl uppercase max-w-5xl">
              <span className="sr-only">{SLIDES[currentSlide].big}</span>
              <span aria-hidden="true">
                {SLIDES[currentSlide].big.slice(0, displayedChars)}
                <span className="inline-block w-[3px] h-[0.88em] bg-[#1fa947] ml-1 align-middle animate-blink" />
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-gray-200 text-xs sm:text-base md:text-xl max-w-md sm:max-w-2xl lg:max-w-3xl leading-relaxed drop-shadow-md animate-fade-in mb-4 sm:mb-10">
            {SLIDES[currentSlide].subtitle}
          </p>

          {/* BUTTONS SECTION */}
          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-4 w-full max-w-sm sm:max-w-none sm:w-auto animate-fade-in">
            <Link
              href={SLIDES[currentSlide].primary.href}
              className="w-full sm:w-auto px-3 sm:px-6 min-h-10 sm:min-h-12 py-2.5 sm:py-3.5 bg-[#1fa947] hover:bg-[#188a38] text-white font-bold text-xs sm:text-base rounded-lg transition-all duration-300 shadow-lg transform active:scale-95 sm:hover:-translate-y-1 flex items-center justify-center"
            >
              {SLIDES[currentSlide].primary.label}
            </Link>

            <Link
              href={SLIDES[currentSlide].secondary.href}
              className="w-full sm:w-auto px-3 sm:px-6 min-h-10 sm:min-h-12 py-2.5 sm:py-3.5 bg-white/5 border border-white/40 backdrop-blur-sm text-white font-bold text-xs sm:text-base rounded-lg hover:bg-white hover:text-black transition-all duration-300 shadow-lg active:scale-95 flex items-center justify-center"
            >
              {SLIDES[currentSlide].secondary.label}
            </Link>
          </div>


        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full z-30">
        <div
          key={currentSlide}
          className="h-full bg-[#1fa947] animate-progress origin-left"
        ></div>
      </div>

      {/* Slide Indicators - Moved up slightly for mobile bottom bars */}
      <div className="absolute bottom-3.5 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-4 sm:gap-2 z-30">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 relative max-sm:after:absolute max-sm:after:-inset-y-4 max-sm:after:-inset-x-2 rounded-full h-1.5 shadow-sm ${
              index === currentSlide
                ? "w-6 bg-[#1fa947]"
                : "w-1.5 bg-white/60 hover:bg-white"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress { animation: progress 4200ms linear; }
        
        .animate-blink { animation: blink 1s step-end infinite; }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
