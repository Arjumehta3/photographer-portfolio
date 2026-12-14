import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">

      {/* HEADER */}
      <section className="px-6 pb-16 pt-32 md:px-12 lg:px-16 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-7xl">

          <p className="mb-5 text-[10px] tracking-[0.35em] text-[var(--color-accent)]">
            SELECTED WORK
          </p>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

            <h1 className="font-serif text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
              GALLERY
            </h1>

            <p className="max-w-sm text-xs leading-6 text-[var(--color-muted)]">
              A collection of moments, people and places captured
              through my lens.
            </p>

          </div>

        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="border-y border-[var(--color-border)] px-6 md:px-12 lg:px-16">

        <div className="mx-auto flex max-w-7xl flex-wrap">

          <Link
            href="/gallery"
            className="border-r border-[var(--color-border)] px-5 py-4 text-[9px] tracking-[0.2em] text-[var(--color-accent)]"
          >
            ALL
          </Link>

          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/gallery/${category.slug}`}
              className="border-r border-[var(--color-border)] px-5 py-4 text-[9px] tracking-[0.2em] text-white/50 transition hover:text-white"
            >
              {category.name.toUpperCase()}
            </Link>
          ))}

        </div>

      </section>

      {/* CATEGORY GRID */}
      <section className="px-6 py-16 md:px-12 lg:px-16 lg:py-24">

        <div className="mx-auto grid max-w-7xl gap-px bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category, index) => (

            <Link
              key={category.slug}
              href={`/gallery/${category.slug}`}
              className="group relative aspect-[4/5] overflow-hidden bg-black"
            >

              {/* IMAGE */}
              <Image fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                src={category.image}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/50" />

              {/* NUMBER */}
              <span className="absolute left-5 top-5 text-[9px] tracking-[0.2em] text-white/50">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* ARROW */}
              <span className="absolute right-5 top-5 text-lg text-white opacity-0 transition duration-500 group-hover:opacity-100">
                ↗
              </span>

              {/* TEXT */}
              <div className="absolute inset-x-0 bottom-0 p-6">

                <h2 className="font-serif text-3xl text-white">
                  {category.name}
                </h2>

                <p className="mt-2 max-w-xs text-xs leading-5 text-white/60">
                  {category.description}
                </p>

                <p className="mt-5 text-[9px] tracking-[0.2em] text-[var(--color-accent)]">
                  EXPLORE →
                </p>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </main>
  );
}