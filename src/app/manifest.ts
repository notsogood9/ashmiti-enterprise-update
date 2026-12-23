import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: "Ashmiti",
    description:
      "Printer rental, remanufactured toner cartridges, AMC, and IT equipment in Vadodara, Gujarat.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#15803d",
    icons: [
      { src: "/logo.png", sizes: "192x192", type: "image/png" },
      { src: "/hero.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
