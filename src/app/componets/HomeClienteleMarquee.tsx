"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  const isTouchingRef = useRef(false);
  const velocityRef = useRef(52);
  const scrollPosRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const lastDragXRef = useRef(0);
  const lastDragTimeRef = useRef(0);
  const [dragging, setDragging] = useState(false);

  // Free-flowing continuous marquee with smooth friction deceleration on hover & natural drag momentum
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (isLowSpecDevice() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let isVisible = false;
    let halfWidth = el.scrollWidth / 2;
    let lastTime = performance.now();
    const baseSpeedPxPerSec = 52;
    const hoverFriction = 2.0; // Smooth inertia coast to a gentle stop when hovered
    const resumeEase = 2.6; // Smooth acceleration back to cruise speed when unhovered

    scrollPosRef.current = el.scrollLeft;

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

      if (halfWidth > 0 && !isDraggingRef.current && !isTouchingRef.current) {
        // Sync if native scroll (e.g., trackpad/touch momentum) shifted scrollLeft externally
        if (Math.abs(el.scrollLeft - scrollPosRef.current) > 2) {
          scrollPosRef.current = el.scrollLeft;
        }

        if (isHoveredRef.current) {
          // Continue at current speed and coast slowly to a stop with smooth friction
          velocityRef.current *= Math.exp(-hoverFriction * dt);
          if (Math.abs(velocityRef.current) < 0.35) {
            velocityRef.current = 0;
          }
        } else {
          // Smoothly ease from current velocity (0 or flick momentum) back to cruise speed
          velocityRef.current +=
            (baseSpeedPxPerSec - velocityRef.current) * (1 - Math.exp(-resumeEase * dt));
        }

        if (velocityRef.current !== 0) {
          scrollPosRef.current += velocityRef.current * dt;
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          } else if (scrollPosRef.current < 0) {
            scrollPosRef.current += halfWidth;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      } else if (halfWidth > 0) {
        // Keep seamless wrap active during drag/touch
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        } else if (el.scrollLeft < 0) {
          el.scrollLeft += halfWidth;
        }
        scrollPosRef.current = el.scrollLeft;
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

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = performance.now();
    velocityRef.current = 0;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const now = performance.now();
    const dt = (now - lastDragTimeRef.current) / 1000;
    if (dt > 0.004) {
      const instantVelocity = (lastDragXRef.current - e.clientX) / dt;
      velocityRef.current = Math.max(-900, Math.min(900, instantVelocity * 0.65 + velocityRef.current * 0.35));
      lastDragXRef.current = e.clientX;
      lastDragTimeRef.current = now;
    }
    const delta = e.clientX - dragStartXRef.current;
    el.scrollLeft = dragStartScrollRef.current - delta;
    scrollPosRef.current = el.scrollLeft;
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    try {
      scrollerRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  return (
    <section
      aria-labelledby="home-clientele-heading"
      className="relative py-4 sm:py-6 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
        <h2
          id="home-clientele-heading"
          className="clientele-inline-heading font-sans font-semibold uppercase tracking-wider text-emerald-700"
        >
          Our Clientele
        </h2>
      </div>

      <div className="relative w-full">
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
            isTouchingRef.current = true;
          }}
          onTouchEnd={() => {
            isTouchingRef.current = false;
            if (scrollerRef.current) {
              scrollPosRef.current = scrollerRef.current.scrollLeft;
            }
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
              className="flex shrink-0 items-center gap-4 sm:gap-10 pr-4 sm:pr-10"
            >
              {clienteleLogos.map((client) => (
                <div
                  key={`${dup}-${client.name}`}
                  className="flex flex-col items-center justify-center px-0.5 sm:px-2 py-1 w-[92px] sm:w-auto sm:min-w-[128px] shrink-0"
                >
                  <div className="client-logo-box h-11 sm:h-16 w-[88px] sm:w-32 rounded-lg p-1.5 sm:p-3">
                    <div className="relative h-full w-full">
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 640px) 88px, 112px"
                        className="object-contain mix-blend-multiply pointer-events-none"
                        draggable={false}
                        unoptimized={client.logo.endsWith(".gif")}
                      />
                    </div>
                  </div>
                  <span className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs font-medium text-gray-600 truncate max-w-[88px] sm:max-w-none sm:whitespace-nowrap">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Subtle faded lower divider */}
      <div aria-hidden="true" className="clientele-faded-divider pointer-events-none absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
