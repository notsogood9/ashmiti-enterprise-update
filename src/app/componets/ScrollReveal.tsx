"use client";

import React, { useEffect, useRef, useState } from "react";
import { isLowSpecDevice } from "@/lib/device";

export default function ScrollReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (isLowSpecDevice() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    setState("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setState("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass =
    state === "pending"
      ? "scroll-reveal scroll-reveal-pending"
      : state === "visible"
        ? "scroll-reveal scroll-reveal-visible"
        : "";

  return (
    <div
      ref={ref}
      className={revealClass}
      style={delay && state !== "idle" ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
