import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, findPost } from "@/lib/blog-posts";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import ShareButtons from "./ShareButtons";
export function generateStaticParams() { return blogPosts.map(post => ({ id: post.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; const post = findPost(id);
  if (!post) return { title: "Guide not found", robots: { index: false, follow: false } };
  const metadata = pageMetadata(post.title, post.excerpt, `/blog/${post.id}`);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.publishedDate, modifiedTime: post.modifiedDate, images: [{ url: absoluteUrl(post.image), alt: post.title }] }, twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [absoluteUrl(post.image)] } };
}
export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const post = findPost(id); if (!post) notFound();
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", headline: post.title, description: post.excerpt, image: absoluteUrl(post.image), datePublished: post.publishedDate, dateModified: post.modifiedDate, author: { "@type": "Organization", name: post.author, url: absoluteUrl("/aboutus") }, publisher: { "@id": absoluteUrl("/#business") }, mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/blog/${id}`) } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/blog") }, { "@type": "ListItem", position: 3, name: post.title, item: absoluteUrl(`/blog/${id}`) }] },
  ] };
  return <article className="pt-32 pb-16 px-4"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} /><div className="max-w-4xl mx-auto"><nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-8"><Link href="/" className="underline">Home</Link> / <Link href="/blog" className="underline">Guides</Link> / <span aria-current="page">{post.category}</span></nav>
    <h1 className="text-3xl sm:text-4xl font-bold mb-5">{post.title}</h1><p className="text-gray-600 mb-4">{post.excerpt}</p><p className="text-sm text-gray-500 mb-8">{post.author} · Updated <time dateTime={post.modifiedDate}>{post.modifiedDate}</time> · {post.readTime}</p>
    <div className="relative h-64 sm:h-80 mb-10 overflow-hidden rounded-xl"><Image src={post.image} alt={post.title} fill sizes="(max-width: 896px) 100vw, 896px" className="object-cover" /></div>
    <div className="space-y-8">{post.sections.map(section => <section key={section.heading}><h2 className="text-2xl font-bold mb-3">{section.heading}</h2><p className="text-gray-700 leading-relaxed">{section.text}</p></section>)}</div>
    <aside className="bg-green-50 rounded-xl p-6 my-10"><h2 className="text-2xl font-bold mb-3">Discuss your office requirements</h2><p className="text-gray-700 mb-4">Share your equipment model, location and requirements with our team.</p><div className="flex flex-wrap gap-5"><Link href={post.service} className="text-emerald-800 underline">Explore the related service</Link><Link href="/contact" className="text-emerald-800 underline">Send an enquiry</Link></div></aside>
    <ShareButtons title={post.title} /><Link href="/blog" className="inline-block mt-6 text-emerald-800 underline">Back to all guides</Link>
  </div></article>;
}
