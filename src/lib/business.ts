// Central source of public business information. Confirm any changes with the owner.
// Representative PINs for service enquiries, not additional business locations.
export const localServiceAreas = [
  { name: "Jetalpur", pin: "390007" },
  { name: "Alkapuri", pin: "390007" },
  { name: "Sayajigunj", pin: "390020" },
  { name: "Gorwa", pin: "390016" },
  { name: "Makarpura GIDC", pin: "390010" },
];

export const business = {
  name: "Ashmiti Enterprise",
  googlePlaceId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim() || "ChIJray95kjJXzkR7anqsdFpZak",
  foundingYear: "2002",
  phone: "+91 98245 41188",
  phoneHref: "tel:+919824541188",
  secondaryPhone: "+91 98980 55058",
  secondaryPhoneHref: "tel:+919898055058",
  techSupportPhone: "+91 98245 41188",
  techSupportPhoneHref: "tel:+919824541188",
  bulkEnquiryPhone: "+91 98245 41183",
  bulkEnquiryPhoneHref: "tel:+919824541183",
  ctaPhone: "+91 98980 55058",
  ctaPhoneHref: "tel:+919898055058",
  ctaWhatsappHref: "https://wa.me/919898055058",
  email: "sales@ashmitienterprise.com",
  secondaryEmail: "info@ashmitienterprise.com",
  streetAddress: "403/A Lalita Tower, Dinesh Mill Road, Jetalpur",
  locality: "Vadodara",
  region: "Gujarat",
  postalCode: "390007",
  geo: { latitude: 22.3094, longitude: 73.1753 },
  hoursNote: "Mon–Sat: 10:00 AM – 6:00 PM. Sunday: Closed (holiday).",
  vadodaraAreas: [
    ...localServiceAreas.map(({ name }) => name),
    "Savli GIDC",
    "Nandesari GIDC",
    "Gotri",
    "Waghodia",
    "Halol",
    "Ankleshwar",
    "Bharuch",
  ],
  formEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/xovgwkeq",
  socialLinks: [
    { name: "WhatsApp", href: "https://wa.me/919898055058" },
    { name: "X", href: "https://x.com/ashmitionline" },
    { name: "Facebook", href: "https://www.facebook.com/share/1CxG9TBUFA/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/ashmiti-enterprise/" },
  ],
};
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.streetAddress}, ${business.locality} ${business.postalCode}`)}&query_place_id=${encodeURIComponent(business.googlePlaceId)}`;
export const reviewUrl = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(business.googlePlaceId)}`;
export const whatsappHref = (message: string) =>
  `${business.ctaWhatsappHref}?text=${encodeURIComponent(message)}`;
