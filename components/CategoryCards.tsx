import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

export default function CategoryCards() {
  return (
    <section className="bg-[var(--color-background)] px-6 py-24 md:px-12 lg:px-16 lg:py-32">

      {/* HEADING */}
      <div className="mb-16 flex items-end justify-between">
        <div>
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
            MY WORK
          </p>

          <h2 className="font-serif text-5xl text-[var(--color-foreground)] md:text-6xl">
            STORIES I TELL
          </h2>
        </div>

        <p className="hidden max-w-xs text-right text-xs leading-6 text-[var(--color-muted)] md:block">
          Different people.
          <br />
          Different places.
          <br />
          Different stories.
        </p>
      </div>

      {/* CATEGORY CARDS */}
      <div className="grid gap-px bg-[var(--color-border)] md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Link
            key={category.slug}
            href={`/gallery/${category.slug}`}
            className="group relative aspect-[4/5] overflow-hidden bg-black"
          >
            {/* IMAGE */}
            <Image fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
              src={category.image}
              alt={category.name}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/30 transition duration-500 group-hover:bg-black/50" />

            {/* NUMBER */}
            <span className="absolute left-6 top-6 text-[10px] tracking-[0.2em] text-white/60">
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* CONTENT */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-serif text-3xl text-white">
                {category.name}
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-5 text-white/70">
                {category.description}
              </p>

              <span className="mt-5 inline-block text-[9px] tracking-[0.2em] text-[var(--color-accent)]">
                VIEW GALLERY →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}