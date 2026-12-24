import { blogPosts } from "@/lib/blog-posts";
import BlogList from "./BlogList";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Printer & Toner Guides – Vadodara",
  "Compare toner prices, check printer repair charges and troubleshoot ink cartridges. Find advice on refilling, rentals and printer service in Vadodara.",
  "/blog"
);

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/blog") },
  ],
};

export default function BlogPage() {
  const posts = blogPosts.map(post => ({ id: post.id, title: post.title, excerpt: post.excerpt, category: post.category, image: post.image, readTime: post.readTime, important: "important" in post && post.important }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogSchema) }} />
      <BlogList posts={posts} />
    </>
  );
}
