"use client";

import React, { useState } from "react";
import Link from "next/link";

type LocationPin = {
  name: string;
  state: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "end";
  isHQ?: boolean;
};

const HQ = { x: 121.7, y: 389.2 };

const locations: LocationPin[] = [
  // Left-side labels (well-spaced vertically: 165, 218, 325, 356, 390, 425, 468)
  { name: "Punjab", state: "Punjab", x: 169.3, y: 170.5, labelX: 142, labelY: 165, anchor: "end" },
  { name: "Haryana", state: "Haryana", x: 185.8, y: 222.2, labelX: 154, labelY: 218, anchor: "end" },
  { name: "Mahesana", state: "Gujarat", x: 103.9, y: 357.5, labelX: 62, labelY: 325, anchor: "end" },
  { name: "Ahmedabad", state: "Gujarat", x: 108.3, y: 371.6, labelX: 54, labelY: 356, anchor: "end" },
  { name: "Rajkot", state: "Gujarat", x: 69.4, y: 389.4, labelX: 42, labelY: 390, anchor: "end" },
  { name: "Surat", state: "Gujarat", x: 114.0, y: 417.4, labelX: 68, labelY: 425, anchor: "end" },
  { name: "Mumbai", state: "Maharashtra", x: 115.1, y: 469.1, labelX: 78, labelY: 468, anchor: "end" },

  // Right-side labels (well-spaced vertically: 234, 278, 322, 360, 392, 422, 454, 488)
  { name: "Delhi", state: "Delhi", x: 210.4, y: 233.3, labelX: 234, labelY: 234, anchor: "start" },
  { name: "Jaipur", state: "Rajasthan", x: 179.2, y: 275.4, labelX: 204, labelY: 278, anchor: "start" },
  { name: "Udaipur", state: "Rajasthan", x: 133.4, y: 332.8, labelX: 164, labelY: 322, anchor: "start" },
  { name: "Bhopal", state: "Madhya Pradesh", x: 214.8, y: 365.7, labelX: 238, labelY: 360, anchor: "start" },
  { name: "Indore", state: "Madhya Pradesh", x: 180.7, y: 379.1, labelX: 212, labelY: 392, anchor: "start" },
  { name: "Vadodara (HQ)", state: "Gujarat", x: 121.7, y: 389.2, labelX: 168, labelY: 422, anchor: "start", isHQ: true },
  { name: "Nashik", state: "Maharashtra", x: 135.2, y: 446.6, labelX: 168, labelY: 454, anchor: "start" },
  { name: "Pune", state: "Maharashtra", x: 136.7, y: 483.0, labelX: 168, labelY: 488, anchor: "start" },
];

const stateGroups = [
  { name: "Gujarat", badge: "Headquarters", cities: ["Vadodara (HQ)", "Ahmedabad", "Surat", "Rajkot", "Mahesana"] },
  { name: "Maharashtra", cities: ["Mumbai", "Pune", "Nashik"] },
  { name: "Madhya Pradesh", cities: ["Bhopal", "Indore"] },
  { name: "Rajasthan", cities: ["Udaipur", "Jaipur"] },
  { name: "Delhi", cities: ["Delhi NCR"] },
  { name: "Haryana", cities: ["Haryana"] },
  { name: "Punjab", cities: ["Punjab"] },
];

function arcPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const bend = Math.min(40, dist * 0.22);
  const cx = mx - (dy / dist) * bend;
  const cy = my + (dx / dist) * bend;
  return `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

export default function ServiceAreas() {
  const [activeState, setActiveState] = useState<string | null>(null);

  return (
    <section className="py-14 sm:py-20 bg-white border-y border-gray-200 relative overflow-hidden">
      <style>{`
        @keyframes indiaPulse {
          0%   { transform: scale(0.8); opacity: 0.75; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        @keyframes indiaFlow {
          from { stroke-dashoffset: 36; }
          to   { stroke-dashoffset: 0; }
        }
        .india-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: indiaPulse 2.4s ease-out infinite;
        }
        .india-flow {
          stroke-dasharray: 6 6;
          animation: indiaFlow 1.8s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .india-pulse, .india-flow {
            animation: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-4">
            Pan-Regional Footprint
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Where We Operate Across India
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Serving enterprise clients, MNCs, and multi-location offices from our Vadodara headquarters across 7 states.
          </p>
        </div>

        {/* Map (8 cols) + State Directory (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Large Animated India Map */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-gray-200 bg-gradient-to-b from-green-50/50 to-white p-4 sm:p-6 shadow-sm overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-gray-200">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-800">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-600 animate-pulse" />
                  Live Service Network from Vadodara HQ
                </div>
                {activeState ? (
                  <button
                    type="button"
                    onClick={() => setActiveState(null)}
                    className="text-xs font-semibold text-green-700 hover:text-green-800 underline"
                  >
                    Show all states
                  </button>
                ) : (
                  <span className="text-xs text-gray-500">Hover or click any state or city</span>
                )}
              </div>

              <div className="product-stage rounded-xl px-2 sm:px-10 py-3">
                <div className="relative mx-auto w-full min-w-[260px] max-w-[680px] aspect-[666.67/777.33]">
                  {/* Accurate India Outline Base */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/aboutImages/india-outline.svg"
                    alt="Map of India showing Ashmiti Enterprise operational locations"
                    className="w-full h-full object-contain select-none pointer-events-none"
                  />

                  {/* Animated Routes & Location Pins Overlay */}
                  <svg
                    viewBox="0 0 666.66669 777.33331"
                    className="absolute inset-0 w-full h-full overflow-visible"
                    aria-hidden="true"
                  >
                    {/* Animated arcs from Vadodara HQ to each operating location */}
                    {locations
                      .filter((loc) => !loc.isHQ)
                      .map((loc) => {
                        const highlighted = !activeState || activeState === loc.state;
                        return (
                          <path
                            key={`route-${loc.name}`}
                            d={arcPath(HQ.x, HQ.y, loc.x, loc.y)}
                            fill="none"
                            stroke={highlighted ? "#16a34a" : "#cbd5e1"}
                            strokeWidth={highlighted ? 2.2 : 1.1}
                            strokeOpacity={highlighted ? 0.65 : 0.25}
                            className={highlighted ? "india-flow" : ""}
                          />
                        );
                      })}

                    {/* Leader lines, pulsing pins, and complete city names */}
                    {locations.map((loc, idx) => {
                      const highlighted = !activeState || activeState === loc.state;
                      const lineEndX = loc.anchor === "end" ? loc.labelX + 4 : loc.labelX - 4;
                      const lineEndY = loc.labelY - 4;

                      return (
                        <g
                          key={loc.name}
                          className="cursor-pointer"
                          onMouseEnter={() => setActiveState(loc.state)}
                          onMouseLeave={() => setActiveState(null)}
                          onClick={() =>
                            setActiveState((prev) => (prev === loc.state ? null : loc.state))
                          }
                        >
                          {/* Subtle leader line connecting pin to label */}
                          <line
                            x1={loc.x}
                            y1={loc.y}
                            x2={lineEndX}
                            y2={lineEndY}
                            stroke={highlighted ? "#15803d" : "#cbd5e1"}
                            strokeWidth={highlighted ? 1.4 : 0.9}
                            strokeOpacity={highlighted ? 0.65 : 0.35}
                          />

                          {highlighted && (
                            <circle
                              cx={loc.x}
                              cy={loc.y}
                              r={loc.isHQ ? 13 : 8.5}
                              fill={loc.isHQ ? "#15803d" : "#22c55e"}
                              className="india-pulse"
                              style={{ animationDelay: `${(idx % 6) * 0.35}s` }}
                            />
                          )}

                          <circle
                            cx={loc.x}
                            cy={loc.y}
                            r={loc.isHQ ? 7.5 : highlighted ? 5.2 : 3.8}
                            fill={loc.isHQ ? "#15803d" : highlighted ? "#16a34a" : "#94a3b8"}
                            stroke="#ffffff"
                            strokeWidth={loc.isHQ ? 2.4 : 1.8}
                          />

                          <text
                            x={loc.labelX}
                            y={loc.labelY}
                            textAnchor={loc.anchor}
                            fontSize={loc.isHQ ? 16 : 14}
                            fontWeight={loc.isHQ ? 800 : 600}
                            fill={highlighted ? "#111827" : "#94a3b8"}
                            stroke="#ffffff"
                            strokeWidth="4.5"
                            strokeLinejoin="round"
                            paintOrder="stroke"
                          >
                            {loc.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 7 States & Cities Directory */}
          <div className="lg:col-span-4 space-y-3">
            {stateGroups.map((group) => {
              const isSelected = activeState === group.name;
              return (
                <div
                  key={group.name}
                  onMouseEnter={() => setActiveState(group.name)}
                  onMouseLeave={() => setActiveState(null)}
                  onClick={() =>
                    setActiveState((prev) => (prev === group.name ? null : group.name))
                  }
                  className={`rounded-xl border p-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? "border-green-600 bg-green-50/70 shadow-sm"
                      : "border-gray-200 bg-gray-50/60 hover:border-green-400 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{group.name}</h3>
                    {group.badge && (
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-green-800 bg-green-100 px-2 py-0.5 rounded-full">
                        {group.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.cities.map((city) => (
                      <span
                        key={city}
                        className={`text-xs px-2.5 py-1 rounded-md border ${
                          isSelected
                            ? "bg-white border-green-200 text-green-900 font-medium"
                            : "bg-white border-gray-200 text-gray-700"
                        }`}
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200">
              <p className="text-xs sm:text-sm text-gray-600">
                Need service in another city? We&apos;re expanding.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
