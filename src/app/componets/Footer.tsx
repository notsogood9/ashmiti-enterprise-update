

import Image from "next/image";
import Link from "next/link";

import { business, mapUrl, reviewUrl } from "@/lib/business";
import SocialLinks from "./SocialLinks";
import { LatestUpdatesButton, WhatsAppChatButton } from "./QuickInfoPopup";
import { GoogleMapsIcon, GoogleBusinessIcon } from "./GoogleBrandIcons";
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/aboutus", label: "About Us" },
    { href: "/careers", label: "Careers" },
    { href: "/services", label: "Services" },
    { href: "/services#products", label: "Products" },
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Blog" },
  ];

  const services = [
    { href: "/services/remanufactured-cartridge", label: "Toner Cartridge Refilling & Exchange" },
    { href: "/services/bulk-toner-supplier", label: "Bulk Toner Supplier Gujarat" },
    { href: "/services/printer-rental", label: "Printer Rental in Vadodara" },
    { href: "/services/printer-repair", label: "On-Site Printer Repair" },
    { href: "/services/printer-amc", label: "Printer AMC Services" },
    { href: "/services/laptop-rental", label: "Laptop & Desktop Rental" },
    { href: "/services/refurbished-products", label: "Refurbished Printers & Laptops" },
    { href: "/services/printer-it-equipment", label: "Commercial Printers & IT Equipment" },
  ];

  const supportLinks = [
    { href: "/support/faq", label: "Help Center" },
    { href: "/support/faq", label: "Help Center & FAQs" },
    { href: "/support/warranty", label: "Warranty" },
    { href: "/support/returns", label: "Returns" },
  ];

  return (
    <footer className="bg-gray-950 text-white font-sans border-t border-gray-800">
      
      {/* === MAIN FOOTER CONTENT === */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Grid: 1 col (Mobile) -> 2 cols (Tablet) -> 4 cols (Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)] gap-6 sm:gap-y-7 sm:gap-x-8">
          
          {/* 1. COMPANY INFO */}
          <div className="col-span-1 sm:col-span-2 xl:col-span-1">
            <div className="mb-5 relative w-56 sm:w-64 h-16 sm:h-20">
              <Image
                src="/hero-green-white.webp"
                alt="Ashmiti Enterprise Vadodara — light theme logo"
                fill
                className="logo-light object-contain object-left scale-[1.12] origin-left saturate-[1.2] contrast-[1.06]"
                sizes="256px"
              />
              <Image
                src="/hero-dark-blue.webp"
                alt="Ashmiti Enterprise Vadodara — dark theme logo"
                fill
                className="logo-dark object-contain object-left scale-[1.12] origin-left saturate-[1.2] contrast-[1.06]"
                sizes="256px"
              />
            </div>
            <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed max-w-sm">
              For over 20 years, Ashmiti Enterprise has been the trusted partner for businesses 
              seeking reliable, innovative technology solutions.
            </p>
            
            {/* Contact Details */}
            <div className="space-y-3 text-sm sm:text-base">
              <div className="flex items-start gap-3 group">
                <div className="shrink-0 p-2 bg-gray-800 rounded-lg group-hover:bg-green-900/30 transition-colors">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <a href={business.ctaPhoneHref} className="text-gray-300 hover:text-green-400 transition-colors block">
                    {business.ctaPhone}
                  </a>
                  <a href={business.techSupportPhoneHref} className="text-gray-300 hover:text-green-400 transition-colors block mt-1 text-sm">
                    <span className="text-gray-400">Technical Support: </span>
                    {business.techSupportPhone}
                  </a>
                  <a href={business.bulkEnquiryPhoneHref} className="text-gray-300 hover:text-green-400 transition-colors block mt-1 text-sm">
                    <span className="text-gray-400">For Bulk Enquiry: </span>
                    {business.bulkEnquiryPhone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3 group">
                <div className="shrink-0 p-2 bg-gray-800 rounded-lg group-hover:bg-green-900/30 transition-colors">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <a href={`mailto:${business.email}`} className="text-gray-300 hover:text-green-400 transition-colors block min-w-0 leading-relaxed">
                    {business.email}
                  </a>
                  <a href={`mailto:${business.secondaryEmail}`} className="text-gray-300 hover:text-green-400 transition-colors block mt-1 min-w-0 leading-relaxed">
                    {business.secondaryEmail}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 group">
                 <div className="shrink-0 p-2 bg-gray-800 rounded-lg group-hover:bg-green-900/30 transition-colors">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                 </div>
                <div className="min-w-0">
                  <address className="break-words not-italic text-sm text-gray-300 leading-relaxed">
                    Ashmiti Enterprise,<br />
                    {business.streetAddress},<br />{business.locality} - {business.postalCode}, {business.region}
                  </address>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Google Maps Directions"
                      aria-label="Google Maps Directions"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 hover:border-emerald-400 transition-colors"
                    >
                      <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                      <span className="sr-only">Google Maps Directions</span>
                    </a>
                    <a
                      href={reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Leave a Google Business Review"
                      aria-label="Leave a Google Business Review"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 hover:border-emerald-400 transition-colors"
                    >
                      <GoogleBusinessIcon className="h-4 w-4 shrink-0" />
                      <span className="sr-only">Leave a Google Business Review</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Follow Us</p>
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div className="col-span-1">
            <p className="font-heading font-normal text-xl sm:text-2xl text-white mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors text-sm block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. SERVICES */}
          <div className="col-span-1">
            <p className="font-heading font-normal text-xl sm:text-2xl text-white mb-4">Our Services</p>
            <ul className="space-y-2.5">
              {services.map((service, idx) => (
                <li key={`${service.href}-${idx}`}>
                  <Link 
                    href={service.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors text-sm block leading-snug"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. NEWSLETTER & SUPPORT */}
          <div className="col-span-1 sm:col-span-2 xl:col-span-1">
             <div className="mb-6">
               <p className="font-heading font-normal text-xl sm:text-2xl text-white mb-3">Need a quotation?</p>
               <p className="text-sm text-gray-400 mb-4">Share your printer model, quantity and location.</p>
               <div className="flex flex-wrap gap-2.5">
                 <Link href="/contact" className="inline-block rounded-lg bg-[#16803c] px-4 py-2.5 text-[15px] font-medium text-white hover:bg-[#136c33] transition-colors">Send an enquiry</Link>
                 <LatestUpdatesButton mode="updates" label="Latest Updates" />
                 <WhatsAppChatButton label="WhatsApp" />
               </div>
               <p className="mt-2.5 text-xs text-gray-400">Occasional product &amp; offer emails only — no daily emails.</p>
             </div>
            {/* Support Links */}
            <div>
                 <p className="font-heading font-normal text-lg sm:text-xl text-gray-200 mb-3">Support</p>
                 <div className="grid grid-cols-2 gap-2">
                    {supportLinks.map((support, idx) => (
                        <Link 
                            key={idx} 
                            href={support.href}
                            className="text-gray-400 hover:text-emerald-400 text-sm transition-colors"
                        >
                            {support.label}
                        </Link>
                    ))}
                 </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 px-5 py-4 text-center text-xs sm:text-sm text-gray-400">
        <span className="font-semibold text-gray-300">Serving Vadodara &amp; Industrial Belts: </span>
        {business.vadodaraAreas.join(" · ")} — plus Ahmedabad, Surat, Rajkot, Mahesana &amp; enterprise clients across India.
      </div>
      <div className="border-t border-gray-700 px-5 py-6 text-center text-sm text-gray-300"><strong>Visiting and support hours: </strong>{business.hoursNote}</div>
      {/* === BOTTOM BAR === */}
      <div className="bg-black py-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row justify-between items-center gap-4">
          
          {/* Copyright */}
          <div className="flex items-center text-gray-300 text-xs sm:text-sm">
             <span>© {currentYear} Ashmiti Enterprise. All rights reserved.</span>
          </div>
          
          <details className="text-xs text-gray-400">
            <summary className="cursor-pointer">Image credits</summary>
            <p className="mt-2 text-xs text-gray-300">
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Toner_Cartridge.jpg">Toner Cartridge by FairToner</a>
          {" · Resized WebP · "}
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
          </p>
          </details>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
            {[{ label: "Contact", href: "/contact" }, { label: "Service FAQs", href: "/support/faq" }, { label: "Sitemap", href: "/sitemap.xml" }].map(item => <Link key={item.href} href={item.href} className="hover:text-green-400">{item.label}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
