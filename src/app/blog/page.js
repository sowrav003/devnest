import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { ArrowRight } from "lucide-react";

export default function AllBlogsSection() {
  return (
    <section className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <h2 className="text-4xl font-bold ">All Posts</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Stories, reflections and thoughtful writing.
            </p>
          </div>
        </div>
        {/* Posts Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {/* Image */}
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  {post.date}
                </p>

                <Link href={`/blog/${post.slug}`} >
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 transition">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block mt-4 text-sm font-medium text-indigo-600 dark:text-indigo-500 hover:underline"
                >
                  Read more <ArrowRight size={16} className="inline ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-12 text-center sm:hidden">
          <Link
            href="/blog"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
