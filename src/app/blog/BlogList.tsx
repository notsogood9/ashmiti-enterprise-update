"use client";
import { useState } from "react";
import BlogCard, { type PostSummary } from "./BlogCard";
import styles from "./blog.module.css";
import Link from "next/link";
export default function BlogList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All");
  const filtered = posts.filter(post => (category === "All" || post.category === category) && `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()));
  return <div className={`${styles.listing} pt-24 sm:pt-28 pb-12 px-5 sm:px-6 lg:px-8 bg-[#f8f9f8] min-h-screen`}><div className="max-w-7xl mx-auto"><nav className="text-xs sm:text-sm text-gray-500 mb-6 flex items-center gap-2" aria-label="Breadcrumb"><Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link><span className="text-gray-300">/</span><span className="text-gray-900 font-medium" aria-current="page">Guides</span></nav><p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Resources · Vadodara</p><h1 className="font-heading font-normal text-gray-950 mb-3">Printer advice and office IT guides</h1><p className="text-gray-600 mb-6 max-w-2xl">Practical <strong className="font-medium text-gray-800">printer maintenance, toner refilling, and AMC guides</strong> to help Vadodara office teams compare options.</p>
    <label className="block font-semibold mb-2" htmlFor="blog-search">Search guides</label><input id="blog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} className="w-full max-w-xl bg-white border border-gray-300 rounded-lg px-4 py-3 mb-5" placeholder="Printer maintenance, rental, AMC…" />
    <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter guides by topic">{["All", ...new Set(posts.map(post => post.category))].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 ${category === item ? "bg-green-700 text-white" : "bg-white border border-gray-300"}`}>{item}</button>)}</div>
    <p role="status" className="text-sm text-gray-600 mb-4">{filtered.length} guides found</p><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((post, idx) => <BlogCard key={post.id} post={post} priority={idx === 0} />)}</div>
    {filtered.length === 0 && <p className="py-8">Try another search or select All topics.</p>}
  </div></div>;
}
