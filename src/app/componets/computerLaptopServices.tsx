import Image from 'next/image';

import React from 'react';
import { business } from '@/lib/business';

const computerTypes = [
  {
    category: "Laptops",
    quality: [
      { name: "HP 15s/14s Series", specs: "i3, 8GB RAM, 256GB SSD", price: "₹1,500/month" },
      { name: "Dell Inspiron 15", specs: "i3, 8GB RAM, 512GB HDD", price: "₹1,600/month" },
      { name: "Lenovo IdeaPad Slim", specs: "i3, 8GB RAM, 256GB SSD", price: "₹1,550/month" }
    ]
  },
  {
    category: "Desktop Computers",
    quality: [
      { name: "HP Desktop", specs: "i3, 8GB RAM, 1TB HDD, 19\" Monitor", price: "₹1,200/month" },
      { name: "Dell OptiPlex", specs: "i3, 8GB RAM, 500GB HDD, Monitor", price: "₹1,300/month" },
      { name: "Assembled PC", specs: "i3, 8GB RAM, 1TB HDD, 19\" Monitor", price: "₹1,100/month" }
    ]
  }
];

export default function ComputerLaptopServices() {
  return (
    <section id="computer-rentals" className="scroll-mt-24 py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-gray-600 mb-6">Catalogue prices and configurations are indicative. Confirm current price, taxes, stock, specifications and service terms in your quotation before ordering.</p>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Laptop & Computer Rental
          </h2>
          <p className="text-lg text-gray-600">
            Example setups for office use. Available models may vary.
          </p>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            ['laptop', 'Laptops', 'Open laptop on a wooden desk'],
            ['desktop', 'Desktop PCs', 'All-in-one desktop PC with keyboard and mouse'],
            ['workstation', 'Workstations', 'Tower computer with a widescreen monitor'],
          ].map(([file, title, alt]) => (
            <figure key={file} className="overflow-hidden rounded-xl border border-gray-200">
              <Image src={'/' + file + '-rental.webp'} alt={alt} width={840} height={560} loading="lazy" className="w-full" />
              <figcaption className="p-3 text-center font-semibold text-gray-900">{title}</figcaption>
            </figure>
          ))}
        </div>

        {computerTypes.map((type, typeIndex) => (
          <div key={typeIndex} className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">{type.category}</h3>
            
            <div className="mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {type.quality.map((item, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-5 hover:border-gray-400 hover:shadow-md transition-all">
                    <p className="font-bold text-gray-900 mb-2">{item.name}</p>
                    <p className="text-sm text-gray-600 mb-3">{item.specs}</p>
                    <div className="text-2xl font-bold text-emerald-700 mb-4">{item.price}</div>
                    <a href={business.ctaPhoneHref} suppressHydrationWarning className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors inline-flex items-center justify-center">
                      Rent Now
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}

        {/* Additional Info */}
        <div className="mt-12 bg-gray-50 rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">What&apos;s Included:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Setup</div>
                <div className="text-sm text-gray-600">We install everything</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Maintenance</div>
                <div className="text-sm text-gray-600">Regular servicing included</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Easy Upgrades</div>
                <div className="text-sm text-gray-600">Switch models anytime</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Service Support</div>
                <div className="text-sm text-gray-600">Always here to help</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
