"use client";

import { cartridgeCatalog } from '@/lib/cartridges';
import ProductImage from './ProductImage';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { business } from '@/lib/business';
import type { ProductSelection } from './ProductEnquiryModal';

const ProductEnquiryModal = dynamic(() => import('./ProductEnquiryModal'), { ssr: false });

const createProductName = (brand: string, models: string[], code: string) => {
  const topTwo = models.slice(0, 2).map((model) => `${brand} ${model}`);
  return `COMPATIBLE CARTRIDGE (${code}) FOR ${topTwo.join(' & ')}`;
};

const cartridgeTypes = [
  {
    category: "Toner Cartridges",
    range: "Quality Range",
    types: ["HP LaserJet", "Canon ImageClass", "Brother HL Series", "Samsung Xpress"],
    price: "Starting ₹900",
    features: ["Compatible", "Good Print Quality", "Standard Yield"]
  },
  {
    category: "Toner Cartridges",
    range: "Compatible Range",
    types: ["HP Original", "Canon Genuine", "Brother Original", "Xerox OEM"],
    price: "Starting ₹2,600",
    features: ["Original OEM", "Best Print Quality", "High Yield", "Confirm Warranty Terms"]
  },
  {
    category: "Inkjet Cartridges",
    range: "Quality Range",
    types: ["HP 680/803", "Canon 810/811", "Epson 003/664", "Brother LC Series"],
    price: "Starting ₹400",
    features: ["Compatible", "Good Color Output", "Standard Pages"]
  },
  {
    category: "Inkjet Cartridges",
    range: "Genuine Range",
    types: ["HP Original", "Canon Genuine", "Epson Original", "Brother Genuine"],
    price: "Starting ₹700",
    features: ["Original OEM", "Vibrant Colors", "More Pages", "Smudge-Free"]
  }
];

export default function CartridgeServices() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductSelection | null>(null);

  const openProductModal = (selection: ProductSelection) => {
    setSelectedProduct(selection);
    setModalOpen(true);
  };

  return (
    <section className="pb-10 sm:pb-16">
      <div className="catalogue-shell">
        <div>
          <div className="mt-6 space-y-8">
            {cartridgeCatalog.map((category) => (
              <div key={category.brand}>
                <h2 className="mb-3 text-xl text-gray-900">{category.brand} Cartridges</h2>

                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  {category.items.map((item) => {
                    const productName = item.type === 'Drum Unit' ? category.brand + ' ' + item.code + ' Drum Unit' : createProductName(category.brand, item.models, item.code);
                    const compatibleModels = item.models.map(model => `${category.brand} ${model}`).join(', ');
                    const prefilledModel = `${compatibleModels} (${category.brand} ${item.code} / ${item.sku})`.slice(0, 250);
                    const selection: ProductSelection = {
                      title: `${category.brand} ${item.code} Enquiry`,
                      productName,
                      printerModel: prefilledModel,
                      service: 'Product Enquiry',
                    };

                    return (
                      <div key={`${category.brand}-${item.code}`} className="border border-gray-200 rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-sm bg-white flex flex-col h-full min-w-0">
                        <button
                          type="button"
                          onClick={() => openProductModal(selection)}
                          aria-label={`Enquire about ${productName}`}
                          className="w-full text-left cursor-pointer rounded-lg sm:rounded-xl"
                        >
                          <ProductImage compact src={item.image} availability={item.availability} alt={productName} />
                        </button>

                        <div className="mt-2 sm:mt-3 space-y-1 sm:space-y-2 flex-1 flex flex-col min-w-0">
                          <div className="flex flex-wrap gap-1 sm:gap-2 items-center justify-between">
                            <span className="inline-flex items-center px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-green-100 text-green-700 truncate max-w-full">
                              {item.code}
                            </span>
                            <span className="hidden sm:inline text-xs uppercase tracking-wider text-gray-500">
                              {item.sku}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <div className="hidden sm:block text-xs font-semibold text-gray-500 uppercase mb-1">Product Name</div>
                            <p className="text-[11px] sm:text-base font-semibold text-gray-900 leading-tight sm:leading-snug line-clamp-2 sm:line-clamp-none break-words">
                              <button
                                type="button"
                                onClick={() => openProductModal(selection)}
                                className="text-left hover:text-emerald-700 transition-colors cursor-pointer"
                              >
                                {productName}
                              </button>
                            </p>
                          </div>

                          <div className="hidden sm:block">
                            <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Category</div>
                            <p className="text-sm text-gray-700">{item.type}</p>
                          </div>

                          <div className="min-w-0">
                            <div className="hidden sm:block text-xs font-semibold text-gray-500 uppercase mb-2">Compatible Printers</div>
                            <p className="text-[10px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none break-words">{compatibleModels}</p>
                          </div>

                          <div className="flex-1"></div>

                          <div className="pt-2 sm:pt-4 border-t border-gray-100 mt-auto">
                            <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                                <button type="button" onClick={() => openProductModal(selection)} className="flex-1 bg-blue-600 text-white py-1.5 sm:py-2 px-1 rounded-md sm:rounded-lg text-[10px] sm:text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer">
                                  Get quote
                                </button>
                                <a href={business.ctaPhoneHref} className="flex-1 bg-green-600 text-white py-1.5 sm:py-2 px-1 rounded-md sm:rounded-lg text-[10px] sm:text-sm font-medium hover:bg-green-700 transition-colors text-center flex items-center justify-center">
                                  Call
                                </a>
                              </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="mt-12 bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Cartridge Services We Offer:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Cartridge Refilling</div>
                <div className="text-sm text-gray-600">Eco-friendly refill services</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Exchange Program</div>
                <div className="text-sm text-gray-600">Trade old for new cartridges</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Bulk Orders</div>
                <div className="text-sm text-gray-600">Special pricing for bulk</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cartridge Types - Moved to End */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {cartridgeTypes.map((item, index) => (
            <div 
              key={index}
              className={`border-2 rounded-xl p-6 ${
                item.range === "Compatible Range"
                  ? "border-green-500 bg-green-50" 
                  : "border-gray-200 bg-white"
              }`}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{item.category} — {item.range}</h3>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                item.range === "Compatible Range"
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-[#263548]"
                  }`}>
                    {item.range}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-700">{item.price}</div>
                </div>
              </div>

              {/* Types */}
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Available Types:</div>
                <div className="flex flex-wrap gap-2">
                  {item.types.map((type, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Features:</div>
                <ul className="space-y-1">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <button
                type="button"
                suppressHydrationWarning
                className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                onClick={() => openProductModal({
                  title: `${item.category} Quote`,
                  productName: `${item.category} (${item.range})`,
                  printerModel: item.types.join(', '),
                  service: 'Product Enquiry',
                })}
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>
        {modalOpen && (
          <ProductEnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} product={selectedProduct} />
        )}
      </div>
    </section>
  );
}
