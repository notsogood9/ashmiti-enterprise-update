import Link from "next/link";
import { business } from "@/lib/business";
import { serviceDetails } from "@/lib/service-details";
import { absoluteUrl, jsonLd } from "@/lib/seo";

export default function ServiceDetails({ slug }: { slug: keyof typeof serviceDetails }) {
  const service = serviceDetails[slug];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        url: absoluteUrl(`/services/${slug}`),
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: [
          { "@type": "City", name: "Vadodara" },
          { "@type": "State", name: "Gujarat" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Our Offerings", item: absoluteUrl("/services") },
          { "@type": "ListItem", position: 3, name: service.title, item: absoluteUrl(`/services/${slug}`) },
        ],
      },
    ],
  };

  return (
    <section className="py-14 bg-gray-50 px-4 border-t border-gray-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
      />
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">{service.title}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {service.sections.map((section) => (
            <div key={section.heading} className="rounded-xl bg-white border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{section.heading}</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>

        {/* Local Vadodara & GIDC Service Coverage */}
        <div className="mt-8 rounded-xl bg-green-50/70 border border-green-200 p-5 text-sm text-gray-700">
          <strong className="text-gray-900">Local service coverage across Vadodara (Baroda) &amp; nearby industrial belts:</strong>{" "}
          {business.vadodaraAreas.join(", ")} — plus multi-city enterprise support across Gujarat (Ahmedabad, Surat, Rajkot, Mahesana) and partner states.
        </div>

        <div className="flex flex-wrap items-center gap-5 mt-8">
          <Link
            href="/contact"
            className="bg-green-700 text-white rounded-lg px-6 py-3 text-sm font-semibold hover:bg-green-800 transition-colors"
          >
            Request a quotation
          </Link>
          <Link
            href="/support/faq"
            className="py-3 text-sm font-semibold text-emerald-800 underline hover:text-emerald-900"
          >
            Read service FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
