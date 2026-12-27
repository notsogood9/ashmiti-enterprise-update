import { absoluteUrl, jsonLd, pageMetadata } from '@/lib/seo';
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import AboutHero from '../componets/aboutHero'
import TimelineSection from '../componets/timelineSection'
import TeamSection from '../componets/teamSection'
import ServiceAreas from '../componets/serviceAreas'
import ClienteleSection from '../componets/clienteleSection'
import OurPromises from '../componets/ourPromises'
import TestimonialSection from '../componets/testimonialSection'
import AddressLocation from '../componets/addressLocation'
import CartridgeTestingProcess from '../componets/CartridgeTestingProcess'

const credentials = [
  { label: "GST Registered", detail: "Compliant B2B tax invoicing", logo: "/credentials/gst.webp", alt: "GST India logo" },
  { label: "MSME Registered", detail: "Verified Indian enterprise", logo: "/credentials/msme.webp", alt: "Ministry of MSME India logo" },
  { label: "GeM Registered", detail: "Government e-Marketplace seller", logo: "/credentials/gem.webp", alt: "GeM Government e-Marketplace logo" },
  { label: "Baroda IT Association", detail: "Active industry member", logo: "/credentials/bita.webp", alt: "Baroda IT Association (BITA) logo" },
  { label: "Gujarat Govt. Recognised", detail: "Approved regional supplier", logo: "/credentials/gujarat-govt.webp", alt: "Government of Gujarat official seal" },
];

const facilityPhotos = [
  {
    src: "/aboutImages/reception-desk.webp",
    alt: "Ashmiti Enterprise reception desk with team member in Vadodara",
    title: "Reception & Consultation Desk",
    caption: "Client reception at 403/A Lalita Tower, Dinesh Mill Road, Jetalpur, Vadodara.",
  },
  {
    src: "/aboutImages/workshop-1600.webp",
    alt: "Printer repair and diagnostic workshop bench at Ashmiti Enterprise Vadodara",
    title: "Service & Repair Workshop",
    caption: "In-house diagnostic bench for laser printers, MFPs, and preventive AMC servicing.",
  },
  {
    src: "/aboutImages/remanufacturing-1600.webp",
    alt: "Technician rebuilding and print-testing laser toner cartridges at Ashmiti Enterprise",
    title: "Cartridge Remanufacturing Area",
    caption: "Dedicated remanufacturing station for multi-cycle print testing and component upgrades.",
  },
  {
    src: "/aboutImages/warehouse-inventory.webp",
    alt: "Stock inventory of printers and toner cartridges on shelves at Ashmiti Enterprise",
    title: "Warehouse & Stock Inventory",
    caption: "Ready stock of laser printers, MFPs, remanufactured cartridges, and spare parts.",
  },
  {
    src: "/aboutImages/signboard-1200.webp",
    alt: "Ashmiti Enterprise office signboard at 403/A Lalita Tower, Vadodara",
    title: "Vadodara Headquarters",
    caption: "Ashmiti Enterprise office entrance in Jetalpur, Vadodara.",
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "About Us", item: absoluteUrl("/aboutus") },
  ],
};

function AboutUs() {
  return (
    <div className='w-full overflow-x-hidden'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(aboutSchema) }}
      />
      <AboutHero />

      {/* Credentials Strip */}
      <section className="py-6 sm:py-10 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {credentials.map(({ label, detail, logo, alt }) => (
              <div key={label} className="p-1.5 sm:p-2 text-center min-w-0">
                <div className="client-logo-box mx-auto mb-2.5 h-16 sm:h-[72px] w-full max-w-[160px] rounded-lg p-2.5 sm:p-3">
                  <div className="relative h-full w-full">
                    <Image
                      src={logo}
                      alt={alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      sizes="(max-width: 640px) 140px, 160px"
                      className="object-contain mix-blend-multiply"
                    />
                  </div>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">{label}</div>
                <div className="hidden sm:block text-xs text-gray-600 mt-1">{detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proprietor Story & 2.5x Cartridge Testing Process */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-md">
                <Image
                  src="/aboutImages/director-1600.webp"
                  alt="Ramnath Mishra, Proprietor of Ashmiti Enterprise in Vadodara"
                  fill
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-800 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-4">
                Founder &amp; Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Ramnath Mishra — Built on Trust &amp; Patience Since 2002
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Proprietor <strong>Ramnath Mishra</strong> founded Ashmiti Enterprise in 2002 with a clear conviction: in business,{" "}
                <strong>trust and patience are the biggest deal makers</strong>. Rather than rushing cheap refills that fail after two cycles,
                Ashmiti built a disciplined, in-house testing and remanufacturing process.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Over 20+ years, that same patience and transparency have shaped our printer rental, Annual Maintenance Contract (AMC),
                and B2B IT hardware services across Vadodara and Gujarat.
              </p>
              <Link
                href="/services/remanufactured-cartridge"
                className="inline-flex items-center px-5 py-3 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
              >
                Explore Remanufactured Cartridges
              </Link>
            </div>
          </div>

          <CartridgeTestingProcess />
        </div>
      </section>

      {/* 5 Real Office & Facility Photos */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Inside Our Vadodara Facility
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Real photographs from our reception, service workshop, cartridge testing area, and warehouse at Lalita Tower, Jetalpur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilityPhotos.map((photo, idx) => (
              <figure
                key={photo.src}
                className={`bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm ${
                  idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className={`relative w-full ${idx === 0 ? "h-64 sm:h-80" : "h-56 sm:h-64"}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    sizes={idx === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 sm:p-5">
                  <div className="text-base font-bold text-gray-900">{photo.title}</div>
                  <p className="text-sm text-gray-600 mt-1">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <TimelineSection />
      <TeamSection />
      <ServiceAreas />
      <ClienteleSection />
      <OurPromises />

      <AddressLocation />
      <TestimonialSection />
    </div>
  )
}

export default AboutUs

export const metadata = pageMetadata(
  "About Us – Vadodara Printing Experts",
  "Trusted in Vadodara since 2002 for laser toner remanufacturing, printer rentals, AMC repairs, and office IT equipment across Gujarat and GIDC estates.",
  "/aboutus"
);
