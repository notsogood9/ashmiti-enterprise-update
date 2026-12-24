"use client";

import React from 'react';
import EnquiryForm from '@/app/componets/EnquiryForm';
import SocialLinks from '@/app/componets/SocialLinks';
import { business, mapUrl, reviewUrl } from '@/lib/business';
import { GoogleMapsIcon, GoogleBusinessIcon } from '@/app/componets/GoogleBrandIcons';
import Link from 'next/link';


export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white to-blue-50/30">
      {/* Hero Section */}
      <section className="pt-24 pb-10 sm:pt-28 sm:pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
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
              Have questions about our services or need technical support? Reach out to our team and we&apos;ll respond as quickly as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-3">{business.hoursNote}</p>
              <a href={business.ctaPhoneHref} className="text-emerald-600 font-medium hover:text-emerald-700 block mb-1">
                {business.ctaPhone}
              </a>
              <a href={business.phoneHref} className="text-emerald-600 font-medium hover:text-emerald-700 block">
                {business.phone}
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-3">Send us your requirements</p>
              <a href="mailto:sales@ashmitienterprise.com" className="text-emerald-600 font-medium hover:text-emerald-700 block mb-1">
                sales@ashmitienterprise.com
              </a>
              <a href="mailto:info@ashmitienterprise.com" className="text-emerald-600 font-medium hover:text-emerald-700 block">
                info@ashmitienterprise.com
              </a>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-3">Our Vadodara Head Office</p>
              <address className="not-italic text-gray-700 font-medium leading-relaxed mb-3">
                Ashmiti Enterprise,<br />
                {business.streetAddress},<br />{business.locality} - {business.postalCode}, {business.region}
              </address>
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
            </div>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-heading font-bold text-gray-800 mb-6">Send us a Message</h2>
              <EnquiryForm source="Contact page" />
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 border border-emerald-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">Quick Support</h3>
                <p className="text-gray-600 mb-6">
                  Need immediate assistance? Our support team is ready to help you with any technical issues or questions.
                </p>
                <a
                  href={business.ctaPhoneHref}
                  className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now: {business.ctaPhone}
                </a>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-3">Connect With Us</h3>
                <p className="text-gray-600 mb-4 text-sm">Reach out to Ashmiti Enterprise on WhatsApp or follow our social channels.</p>
                <SocialLinks variant="light" />
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">Business Hours</h3>
                <p className="text-gray-600">{business.hoursNote}</p>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-blue-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">Service Areas</h3>
                <p className="text-gray-600 mb-4">
                  We provide services across multiple states in India including:
                </p>
                <div className="flex flex-wrap gap-2">{["Maharashtra", "Gujarat", "Karnataka", "Delhi NCR", "Tamil Nadu", "Rajasthan"].map(state => <span key={state} className="rounded-full bg-blue-50 px-3 py-1 text-sm">{state}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-center pb-4">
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
      </div>
      {/* Map Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-gray-800 mb-4">Find Us on Map</h2>
            <p className="text-gray-600">Visit our office for in-person consultations</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200" style={{ height: '500px' }}>
            <iframe 
              src={`https://maps.google.com/maps?q=${encodeURIComponent(`${business.name}, ${business.streetAddress}, ${business.locality} ${business.postalCode}`)}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 'none', display: 'block' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ashmiti Enterprise location in Vadodara"
            />
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      
    </div>
  );
}
