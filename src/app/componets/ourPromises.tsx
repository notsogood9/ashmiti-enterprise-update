"use client";

import React from 'react';

const promisePillars = [
  {
    eyebrow: "Our Values",
    title: "Engineering Discipline & Trust",
    summary:
      "Built on cartridge remanufacturing excellence, pre-dispatch quality checks, transparent relationships beyond contracts, and practical sustainability that lowers e-waste.",
    highlights: [
      "Multi-cycle print & yield verification",
      "Transparent, long-term B2B partnerships",
    ],
  },
  {
    eyebrow: "Our Vision",
    title: "Setting the Standard in Printing",
    summary:
      "To be India’s most trusted partner for complete office printing—replacing compromise with precision print clarity, leak-proof zero-damage assurance, and smart savings.",
    highlights: [
      "Precision printing on every page",
      "Zero-damage, leak-proof cartridge assurance",
    ],
  },
  {
    eyebrow: "Our Mission",
    title: "Sustainable Performance & Uptime",
    summary:
      "Deliver high-performance, eco-friendly toner cartridges alongside dependable printer rentals, AMC servicing, and IT hardware that cut costs without risking uptime.",
    highlights: [
      "Cost-effective eco-friendly toner supply",
      "Responsive preventive & on-call servicing",
    ],
  },
  {
    eyebrow: "Our Focus · What We Do Exactly",
    title: "Reduce. Renew. Reuse.",
    summary:
      "We remanufacture laser cartridges on a closed-loop exchange model—collecting empties, rebuilding worn internals, and extending hardware life so both your printer and budget stay healthy.",
    highlights: [
      "Closed-loop empty cartridge collection & rebuild",
      "Service-first reliability over one-off reselling",
    ],
  },
];

export default function OurPromises() {
  return (
    <section className="py-12 sm:py-16 bg-gray-50" id="profile">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-3">
            Values · Vision · Mission · Focus
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Our Promises
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            What guides our work every day—combining technical discipline, sustainable remanufacturing, and dependable support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {promisePillars.map((pillar) => (
            <div
              key={pillar.eyebrow}
              className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-green-700 mb-2">
                  {pillar.eyebrow}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {pillar.summary}
                </p>
              </div>
              <ul className="space-y-1.5 border-t border-gray-100 pt-3">
                {pillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                    <span className="text-green-600 font-semibold leading-5" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
