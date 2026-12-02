"use client";

import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full mb-4 inline-block">About Ashmiti (Since 2002)</div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">A smarter way to print sustainably</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Ashmiti began when Mr. Ramnath Mishra solved a real office problem: refills failed after a few cycles and costs kept rising. The answer wasn’t more refills—it was remanufacturing.
            </p>
            <p className="text-gray-600 leading-relaxed mb-3">
              Today, we exchange empties for fully remanufactured cartridges with fresh internals, model-dependent page yield, and responsible e‑waste handling.
            </p>
            <p className="text-gray-600 leading-relaxed mb-3">
              We support business printing requirements with a focus on cartridge reuse, equipment and service.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="/aboutus" className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">Read the full story</a>
              <a href="/contact" className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:border-green-600 hover:text-green-700">Contact</a>
            </div>
          </div>
          <div>
            <div className="relative w-full h-64 lg:h-80 rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <Image src="/owern.jpg" alt="Ashmiti Enterprise" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
