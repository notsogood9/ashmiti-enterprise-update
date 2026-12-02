"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Define the data for the services with inline SVG path data or external SVG src
const services = [
  {
    key: 'recycling', href: '/services/remanufactured-cartridge',
    title: 'Toner Cartridge Recycling & Exchange',
    description: 'Sustainable solutions for used cartridges, helping reduce environmental waste and cost.',
    iconPath: '/cartridge.jpg',
    gradient: 'from-emerald-400 to-green-500',
    bgColor: 'bg-emerald-50',
    iconBg: 'bg-emerald-500',
    borderColor: 'border-emerald-100',
    hoverBorder: 'hover:border-emerald-200',
    textColor: 'text-gray-800',
    linkColor: 'text-emerald-600 hover:text-emerald-700'
  },
  {
    key: 'rentals_sales', href: '/services/printer-it-equipment',
    title: 'Printer / Computer / Copier / Laptop Rentals & Sales',
    description: 'Flexible rental and purchase options for all your essential office hardware.',
    iconPath: '/printer.jpg',
    gradient: 'from-blue-400 to-indigo-500',
    bgColor: 'bg-blue-50',
    iconBg: 'bg-blue-500',
    borderColor: 'border-blue-100',
    hoverBorder: 'hover:border-blue-200',
    textColor: 'text-gray-800',
    linkColor: 'text-blue-600 hover:text-blue-700'
  },
  {
    key: 'amc_support', href: '/services/printer-amc',
    title: 'AMC & Maintenance Support',
    description: 'Annual maintenance contracts and quick support to ensure minimal downtime for your equipment.',
    iconPath: '/preferences.jpg',
    gradient: 'from-purple-400 to-violet-500',
    bgColor: 'bg-purple-50',
    iconBg: 'bg-purple-500',
    borderColor: 'border-purple-100',
    hoverBorder: 'hover:border-purple-200',
    textColor: 'text-gray-800',
    linkColor: 'text-purple-600 hover:text-purple-700'
  },
];

