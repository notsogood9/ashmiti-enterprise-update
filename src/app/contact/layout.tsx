import { absoluteUrl, jsonLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  "Contact Ashmiti Enterprise in Vadodara",
  "Call or send an enquiry about printer rental, cartridge refilling, AMC and IT equipment. Find Ashmiti Enterprise at 403/A Lalita Tower, Jetalpur, Vadodara.",
  "/contact"
);

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact Ashmiti Enterprise in Vadodara",
      url: absoluteUrl("/contact"),
      mainEntity: { "@id": absoluteUrl("/#business") },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Contact", item: absoluteUrl("/contact") },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(contactSchema) }}
      />
      {children}
    </>
  );
}
