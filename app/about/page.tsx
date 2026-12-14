

export default function About() {
  return (
    <main className="bg-[var(--color-background)] text-[var(--color-foreground)]">

      {/* PAGE HEADING - VIDEO */}
      <section className="relative min-h-[70vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/images/about/vdo.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex min-h-[70vh] items-end px-6 py-20 md:px-12 lg:px-16 lg:py-28">
          <div className="mx-auto w-full max-w-7xl">
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
              WHO I AM
            </p>

            <h1 className="font-serif text-7xl leading-none text-white md:text-8xl lg:text-9xl">
              ABOUT
            </h1>
          </div>
        </div>
      </section>

      {/* ABOUT - IMAGE + RIGHT SIDE TEXT */}
      <section className="relative min-h-[75vh] overflow-hidden">
        <img
          src="/images/about/M1.jpg"
          alt="Shubham Bankoliya - Photographer"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex min-h-[75vh] items-center px-6 py-24 md:px-12 lg:px-16 lg:py-32">
          <div className="mx-auto flex w-full max-w-7xl justify-end">
            <div className="max-w-2xl">
              <p className="mb-6 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
                PHOTOGRAPHER
              </p>

              <h2 className="font-serif text-5xl leading-tight text-white md:text-7xl">
                Capturing moments,
                <br />
                preserving stories.
              </h2>

              <p className="mt-8 text-base leading-8 text-white/75 md:text-lg">
                Photography for me is not just about taking a picture.
                It&apos;s about preserving the atmosphere, emotion and story
                behind a moment.
              </p>

              <p className="mt-6 text-base leading-8 text-white/75 md:text-lg">
                I believe the best photographs are the ones that feel honest.
                A genuine expression, a quiet moment, a certain light or a
                fleeting emotion can tell a story without saying a word.
              </p>

              <p className="mt-8 font-serif text-2xl italic text-[var(--color-accent)]">
                Shubham Bankoliya
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MY APPROACH - TEXT ONLY */}
      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div>
            <p className="mb-7 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
              MY APPROACH
            </p>

            <h2 className="max-w-3xl font-serif text-5xl leading-[1.08] md:text-6xl lg:text-7xl">
              Observe first.
              <br />
              Connect with
              <br />
              the moment.
            </h2>

            <div className="mt-10 h-px w-24 bg-[var(--color-accent)]" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[var(--color-muted)] md:text-lg">
              I don&apos;t want to simply create visually pleasing images.
              I want every frame to have a feeling behind it.
            </p>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--color-muted)]">
              For me, photography begins before pressing the shutter.
              It starts with observing the surroundings, understanding the
              atmosphere and connecting with the moment.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT I SHOOT - TEXT ONLY */}
      <section className="border-y border-white/10 px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
            WHAT I SHOOT
          </p>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["Portraits", "Fashion", "Events", "Street & Cinematic"].map(
              (item, index) => (
                <div
                  key={item}
                  className="border-b border-white/10 pb-5"
                >
                  <span className="mb-4 block text-[10px] tracking-[0.2em] text-[var(--color-accent)]">
                    0{index + 1}
                  </span>

                  <h3 className="font-serif text-3xl text-[var(--color-foreground)] transition-colors duration-300 hover:text-[var(--color-accent)] md:text-4xl">
                    {item}
                  </h3>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* BACKGROUND - EXISTING VIDEO */}
      <section className="relative min-h-[70vh] overflow-hidden">
        <img src="/images/about/journey.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex min-h-[70vh] items-center px-6 py-24 md:px-12 lg:px-16">
          <div className="mx-auto w-full max-w-7xl">
            <p className="mb-6 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
              BACKGROUND
            </p>

            <h2 className="max-w-4xl font-serif text-5xl leading-tight text-white md:text-7xl">
              Photography is a
              <br />
              continuous journey.
            </h2>

            <p className="mt-8 max-w-xl text-sm leading-7 text-white/60">
              From simple moments to stories that stay with you,
              every photograph becomes part of the journey.
            </p>
          </div>
        </div>
      </section>


    </main>
  );
}