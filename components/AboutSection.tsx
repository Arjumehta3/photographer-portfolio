import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="bg-[var(--color-background)] px-6 py-24 md:px-12 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
            ABOUT ME
          </p>

          <h2 className="font-serif text-5xl leading-tight text-[var(--color-foreground)] md:text-6xl">
            BEHIND
            <br />
            THE CAMERA
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid items-start gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">

          {/* Left Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-full max-w-xl overflow-hidden">
              <Image width={1600} height={2400} sizes="(min-width:1024px) 50vw, 100vw"
                src="/images/about/behind-camera.jpeg"
                alt="Shubham Bankoliya behind the camera"
                className="h-auto max-h-[540px] w-full object-contain transition duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col">

            {/* About Text */}
            <div className="max-w-lg lg:pt-12">
              <p className="mb-6 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
                MY APPROACH
              </p>

              <p className="text-base leading-8 text-[var(--color-muted)]">
                Photography, for me, is about more than creating a beautiful
                frame. It is about noticing the small details, understanding
                the emotion of a moment, and turning an ordinary scene into a
                story worth remembering.
              </p>

              <p className="mt-6 text-base leading-8 text-[var(--color-muted)]">
                I work with a simple approach — observe first, connect with
                the moment, and then capture it naturally. Whether it is a
                portrait, a celebration, a fashion story or an everyday
                street moment, I want every photograph to feel honest,
                timeless and personal.
              </p>

              <p className="mt-8 font-serif text-2xl italic text-[var(--color-accent)]">
                Shubham Bankoliya
              </p>

              {/* View More */}
              <Link
                href="/about"
                className="mt-8 inline-block border-b border-[var(--color-accent)] pb-2 text-[10px] tracking-[0.3em] text-[var(--color-foreground)] transition-opacity hover:opacity-60"
              >
                VIEW MORE
              </Link>
            </div>

            {/* Details */}
            <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[10px] tracking-[0.2em] text-white">
                  BASED IN INDIA
                </p>

                <p className="text-xs text-[var(--color-muted)]">
                  Available Worldwide
                </p>
              </div>

              <div>
                <p className="mb-2 text-[10px] tracking-[0.2em] text-white">
                  COLLABORATIONS
                </p>

                <p className="text-xs text-[var(--color-muted)]">
                  Open for Creative Projects
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}