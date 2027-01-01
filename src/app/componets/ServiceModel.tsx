"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CartridgeModel.module.css";
import { isLowSpecDevice } from "@/lib/device";

import dynamic from "next/dynamic";

const CartridgeModel = dynamic(() => import("./CartridgeModel"), { ssr: false });
const Equipment = dynamic(() => import("./OfficeModels").then(m => m.Equipment), { ssr: false });
const Maintenance = dynamic(() => import("./OfficeModels").then(m => m.Maintenance), { ssr: false });

// Marker centres in the expanded illustration's viewBox, after projection.
const cartridge = [
  { name: "Toner hopper", x: 112, y: 72 },
  { name: "Developer roller", x: 240, y: 74 },
  { name: "Blade", x: 146, y: 109 },
  { name: "Imaging drum", x: 206, y: 126 },
  { name: "Waste housing", x: 121, y: 184 },
  { name: "Left end cap", x: 34, y: 111 },
  { name: "Right end cap", x: 331, y: 80 },
];

const models = {
  recycling: {
    Illustration: CartridgeModel, parts: cartridge, label: "Laser printer toner cartridge",
    expand: "Explore spare parts", collapse: "Reassemble cartridge",
  },
  rentals_sales: {
    Illustration: Equipment, label: "Office equipment",
    expand: "Explore equipment", collapse: "Group equipment",
    parts: [
      { name: "Desktop PC", x: 55, y: 46 },
      { name: "Photocopier", x: 300, y: 45 },
      { name: "Laptop", x: 82, y: 152 },
      { name: "Printer", x: 244, y: 154 },
    ],
  },
  amc_support: {
    Illustration: Maintenance, label: "Printer maintenance",
    expand: "Explore service parts", collapse: "Close printer",
    parts: [
      { name: "Scanner lid", x: 185, y: 29 },
      { name: "Feed roller", x: 183, y: 82 },
      { name: "Paper tray", x: 163, y: 183 },
      { name: "Wrench", x: 42, y: 140 },
      { name: "Screwdriver", x: 312, y: 147 },
    ],
  },
};
type Kind = keyof typeof models;

export function ModelDetails({ description, kind }: { description: string; kind: Kind }) {
  const { parts, label } = models[kind];
  return (
    <div className={styles.details}>
      <p className="text-gray-600 leading-relaxed text-[15px] sm:text-sm">{description}</p>
      <ol aria-label={label} data-kind={kind}>
        {parts.map(({ name }, i) => (
          <li key={name}><span>{i + 1}</span>{name}</li>
        ))}
      </ol>
    </div>
  );
}

export default function ServiceModel({ kind }: { kind: Kind }) {
  const { Illustration, parts, label, expand, collapse } = models[kind];
  const root = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "480px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const manualOverride = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const card = root.current?.parentElement;
    if (!card) return;

    const hover = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        manualOverride.current = false;
        setOpen(event.type === "pointerenter");
      }
    };
    card.addEventListener("pointerenter", hover);
    card.addEventListener("pointerleave", hover);

    // Auto-execute visual model when scrolled into center view on mobile / touch devices
    const isMobileOrTouch = window.matchMedia("(hover: none), (max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;

    if (isMobileOrTouch.matches && !reducedMotion.matches && !isLowSpecDevice()) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            if (!manualOverride.current) setOpen(true);
          } else {
            manualOverride.current = false;
            setOpen(false);
          }
        },
        { threshold: 0.55, rootMargin: "-10% 0px -10% 0px" }
      );
      observer.observe(card);
    }

    return () => {
      card.removeEventListener("pointerenter", hover);
      card.removeEventListener("pointerleave", hover);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={root} className={styles.model} data-open={open} data-kind={kind}>
      <svg viewBox="0 0 360 214" role="img" aria-label={open ? parts.map(p => p.name).join(", ") : label}>
        {(nearby || open) && <Illustration />}
        <g className={styles.markers} aria-hidden="true">
          {parts.map(({ name, x, y }, i) => (
            <g key={name} transform={`translate(${x} ${y})`}>
              <circle r="13" fill="var(--model-accent)" stroke="white" strokeWidth="2" />
              <text y="6" textAnchor="middle" fill="white" fontWeight="700" fontSize="17">{i + 1}</text>
            </g>
          ))}
        </g>
      </svg>
      <button
        type="button"
        aria-pressed={open}
        onClick={() => {
          manualOverride.current = true;
          setOpen((prev) => !prev);
        }}
        className="relative z-20 min-h-11 rounded-full px-3 text-xs font-semibold "
      >
        {open ? collapse : expand}
      </button>
    </div>
  );
}
