import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/cartridge-finder", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/remanufactured-cartridge", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/bulk-toner-supplier", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/printer-rental", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/printer-repair", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/printer-amc", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/laptop-rental", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/printer-it-equipment", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/refurbished-products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/aboutus", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.7 },
  { path: "/support/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/support/warranty", changeFrequency: "yearly", priority: 0.6 },
  { path: "/support/returns", changeFrequency: "yearly", priority: 0.6 },
];

const SITE_LAST_MODIFIED = "2027-01-01";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
      url: absoluteUrl(path),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
    })),
    ...blogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.id}`),
      lastModified: post.modifiedDate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
