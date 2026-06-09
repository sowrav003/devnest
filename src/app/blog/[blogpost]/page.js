
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { ArrowLeft } from "lucide-react";

export default async function BlogPost({ params }) {
  const { blogpost } = await params;
  const post = posts.find((p) => p.slug === blogpost);

  
  if (!post) {
    notFound();
  }
  
  return (
    <section className="min-h-screen bg-white py-20">
      <div className="max-w-3xl mx-auto px-6">

        {/* Back Link */}
        <Link
          href="/blog"
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        {/* Title */}
        <h1 className="mt-6 text-4xl font-bold text-gray-900 leading-tight">
          {post.title}
        </h1>

        {/* Date */}
        <p className="mt-4 text-gray-500 text-sm">
          {post.date}
        </p>

        {/* Image */}
        <div className="relative w-full h-72 md:h-96 mt-8 rounded-2xl overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="mt-10 prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>

      </div>
    </section>
  );
}