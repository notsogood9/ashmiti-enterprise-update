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
  const stageRef = useRef<HTMLDivElement>(null);
  const manualOverride = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const isMobileOrTouch = window.matchMedia("(hover: none), (max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!isMobileOrTouch.matches || reducedMotion.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        if (entry.isIntersecting) {
          if (!manualOverride.current) {
            timerRef.current = setTimeout(() => {
              setOpen(true);
            }, 350);
          }
        } else {
          manualOverride.current = false;
          setOpen(false);
        }
      },
      { threshold: 0.6, rootMargin: "-14% 0px -14% 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-3">
      <div
        ref={stageRef}
        className={styles.stage}
        data-open={open}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            manualOverride.current = false;
            setOpen(true);
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            manualOverride.current = false;
            setOpen(false);
          }
        }}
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
                  ? "object-contain p-4 pb-16 mix-blend-multiply"
                  : "object-cover"
              }
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-950/90 via-gray-950/75 to-transparent px-5 pb-5 pt-16 text-white">
              <h3 className="text-white">{plan.title}</h3>
              <span className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-emerald-200">
                <RotateCw size={15} aria-hidden="true" /> View details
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
          className="absolute inset-0 cursor-pointer rounded-xl"
          onClick={() => {
            manualOverride.current = true;
            if (timerRef.current) clearTimeout(timerRef.current);
            setOpen((prev) => !prev);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              manualOverride.current = true;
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
