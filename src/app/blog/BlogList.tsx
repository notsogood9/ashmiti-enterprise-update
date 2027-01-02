"use client";
import { useState } from "react";
import BlogCard, { type PostSummary } from "./BlogCard";
import styles from "./blog.module.css";
import Link from "next/link";
export default function BlogList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All");
  const filtered = posts.filter(post => (category === "All" || post.category === category) && `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()));
  return <div className={`${styles.listing} pt-24 sm:pt-28 pb-12 px-5 sm:px-6 lg:px-8 bg-[#f8f9f8] min-h-screen`}><div className="max-w-7xl mx-auto"><nav className="text-xs sm:text-sm text-gray-500 mb-6 flex items-center gap-2" aria-label="Breadcrumb"><Link href="/" className="hover:text-emerald-700 transition-colors">Home</Link><span className="text-gray-300">/</span><span className="text-gray-900 font-medium" aria-current="page">Guides</span></nav><p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">Resources · Vadodara</p><h1 className="font-heading font-normal text-gray-950 mb-3">Printer advice and office IT guides</h1><p className="text-gray-600 mb-6 max-w-2xl">Practical <strong className="font-medium text-gray-800">printer maintenance, toner refilling, and AMC guides</strong> to help Vadodara office teams compare options.</p>
    <label className="block font-semibold mb-2" htmlFor="blog-search">Search guides</label><input id="blog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} className="search-pill-box w-full max-w-xl bg-transparent border border-gray-300/80 rounded-[9999px] px-5 py-3 mb-5 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.12)] transition focus:border-emerald-600/70 focus:ring-2 focus:ring-emerald-600/15 focus:outline-none" placeholder="Printer maintenance, rental, AMC…" />
    <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter guides by topic">{["All", ...new Set(posts.map(post => post.category))].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 ${category === item ? "bg-green-700 text-white" : "bg-white border border-gray-300"}`}>{item}</button>)}</div>
    <p role="status" className="text-sm text-gray-600 mb-4">{filtered.length} guides found</p><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((post, idx) => <BlogCard key={post.id} post={post} priority={idx === 0} />)}</div>
    {filtered.length === 0 && <p className="py-8">Try another search or select All topics.</p>}

    {/* Help Center Section */}
    <section aria-labelledby="blog-help-center-heading" className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-2">Help Center · Vadodara Support</p>
          <h2 id="blog-help-center-heading" className="font-heading font-normal text-gray-950 mb-2">
            Need help with a printer fault or cartridge order?
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Browse quick answers in our support center or reach our Vadodara technical desk directly for cartridge compatibility, warranty checks, and on-site repair.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href="/support/faq"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-[#f8f9f8] px-4 py-2.5 text-sm font-medium text-gray-900 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
          >
            Help Center &amp; FAQs
          </Link>
          <Link
            href="/support/warranty"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-[#f8f9f8] px-4 py-2.5 text-sm font-medium text-gray-900 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
          >
            Warranty &amp; Support
          </Link>
          <Link
            href="/support/returns"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-[#f8f9f8] px-4 py-2.5 text-sm font-medium text-gray-900 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
          >
            Returns &amp; Exchange
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-medium text-white hover:bg-(--accent-hover) transition-colors"
          >
            Contact Help Center
          </Link>
        </div>
      </div>
    </section>
  </div></div>;
}
