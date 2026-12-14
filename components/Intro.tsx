import Image from "next/image";
export default function Intro() {
  return (
    <section className="bg-[var(--color-background)] px-8 py-24 md:px-12 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-20">

        {/* Photo */}
        <div className="overflow-hidden">
          <Image width={1170} height={1560} sizes="(min-width:768px) 50vw, 100vw"
            src="/images/about/photographer.jpg"
            alt="Shubham Bankoliya"
            className="h-[500px] w-full object-cover grayscale"
          />
        </div>

        {/* Content */}
        <div>
          <p className="mb-5 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
            HELLO
          </p>

          <h2 className="max-w-xl font-serif text-4xl leading-tight text-[var(--color-foreground)] md:text-5xl lg:text-6xl">
            I CAPTURE
            <br />
            MOMENTS
            <br />
            THAT FEEL
            <br />
            LIKE MEMORIES.
          </h2>

          <div className="my-7 h-px w-8 bg-[var(--color-accent)]" />

          <p className="max-w-lg text-sm leading-7 text-[var(--color-muted)]">
            Photography for me is not just about taking a picture.
            It&apos;s about preserving the atmosphere, emotion and story
            behind a moment.
          </p>

          <p className="mt-6 font-serif text-2xl italic text-[var(--color-accent)]">
            Shubham Bankoliya
          </p>
        </div>

      </div>
    </section>
  );
}