export default function ServicesOverview() {
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const accent = {
    recycling: {
      glow: 'hover:shadow-emerald-300/60',
      header: 'from-emerald-500 to-green-500',
      ring: 'ring-emerald-200'
    },
    rentals_sales: {
      glow: 'hover:shadow-blue-300/60',
      header: 'from-blue-500 to-indigo-500',
      ring: 'ring-blue-200'
    },
    amc_support: {
      glow: 'hover:shadow-purple-300/60',
      header: 'from-purple-500 to-violet-500',
      ring: 'ring-purple-200'
    }
  } as const;

  const previews: Record<string, React.ReactNode> = {
    recycling: (
      <div className="text-left text-sm text-gray-700 space-y-2">
        <p className="font-semibold">♻ LaserJet (Toner) Cartridge Remanufacturing – Overview</p>
        <p className="font-medium">1. Collection & Sorting:</p>
        <p>Used toner cartridges are collected and sorted by brand/model; intact units go to remanufacturing, damaged ones to material recycling.</p>
        <p className="font-medium">2. Disassembly:</p>
        <p>Cartridges are opened; reusable parts (drum, rollers, blades, seals) are separated; non-usable components are set aside for recycling.</p>
        <p className="font-medium">3. Cleaning & Refilling (Remanufacturing path):</p>
        <p>Residual toner is vacuum-cleaned, premium toner is filled, worn components replaced, resealed and test-printed for quality.</p>
      </div>
    ),
    rentals_sales: (
      <div className="text-left text-sm text-gray-700 space-y-2">
        <p>Various types of desktops and printers available; order within your budget. Brands: HP, DELL, BROTHER, LENOVO.</p>
        <p className="font-medium">1) Any Product Rentals & Sales (Except Copier Machines)</p>
        <p>• Purchase: dispatch after PO + 50% advance; balance per agreed terms.</p>
        <p>• Rental: setup after PO for one year (based on monthly rental) + security cheque for full value. Minimum rental period 3 years.</p>
        <a href="/contact" className="text-emerald-700 hover:text-emerald-800 font-medium">Confirm payment terms with our team</a>
      </div>
    ),
    amc_support: (
      <div className="text-left text-sm text-gray-700 space-y-2">
        <p>Dedicated team addresses issues promptly. AMC minimum period: one year. We take full responsibility for printers and cartridges; standby printer provided if a device is down. Terms and conditions apply.</p>
      </div>
    )
  };

  return (
    <section className="relative w-full bg-white overflow-visible py-20 sm:py-28">
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0 0 0) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>
      
      {/* Main Content Container */}
      <div className="relative mx-auto max-w-7xl px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <span className="service-badge text-sm font-accent font-medium text-emerald-700 bg-emerald-50 px-5 py-2.5 rounded-full mb-6 inline-block border border-emerald-100">
              Services Overview
            </span>
          </div>
          <h2 className="service-title text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-800 mb-5 leading-tight">
            Comprehensive solutions for all your technology needs
          </h2>
          <p className="service-description text-base sm:text-lg font-sans text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We provide end-to-end IT services to optimize your business operations and efficiency.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div 
              key={service.key} 
              className={`service-card group relative overflow-visible flex flex-col items-center text-center p-8 lg:p-10 bg-white/90 backdrop-blur-sm rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border ${service.borderColor} ${service.hoverBorder} transform hover:-translate-y-2 focus-within:-translate-y-2 ${accent[service.key as keyof typeof accent].glow}`}
              onPointerEnter={event => event.pointerType === "mouse" && setHoverKey(service.key)}
              onPointerLeave={event => event.pointerType === "mouse" && setHoverKey(null)}
              onClick={() => setHoverKey(prev => prev === service.key ? null : service.key)}
              tabIndex={0}
            >
              {/* subtle overlay on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/0 via-white/0 to-gray-50/60 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {/* Icon badge with softer design */}
              <div className={`service-icon w-20 h-20 mb-6 ${service.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-105 transition-all duration-300`}>
                <div className={`${service.iconBg} w-14 h-14 rounded-xl flex items-center justify-center shadow-sm`}>
                  {typeof service.iconPath === 'string' && service.iconPath.startsWith('/') ? (
                    <Image
                      src={service.iconPath}
                      alt="service icon"
                      width={28}
                      height={28}
                      className="w-7 h-7 [filter:brightness(0)_invert(1)]"
                      priority
                    />
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden>
                      <path d={service.iconPath as string} />
                    </svg>
                  )}
                </div>
              </div>

              <div className="service-content">
                <h3 className={`text-xl font-heading font-semibold ${service.textColor} mb-3 leading-snug`}>
                  {service.title}
                </h3>
                <p className="text-gray-600 font-sans leading-relaxed text-sm mb-5">
                  {service.description}
                </p>
              </div>
              
              {/* Learn More Link */}
              <Link
                href={service.href}
                className={`service-link mt-auto inline-flex items-center px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 ${service.linkColor} font-accent font-medium text-sm transition-all duration-300`}
              >
                Explore Details
                <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Hover Preview */}
              <div className={`relative mt-4 w-full lg:absolute lg:bottom-full lg:left-1/2 lg:-translate-x-1/2 lg:mb-4 lg:mt-0 lg:w-auto z-30 ${hoverKey === service.key ? 'opacity-100 scale-100 -translate-y-0' : 'hidden lg:block opacity-0 scale-95 translate-y-2 pointer-events-none'} transition-all duration-300`}>
                <div className={`relative w-full lg:w-[min(30vw,400px)] rounded-3xl shadow-2xl ring-1 ${accent[service.key as keyof typeof accent].ring}`}
                >
                  {/* gradient border wrapper */}
                  <div className={`rounded-3xl p-[1px] bg-gradient-to-r ${accent[service.key as keyof typeof accent].header}`}>
                    <div className="rounded-[calc(1.5rem-1px)] bg-white/90 backdrop-blur-xl">
                      {/* header bar */}
                      <div className={`rounded-t-[calc(1.5rem-1px)] px-5 py-3 text-left text-white bg-gradient-to-r ${accent[service.key as keyof typeof accent].header}`}>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex w-7 h-7 items-center justify-center bg-white/20 rounded-lg">
                            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                          </span>
                          <span className="font-semibold text-sm">{services.find(s => s.key === service.key)?.title}</span>
                        </div>
                      </div>
                      {/* body */}
                      <div className="px-5 py-4 max-h-[60vh] overflow-auto">
                        {previews[service.key]}
                      </div>
                    </div>
                  </div>
                  {/* Arrow */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/95 backdrop-blur-md rotate-45 ring-1 ring-gray-200"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}