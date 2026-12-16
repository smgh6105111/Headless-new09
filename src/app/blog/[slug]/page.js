import { getPostBySlug } from "@/lib/blog/getPostBySlug";
import Link from "next/link";
import Image from "next/image";

export default async function PostDetailsPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const post = await getPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#040b14] text-white flex items-center justify-center">
        <h1 className="text-2xl">Post not found!</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#040b14] text-white pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-ip-primary hover:underline text-sm"
          >
            ← Back to all posts
          </Link>
        </div>

        {/* Main Grid Layout (Content + Sidebar) */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* LEFT COLUMN: Main Content & Image */}
          <div className="flex-grow lg:w-2/3">
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {post.title}
              </h1>
            </header>

            {/* Featured Image */}
            {post.featuredImage?.node?.sourceUrl && (
              <div className="relative w-full h-[450px] mb-10">
                <Image
                  src={post.featuredImage.node.sourceUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover rounded-xl shadow-lg"
                  priority
                />
              </div>
            )}

            {/* Post Body */}
            <div
              className="prose prose-invert prose-ip max-w-none 
                         prose-headings:text-white prose-p:text-[#a8a9b3] 
                         prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* RIGHT COLUMN: Sticky Sidebar */}
          <aside className="lg:w-1/3 w-full sticky top-28 space-y-6">
            <div className="bg-[#0b1329] border border-[#1e293b] p-6 rounded-xl shadow-xl">
              <h3 className="text-ip-primary text-sm uppercase tracking-widest font-bold pb-4 mb-4 border-b border-[#1e293b]">
                Post Information
              </h3>

              <ul className="space-y-4 text-sm">
                <li>
                  <strong className="text-white block mb-1">Author:</strong>
                  <span className="text-[#a8a9b3]">
                    {post.author?.node?.name || "Admin"}
                  </span>
                </li>
                <li>
                  <strong className="text-white block mb-1">
                    Published Date:
                  </strong>
                  <span className="text-[#a8a9b3]">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </li>
                <li>
                  <strong className="text-white block mb-1">Category:</strong>
                  <span className="text-[#a8a9b3]">Headless WP / Blog</span>
                </li>
                <li>
                  <strong className="text-white block mb-1">Status:</strong>
                  <span className="text-emerald-400 font-medium">
                    Published
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
