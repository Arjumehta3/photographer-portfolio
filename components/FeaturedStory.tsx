
import Image from "next/image";
import Link from "next/link";
import { featuredStory } from "@/data/stories";

export default function FeaturedStory() {
  return (
    <section className="bg-[var(--color-background)] px-8 py-24 md:px-12 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

        {/* Left Content */}
        <div>
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
            FEATURED STORY
          </p>

          <h2 className="font-serif text-5xl leading-tight text-[var(--color-foreground)] md:text-6xl">
            {featuredStory.title}
          </h2>

          <div className="my-7 h-px w-8 bg-[var(--color-accent)]" />

          <p className="mb-8 max-w-md text-sm leading-7 text-[var(--color-muted)]">
            {featuredStory.description}
          </p>

          <div className="mb-8 text-xs tracking-[0.2em] text-white/70">
            {featuredStory.location} • {featuredStory.year}
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-3 text-xs tracking-[0.2em] text-white transition hover:text-[var(--color-accent)]"
          >
            VIEW GALLERY →
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex w-full items-center justify-center">
          <Image
            width={2400}
            height={1595}
            sizes="(min-width:1024px) 55vw, 100vw"
            src="/images/featured/story1.PNG"
            alt={featuredStory.title}
            className="block h-auto max-h-[75vh] w-full object-contain transition duration-700 hover:scale-[1.02]"
          />
        </div>

      </div>
    </section>
  );
}
