"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function FeaturedPlans() {
  const featuredPlans = [
    {
      id: 1,
      title: "Exchange Remanufacture Program",
      description:
        "Get better value for your printing costs with our remanufactured cartridge exchange service. Exchange your used cartridge for a new-like cartridge made with fresh internal parts and premium toner powder for sharper prints and higher page yield.",
      image: "/cart.jpg",
      features: [
        "High Print Quality – clear, consistent, reliable output",
        "Warranty terms – confirm in your quotation",
        "Model-specific yield – confirm for your cartridge",
        "Cost-Effective – save more without compromise",
        "Service support – contact our team"
      ],
      price: "Get a custom quote",
      popular: true,
      link: "/services/remanufactured-cartridge"
    },
    {
      id: 2,
      title: "Printer Rental Services",
      description:
        "Rentals program for printer and copier machines. Save capital—no need to buy or maintain printers. AE provides complete service and support to keep your printing smooth and hassle-free.",
      image: "/print.jpg",
      features: [
        "Branded Equipment – reliable and high-performance",
        "Zero Capital Investment – no upfront purchase cost",
        "Maintenance coverage – agreed in your plan",
        "Consumable costs – confirm what the plan includes"
      ],
      price: "Flexible monthly plans",
      popular: false,
      link : "/services/printer-amc"
    },
    {
      id: 3,
      title: "custom quote for pcs and laptops",
      description:
        "Avoid heavy investment in new systems. We provide ready-to-use, reliable PCs and laptops for sale or rent with complete service support.",
      image: "/computer.png",
      features: [
        "Branded Systems – trusted, high-performance computers",
        "No Capital Investment – save funds for core business",
        "Servicing coverage – agreed in your plan",
        "Basic software/setup done by AE"
      ],
      price: "Custom quotes available",
      popular: false,
      link: "/services/refurbished-products"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Plans
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Top-selling plans for your business
          </p>
        </div>

        {/* Featured Plans - Alternating Layout */}
        <div className="space-y-16">
          {featuredPlans.map((plan, index) => (
            <div key={plan.id} className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Image Section */}
              <div className="flex-1 lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <Image
                    src={plan.image}
                    alt={plan.title}
                    width={600}
                    height={400}
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                  {plan.popular && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Popular
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 lg:w-1/2">
                <div className="max-w-lg">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                    {plan.title}
                  </h3>
                  
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-4 flex-shrink-0"></div>
                        <span className="text-gray-700 text-base">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing and CTA */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {plan.price}
                      </p>
                    </div>
                    <Link href={plan.link ?? '/contact'} suppressHydrationWarning
                        className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-green-800 transition-colors duration-200 w-full sm:w-auto"
                      >
                        Get Started
                      </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Need a custom solution? We can help you design the perfect plan for your business.
          </p>
          <Link href="/contact" suppressHydrationWarning
              className="inline-block border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition-colors duration-200"
            >
              Contact Us for Custom Plans
            </Link>
        </div>
      </div>
    </section>
  );
}