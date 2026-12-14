
"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { useState } from "react";

const contactOptions = [
  {
    id: "instagram",
    name: "INSTAGRAM",
    detail: "For collaborations & conversations",
    icon: "◎",
  },
  {
    id: "email",
    name: "EMAIL",
    detail: "For bookings & enquiries",
    icon: "✉",
  },
  {
    id: "whatsapp",
    name: "WHATSAPP",
    detail: "For a quick conversation",
    icon: "◉",
  },
];

export default function ContactPage() {
  const [selected, setSelected] = useState("");

  // APNI DETAILS YAHAN DALO
  const email = site.email;
  const instagram = site.instagram;
  const whatsapp = site.whatsapp;

  const getContactLink = () => {
    if (selected === "instagram") return instagram;
    if (selected === "email") return `mailto:${email}`;
    if (selected === "whatsapp")
      return `https://wa.me/${whatsapp}`;

    return "";
  };

  const handleContinue = () => {
    const url = getContactLink();
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="aurora min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">

      {/* HERO */}
      <section className="px-6 pb-16 pt-36 sm:px-10 md:pb-24 md:pt-44 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] tracking-[0.35em] text-[var(--color-accent)]">
            CONTACT
          </p>

          <h1 className="max-w-5xl font-serif text-5xl leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl">
            LET&apos;S CREATE
            <br />
            SOMETHING
            <br />
            <span className="text-white/35">MEANINGFUL.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-7 text-white/50">
              Every photograph begins with a conversation.
              Have an idea, a story, or a moment you want
              captured? I&apos;d love to hear from you.
            </p>

            <span className="text-[10px] tracking-[0.2em] text-white/30">
              PHOTOGRAPHER / VISUAL STORYTELLER
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-6 pb-24 sm:px-10 md:pb-32 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">

          {/* LEFT TEXT */}
          <div>
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[var(--color-accent)]">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="font-serif text-3xl leading-snug sm:text-4xl md:text-5xl">
              Tell me what
              <br />
              you&apos;re imagining.
            </h2>

            <p className="mt-6 max-w-sm text-xs leading-7 text-white/45">
              From portraits and fashion to events and
              creative collaborations, let&apos;s make
              something worth remembering.
            </p>

            {/* DIRECT DETAILS */}
            <div className="mt-12 space-y-6">
              <div>
                <p className="mb-2 text-[9px] tracking-[0.25em] text-white/30">
                  EMAIL
                </p>
                <a
                  href={`mailto:${email}`}
                  className="break-all text-sm text-white/75 transition hover:text-[var(--color-accent)]"
                >
                  {email}
                </a>
              </div>

              <div>
                <p className="mb-2 text-[9px] tracking-[0.25em] text-white/30">
                  INSTAGRAM
                </p>
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/75 transition hover:text-[var(--color-accent)]"
                >
                  @thecinemaguy.shubham
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: CHOOSE CONTACT */}
          <div className="border border-white/10 p-5 sm:p-8 md:p-10">
            <p className="mb-3 text-[9px] tracking-[0.3em] text-[var(--color-accent)]">
              CONTACT PREFERENCE
            </p>

            <h2 className="mb-8 font-serif text-2xl sm:text-3xl">
              How would you like to connect?
            </h2>

            <div className="space-y-3">
              {contactOptions.map((option) => {
                const active = selected === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelected(option.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center gap-4 border p-5 text-left transition duration-300 ${
                      active
                        ? "border-[var(--color-accent)] bg-white/[0.04]"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 text-xl text-[var(--color-accent)]">
                      {option.icon}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] tracking-[0.2em] text-white">
                        {option.name}
                      </span>
                      <span className="mt-2 block text-[11px] leading-5 text-white/40">
                        {option.detail}
                      </span>
                    </span>

                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? "border-[var(--color-accent)]"
                          : "border-white/30"
                      }`}
                    >
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!selected}
              className="mt-8 flex w-full items-center justify-between bg-[var(--color-accent)] px-6 py-5 text-[10px] tracking-[0.25em] text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <span>
                {selected ? "CONTINUE TO CONTACT" : "SELECT AN OPTION"}
              </span>
              <span className="text-lg">↗</span>
            </button>

            <p className="mt-5 text-center text-[10px] leading-5 text-white/30">
              Choose your preferred way to get in touch.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-white/10 px-6 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="font-serif text-xl text-white/80 sm:text-2xl">
            Every story deserves to be seen.
          </p>

          <Link
            href="/gallery"
            className="text-[10px] tracking-[0.2em] text-[var(--color-accent)] transition hover:text-white"
          >
            EXPLORE MY WORK →
          </Link>
        </div>
      </section>

    </main>
  );
}