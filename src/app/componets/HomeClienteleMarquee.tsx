"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isLowSpecDevice } from "@/lib/device";

const clienteleLogos = [
  { name: "DMart", logo: "/clients/dmart.webp" },
  { name: "L&T", logo: "/clients/OIP.webp" },
  { name: "Sisecam", logo: "/clients/SISE.IS_BIG.webp" },
  { name: "Torrent Power", logo: "/clients/torrent.webp" },
  { name: "Diamond Power", logo: "/clients/diamond-power.webp" },
  { name: "ONGC", logo: "/clients/ongc.webp" },
  { name: "GAIL", logo: "/clients/gail.webp" },
  { name: "Indian Oil", logo: "/clients/iocl.webp" },
  { name: "Essar", logo: "/clients/essar.webp" },
  { name: "ITC Limited", logo: "/clients/itc.webp" },
  { name: "IDMC Limited", logo: "/clients/idmc.webp" },
  { name: "St. Kabir School", logo: "/clients/st-kabir.webp" },
  { name: "Reliance Foundation Schools", logo: "/clients/reliance-foundation-school.webp" },
  { name: "Collabera India", logo: "/clients/collabera.webp" },
  { name: "Income Tax Dept. of India", logo: "/clients/income-tax.webp" },
  { name: "EPFO", logo: "/clients/epfo.webp" },
  { name: "The Fern Hotels", logo: "/clients/fern-hotels.webp" },
  { name: "Lemon Tree Hotels", logo: "/clients/lemon-tree.webp" },
];

export default function HomeClienteleMarquee() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const [dragging, setDragging] = useState(false);

  // Seamless continuous auto-scroll — pauses automatically when offscreen, tab hidden, hovered, or dragging (zero idle CPU)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (isLowSpecDevice() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let isVisible = false;
    let halfWidth = el.scrollWidth / 2;
    let lastTime = performance.now();
    const speedPxPerSec = 52;

    const resizeObserver = new ResizeObserver(() => {
      halfWidth = el.scrollWidth / 2;
    });
    resizeObserver.observe(el);

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (halfWidth > 0) {
        if (!isHoveredRef.current && !isDraggingRef.current && now >= pauseUntilRef.current) {
          el.scrollLeft += speedPxPerSec * dt;
        }
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        } else if (el.scrollLeft < 0) {
          el.scrollLeft += halfWidth;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(el);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const stepScroll = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    pauseUntilRef.current = performance.now() + 1800;

    if (direction === -1 && el.scrollLeft < 240 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
    }
    el.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const delta = e.clientX - dragStartXRef.current;
    el.scrollLeft = dragStartScrollRef.current - delta;
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    pauseUntilRef.current = performance.now() + 1200;
    try {
      scrollerRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  return (
    <section
      aria-labelledby="home-clientele-heading"
      className="py-10 sm:py-14 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-2">
            Our Clientele
          </p>
          <h2
            id="home-clientele-heading"
            className="font-heading font-normal text-gray-950"
          >
            Trusted by leading enterprises and PSUs
          </h2>
        </div>

        {/* Manual Left / Right Slide Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => stepScroll(-1)}
            aria-label="Slide clientele left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 hover:border-emerald-600/50 hover:text-emerald-700 transition cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepScroll(1)}
            aria-label="Slide clientele right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 hover:border-emerald-600/50 hover:text-emerald-700 transition cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative w-full">
        {/* Subtle edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

        <div
          ref={scrollerRef}
          tabIndex={0}
          role="region"
          aria-label="Client logos"
          onFocus={() => { isHoveredRef.current = true; }}
          onBlur={() => { isHoveredRef.current = false; }}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = document.activeElement === scrollerRef.current;
          }}
          onTouchStart={() => {
            pauseUntilRef.current = performance.now() + 2000;
          }}
          onTouchEnd={() => {
            pauseUntilRef.current = performance.now() + 1400;
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className={`clientele-scroller flex overflow-x-auto select-none touch-pan-x ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            >
              {clienteleLogos.map((client) => (
                <div
                  key={`${dup}-${client.name}`}
                  className="flex flex-col items-center justify-center px-2 py-1 min-w-[104px] sm:min-w-[132px]"
                >
                  <div className="client-logo-box h-14 sm:h-16 w-28 sm:w-32 rounded-lg p-2.5 sm:p-3">
                    <div className="relative h-full w-full">
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="112px"
                        className="object-contain mix-blend-multiply pointer-events-none"
                        draggable={false}
                        unoptimized={client.logo.endsWith(".gif")}
                      />
                    </div>
                  </div>
                  <span className="mt-2 text-[11px] sm:text-xs font-medium text-gray-600 whitespace-nowrap">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
