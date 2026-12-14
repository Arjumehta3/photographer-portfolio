import Link from "next/link";
import Image from "next/image";
export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">

      {/* Hero Background */}
      <div className="absolute inset-0">
        <Image fill preload sizes="100vw"
          src="/images/hero/H1.jpg"
          alt="Shubham Bankoliya"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Speed lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[12, 27, 44, 63, 79, 91].map((top, i) => (
          <div key={top} className="speed-line" style={{ top: `${top}%`, width: 140 + i * 25, animationDelay: `${i * 0.5}s` }} />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center px-8 pt-20 md:px-12 lg:px-16">
        <div>

          <p className="mb-5 font-mono text-[11px] text-[var(--color-accent)] sm:text-base">
            <span className="typewriter">PHOTOGRAPHER / VISUAL STORYTELLER</span>
          </p>

          <h1 className="max-w-3xl text-7xl leading-[0.9] md:text-9xl text-[var(--color-foreground)] ">
            <span className="glitch" data-text="SHUBHAM">SHUBHAM</span>
            <span className="glitch" data-text="BANKOLIYA">BANKOLIYA</span>
          </h1>

          <div className="my-7 h-px w-8 bg-[var(--color-accent)]" />

          <p className="text-sm leading-7 text-white/75 md:text-base">
            Capturing real moments.
            <br />
            Telling honest stories.
            <br />
            Creating memories that last forever.
          </p>

          <Link href="/gallery" className="mt-10 flex w-fit items-center gap-4 border-2 border-[var(--color-accent)] px-7 py-3 font-mono text-sm uppercase tracking-wider text-[var(--color-accent)] transition hover:bg-[var(--color-accent)] hover:text-black hover:shadow-[0_0_30px_rgb(0_245_255/0.5)]">
            <span aria-hidden="true">
              →
            </span>

            VIEW MY WORK
          </Link>

        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <p className="mb-3 text-[9px] tracking-[0.3em] text-white">
          SCROLL
        </p>

        <div className="mx-auto h-8 w-px bg-white/50" />
      </div>

      {/* Location */}
      <div className="absolute bottom-8 right-8 z-10 text-[9px] tracking-[0.25em] text-white/70 md:right-12">
        INDIA — 2026
      </div>

    </section>
  );
}