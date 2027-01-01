"use client";

import AreaFinder from "./AreaFinder";
import Link from "next/link";
import EnquiryForm from "@/app/componets/EnquiryForm";
import SocialLinks from "@/app/componets/SocialLinks";
import { business, mapUrl, reviewUrl } from "@/lib/business";
import { GoogleMapsIcon, GoogleBusinessIcon } from "@/app/componets/GoogleBrandIcons";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-10 sm:pt-28 sm:pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-gray-500 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Contact</span>
          </nav>

          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              Vadodara Head Office · Support &amp; Enquiries
            </p>
            <h1 className="font-heading font-normal text-gray-950 mb-4">
              Contact Ashmiti Enterprise
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              <Link className="underline" href="#contact-details">Call or send an enquiry</Link>, or look up your locality below.
            </p>
          </div>
        </div>
      </section>

      <AreaFinder />

      {/* Contact Info Cards + Form & Details */}
      <section id="contact-details" className="scroll-mt-24 py-10 sm:py-16 bg-[#f8f9f8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="sr-only">Contact details</h2>
          {/* 3 Equal-Height Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
            {/* Phone */}
            <article className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6">
              <div>
                <div className="w-11 h-11 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="font-heading font-normal text-gray-950 mb-1.5">Call us</h3>
                <p className="text-sm text-gray-600 mb-4">{business.hoursNote}</p>
              </div>
              <div className="space-y-1 text-sm font-medium">
                <a href={business.ctaPhoneHref} className="text-emerald-700 hover:text-emerald-800 block">
                  {business.ctaPhone}
                </a>
                <a href={business.techSupportPhoneHref} className="text-emerald-700 hover:text-emerald-800 block pt-0.5">
                  <span className="text-gray-600 font-normal">Technical Support: </span>
                  {business.techSupportPhone}
                </a>
                <a href={business.bulkEnquiryPhoneHref} className="text-emerald-700 hover:text-emerald-800 block pt-0.5">
                  <span className="text-gray-600 font-normal">For Bulk Enquiry: </span>
                  {business.bulkEnquiryPhone}
                </a>
              </div>
            </article>

            {/* Email */}
            <article className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6">
              <div>
                <div className="w-11 h-11 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-heading font-normal text-gray-950 mb-1.5">Email us</h3>
                <p className="text-sm text-gray-600 mb-4">Send us your equipment or cartridge requirements</p>
              </div>
              <div className="space-y-1 text-sm font-medium">
                <a href={`mailto:${business.email}`} className="text-emerald-700 hover:text-emerald-800 block">
                  {business.email}
                </a>
                <a href={`mailto:${business.secondaryEmail}`} className="text-emerald-700 hover:text-emerald-800 block">
                  {business.secondaryEmail}
                </a>
              </div>
            </article>

            {/* Location */}
            <article className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6">
              <div>
                <div className="w-11 h-11 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-heading font-normal text-gray-950 mb-1.5">Visit us</h3>
                <address className="not-italic text-sm text-gray-600 leading-relaxed mb-4">
                  Ashmiti Enterprise, {business.streetAddress}, {business.locality} - {business.postalCode}, {business.region}
                </address>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open Ashmiti Enterprise on Google Maps"
                  aria-label="Open Ashmiti Enterprise on Google Maps"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:border-gray-900 transition-colors"
                >
                  <GoogleMapsIcon className="h-5 w-5 shrink-0" />
                  <span className="sr-only">Open Ashmiti Enterprise on Google Maps</span>
                </a>
                <a
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Leave a Google Business Review"
                  aria-label="Leave a Google Business Review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:border-gray-900 transition-colors"
                >
                  <GoogleBusinessIcon className="h-5 w-5 shrink-0" />
                  <span className="sr-only">Leave a Google Business Review</span>
                </a>
              </div>
            </article>
          </div>

          {/* Balanced 2-Column Form (7 cols) & Info Stack (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h2 className="font-heading font-normal text-gray-950 mb-2">Send us a message</h2>
              <p className="text-sm text-gray-600 mb-6">
                Share your printer model, cartridge code, or rental requirement for a tailored quotation.
              </p>
              <EnquiryForm source="Contact page" />
            </div>

            {/* Right Info Stack */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-heading font-normal text-gray-950 mb-2">Quick support</h3>
                <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                  Need immediate assistance with a printer fault, cartridge refill, or urgent delivery? Call our Vadodara desk directly.
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={business.ctaPhoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-(--accent) px-5 py-3 text-[15px] font-medium text-white hover:bg-(--accent-hover) transition-colors min-h-11"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Call Now: {business.ctaPhone}</span>
                  </a>
                  <a
                    href={business.techSupportPhoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-800 hover:border-gray-900 transition-colors min-h-11"
                  >
                    <span>Technical Support: {business.techSupportPhone}</span>
                  </a>
                  <a
                    href={business.bulkEnquiryPhoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-800 hover:border-gray-900 transition-colors min-h-11"
                  >
                    <span>For Bulk Enquiry: {business.bulkEnquiryPhone}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-heading font-normal text-gray-950 mb-2">Connect with us</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Reach out on WhatsApp or follow Ashmiti Enterprise on our social channels.
                </p>
                <SocialLinks variant="light" />
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-heading font-normal text-gray-950 mb-2">Business hours</h3>
                <p className="text-sm text-gray-600">{business.hoursNote}</p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-heading font-normal text-gray-950 mb-2">Service areas</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Serving Vadodara, GIDC industrial estates, and enterprise clients across India:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Gujarat", "Maharashtra", "Madhya Pradesh", "Rajasthan", "Delhi NCR", "Haryana", "Punjab"].map((state) => (
                    <span
                      key={state}
                      className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
                    >
                      {state}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-2">
                {business.locality}, {business.region}
              </p>
              <h2 className="font-heading font-normal text-gray-950 mb-1.5">Find us on map</h2>
              <p className="text-sm sm:text-base text-gray-600">
                Visit our Lalita Tower head office in Jetalpur for in-person consultations.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open address in Google Maps"
                aria-label="Open address in Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:border-gray-900 transition-colors"
              >
                <GoogleMapsIcon className="h-5 w-5 shrink-0" />
                <span className="sr-only">Open address in Google Maps</span>
              </a>
              <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Leave a Google Business Review"
                aria-label="Leave a Google Business Review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:border-gray-900 transition-colors"
              >
                <GoogleBusinessIcon className="h-5 w-5 shrink-0" />
                <span className="sr-only">Leave a Google Business Review</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 h-[340px] sm:h-[440px] lg:h-[480px]">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(`${business.name}, ${business.streetAddress}, ${business.locality} ${business.postalCode}`)}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: "none", display: "block" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ashmiti Enterprise location in Vadodara"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
