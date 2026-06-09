import { Button } from "@/components/ui/button";
import { BookOpen, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {  posts, categories } from "@/lib/posts";

export default function Home() {
  const latestFour = posts.slice(0, 4);
  return (
    <main className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left">
            <p className="text-blue-500 dark:text-blue-400 font-medium mb-4">
              Personal Journal & Thoughts
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight ">
              Sharing ideas, stories
              <br />
              and honest reflections.
            </h1>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Welcome to DevNest — a space where thoughts turn into words. I
              write about growth, creativity, and everyday lessons that shape
              who we become.
            </p>

            <div className="mt-8 flex  gap-4 justify-center md:justify-start">
              <Link href="/blog" className="w-full sm:w-auto">
                <Button size="lg">
                  Read Blog <BookOpen />
                </Button>
              </Link>

              <Link href="/about" className="w-full sm:w-auto">
                <Button variant="outline" size="lg">
                  Learn More
                  <ChevronRight />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <Image
              src="https://images.pexels.com/photos/14553713/pexels-photo-14553713.jpeg"
              alt="Writing journal"
              width={600}
              height={600}
              className="rounded-xl shadow-lg object-cover w-full h-auto"
            />
          </div>
        </div>
      </section>
            
       <section className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold ">
            Explore Topics
          </h2>
          <p className="mt-4">
            Thoughts organized by themes I often reflect on.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.slug}
              className="p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition duration-300"
            >
              <div>
                <h3 className="text-xl font-semibold transition">
                {category.name}
              </h3>
              <p className="mt-3 text-sm">
                Read articles about {category.name.toLowerCase()}.
              </p>
              </div>
              <div>
                {category.icon}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
          <section className="py-28">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <h2 className="text-4xl font-bold ">
               Latest Posts
            </h2>
            <p className="mt-3 text-sm">
              Stories, reflections and thoughtful writing.
            </p>
          </div>

          <Link
            href="/blog"
            className="hidden sm:inline-block font-medium hover:underline"
          >
            View All →
          </Link>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {latestFour.map((post) => (
            <div
              key={post.id}
              className=" rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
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
                <p className="text-sm  mb-2">
                  {post.date}
                </p>

                <h3 className="text-xl font-semibold transition">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block mt-4 text-sm font-medium  hover:underline"
                >
                  Read more →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-12 text-center sm:hidden">
          <Link
            href="/blog"
            className="inline-block px-6 py-3 transition"
          >
            View All Posts
          </Link>
        </div>

      </div>
    </section>
    </main>
  );
}
