"use client";

import React, { useEffect, useRef, useState } from "react";

type StatItem = {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
};

import { Award, Users, Globe, MapPin } from "lucide-react";

function useCountUp(target: number, durationMs: number = 1200, start: boolean = false) {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;
    let raf: number;
    const step = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, start]);

  return value;
}

function StatCard({ icon, value, suffix, label, start }: StatItem & { start: boolean }) {
  const animatedValue = useCountUp(value, 1200, start);

  return (
    <div className="text-center text-white space-y-0.5 sm:space-y-1 px-0.5 sm:px-4 py-1 sm:py-2">
      <div className="flex justify-center">{icon}</div>

      <div className="text-lg sm:text-3xl md:text-4xl font-extrabold leading-tight">
        {animatedValue}{suffix}
      </div>

      <div className="text-[10px] sm:text-sm md:text-base text-green-100 opacity-95 leading-tight">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const currentYear = new Date().getFullYear();
  const years = Math.max(currentYear - 2002, 0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const baseStats: StatItem[] = [
    { icon: <Award className="w-5 h-5 sm:w-9 sm:h-9 md:w-11 md:h-11 text-white stroke-white" />, value: years, suffix: "+", label: "Years of Excellence" },
    { icon: <Users className="w-5 h-5 sm:w-9 sm:h-9 md:w-11 md:h-11 text-white stroke-white" />, value: 10, suffix: "+", label: "Team Members" },
    { icon: <Globe className="w-5 h-5 sm:w-9 sm:h-9 md:w-11 md:h-11 text-white stroke-white" />, value: 2000, suffix: "+", label: "Projects Delivered" },
    { icon: <MapPin className="w-5 h-5 sm:w-9 sm:h-9 md:w-11 md:h-11 text-white stroke-white" />, value: 5, suffix: "+", label: "States Served" },
  ];

  return (
    <section ref={sectionRef} className="py-4 sm:py-7 bg-green-600">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">

        {/* Single-row 4-column bar on mobile & desktop */}
        <div className="grid grid-cols-4 gap-1 sm:gap-4 text-center">
          {baseStats.map((stat, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <StatCard {...stat} start={inView} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
