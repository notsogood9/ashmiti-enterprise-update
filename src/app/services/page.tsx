import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import ServiceHero from "../componets/serviceHero";
import ServicesOverview from "../componets/servicesOverview";

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Solutions", item: absoluteUrl("/services") },
  ],
};

function OurOfferingsPage() {
  return (
    <div className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(servicesSchema) }}
      />
      <ServiceHero />
      <ServicesOverview />
    </div>
  );
}

export default OurOfferingsPage;

export const metadata = pageMetadata(
  "Computer & Printer Services in Vadodara",
  "Find computer repair and supply, printer and laptop rentals, laser printer service, AMC, toner refilling and refurbished IT equipment in Vadodara.",
  "/services"
);
