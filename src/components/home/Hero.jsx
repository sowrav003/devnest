import { Button } from "@/components/ui/button";
import { BookOpen, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Text Content */}
          <div className="text-center md:text-left">
            <p className="text-blue-500 dark:text-blue-400 font-medium mb-4">
              Personal Journal & Thoughts
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight md:leading-snug">
              Sharing ideas, stories
              <br />
              and honest reflections.
            </h1>

            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Welcome to DevNest — a space where thoughts turn into words.
              I write about growth, creativity, and everyday lessons that
              shape who we become.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/blog">
                <Button size="lg">
                  Read Blog <BookOpen />
                </Button>
              </Link>

              <Link href="/about">
                <Button variant="outline" size="lg">
                  Learn More <ChevronRight />
                </Button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Image
              src="https://images.pexels.com/photos/14553713/pexels-photo-14553713.jpeg"
              alt="Writing journal"
              width={600}
              height={600}
              priority
              className="rounded-xl shadow-lg object-cover w-full h-auto"
            />
          </div>

        </div>
      </div>
    </section>
  );
}