import BlogCard from "../blog/BlogCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog-posts";

export default function Blogs() {
  return (
    <section className="py-12 sm:py-20 bg-[#f8f9f8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 mb-3">
              Guides &amp; Advice
            </p>
            <h2 className="font-heading font-normal text-gray-950">
              Printer advice for your office
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-emerald-700 hover:text-emerald-800 transition-colors shrink-0"
          >
            <span>View all guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.id} post={post} homepage />
          ))}
        </div>
      </div>
    </section>
  );
}
