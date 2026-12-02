"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
type Post = { id: string; title: string; excerpt: string; category: string; image: string; readTime: string };
export default function BlogList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All");
  const filtered = posts.filter(post => (category === "All" || post.category === category) && `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="pt-32 pb-16 px-4 bg-gray-50 min-h-screen"><div className="max-w-7xl mx-auto"><nav className="text-sm mb-8" aria-label="Breadcrumb"><Link href="/" className="underline">Home</Link> / <span aria-current="page">Guides</span></nav><h1 className="text-4xl font-bold mb-4">Printer advice & office IT guides</h1><p className="text-gray-600 mb-8">Practical information to help your team maintain equipment and compare service options.</p>
    <label className="block font-semibold mb-2" htmlFor="blog-search">Search guides</label><input id="blog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} className="w-full max-w-xl bg-white border border-gray-300 rounded-lg px-4 py-3 mb-5" placeholder="Printer maintenance, rental, AMC…" />
    <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter guides by topic">{["All", ...new Set(posts.map(post => post.category))].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 ${category === item ? "bg-green-700 text-white" : "bg-white border border-gray-300"}`}>{item}</button>)}</div>
    <p role="status" className="text-sm text-gray-600 mb-4">{filtered.length} guides found</p><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map(post => <article key={post.id} className="flex flex-col rounded-xl border border-gray-200 overflow-hidden bg-white"><div className="relative h-48"><Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" /></div><div className="p-6 flex flex-col flex-1"><p className="text-sm text-gray-500 mb-3">{post.category} · {post.readTime}</p><h2 className="text-xl font-bold mb-3"><Link href={`/blog/${post.id}`}>{post.title}</Link></h2><p className="text-gray-600 mb-4">{post.excerpt}</p><Link href={`/blog/${post.id}`} className="mt-auto text-emerald-800 underline">Read guide<span className="sr-only">: {post.title}</span></Link></div></article>)}</div>
    {filtered.length === 0 && <p className="py-8">Try another search or select All topics.</p>}
  </div></div>;
}
