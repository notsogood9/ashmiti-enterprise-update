"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import styles from "./featured.module.css";

type Plan = {
  id: number;
  title: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
  price: string;
  action: string;
  link: string;
};

export default function PlanCard({ plan }: { plan: Plan }) {
  const [open, setOpen] = useState(false);
  const [inView, setInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const manualPauseUntilRef = useRef(0);
  const dragStartX = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  // Track visibility so auto-rotate only runs when card is on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gentle staggered auto-rotate (pauses on hover, reduced motion, or after manual toggle/swipe)
  useEffect(() => {
    if (!inView || isHovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const initialOffset = (plan.id - 1) * 1400;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        if (Date.now() < manualPauseUntilRef.current) return;
        setOpen((prev) => !prev);
      }, 6500);
    }, 2600 + initialOffset);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [inView, isHovered, plan.id]);

  const toggleManual = () => {
    manualPauseUntilRef.current = Date.now() + 12000;
    setOpen((prev) => !prev);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null || didSwipeRef.current) return;
    const delta = Math.abs(e.clientX - dragStartX.current);
    if (delta >= 32) {
      didSwipeRef.current = true;
      toggleManual();
    }
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-3">
      <div
        ref={stageRef}
        className={`${styles.stage} touch-pan-y select-none`}
        data-open={open}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            setIsHovered(true);
            if (Date.now() >= manualPauseUntilRef.current) {
              setOpen(true);
            }
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            setIsHovered(false);
            if (Date.now() >= manualPauseUntilRef.current) {
              setOpen(false);
            }
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className={styles.faces}>
          <div
            className={`${styles.front} ${
              plan.id === 1 || plan.id === 2 ? "product-stage" : ""
            }`}
            aria-hidden={open}
          >
            <Image
              src={plan.image}
              alt={plan.alt}
              fill
              sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
              className={
                plan.id === 1 || plan.id === 2
                  ? "object-contain p-4 pb-16 mix-blend-multiply pointer-events-none"
                  : "object-cover pointer-events-none"
              }
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-950/90 via-gray-950/75 to-transparent px-5 pb-5 pt-16 text-white">
              <h3 className="text-white">{plan.title}</h3>
              <span className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-emerald-200">
                <RotateCw size={15} aria-hidden="true" /> Tap or swipe to rotate
              </span>
            </div>
          </div>
          <div className={styles.back} aria-hidden={!open} id={`plan-details-${plan.id}`}>
            <h3 className="text-gray-950">{plan.title}</h3>
            <p className="text-sm leading-relaxed text-gray-700">{plan.description}</p>
            <ul className="list-disc space-y-1 pl-4 text-sm text-gray-700 marker:text-emerald-700">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <strong className="text-sm font-medium text-emerald-800">{plan.price}</strong>
            <span className="mt-auto flex items-center gap-2 text-xs sm:text-sm text-emerald-800">
              <RotateCw size={15} aria-hidden="true" /> Show photo
            </span>
          </div>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`plan-details-${plan.id}`}
          aria-label={`${open ? "Show photo" : "View details"} for ${plan.title}`}
          className="absolute inset-0 cursor-grab active:cursor-grabbing rounded-xl"
          onClick={() => {
            if (didSwipeRef.current) {
              didSwipeRef.current = false;
              return;
            }
            toggleManual();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              manualPauseUntilRef.current = Date.now() + 12000;
              setOpen(false);
            }
          }}
        />
      </div>
      <Link
        href={plan.link}
        className="mt-3 rounded-lg bg-[#16803c] px-4 py-3 text-center text-[15px] font-medium text-white hover:bg-[#136c33] transition-colors"
      >
        {plan.action}
      </Link>
    </article>
  );
}
