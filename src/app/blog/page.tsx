import { blogPosts } from "@/lib/blog-posts";
import BlogList from "./BlogList";
export default function BlogPage() {
  const posts = blogPosts.map(({ id, title, excerpt, category, image, readTime }) => ({ id, title, excerpt, category, image, readTime }));
  return <BlogList posts={posts} />;
}
