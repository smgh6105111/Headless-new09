import { getAllPosts } from "@/lib/blog/getAllPosts";
import BlogCard from "@/components/blog/BlogCard";
import Link from "next/link";

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="min-h-screen bg-[#040b14] text-white pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header section */}
        <div className="mb-12 border-b border-[#1e293b] pb-6">
          <Link
            href="/"
            className="text-ip-primary text-sm hover:underline mb-2 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">My Blog</h1>
          <p className="text-[#a8a9b3] mt-2">
            Thoughts, learnings, and headless WordPress journeys.
          </p>
        </div>

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="text-center py-20 text-[#a8a9b3]">
            <p className="text-lg">No blog posts found.</p>
            <p className="text-sm mt-2">
              Make sure you have published posts in your local WordPress
              backend!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
