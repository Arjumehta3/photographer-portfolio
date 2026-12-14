"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { useState } from "react";

export default function Footer() {
  const [showContact, setShowContact] = useState(false);
  const onContactPage = usePathname() === "/contact";

  // =========================
  // YOUR DETAILS
  // =========================

  const email = site.email;
  const instagram = site.instagram;
  const whatsapp = site.whatsapp;

  // Gmail compose link
  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  return (
    <footer id="footer" className="bg-black">

      {/* ================= CTA SECTION ================= */}

      {!onContactPage && (
      <section className="aurora px-6 py-28 text-center md:px-12 lg:py-40">

        <p className="mb-6 text-[10px] tracking-[0.35em] text-[var(--color-accent)]">
          LET&apos;S WORK TOGETHER
        </p>

        <h2 className="mx-auto max-w-5xl font-serif text-5xl leading-[1.05] text-white md:text-7xl lg:text-8xl">
          LET&apos;S CREATE
          <br />
          SOMETHING WORTH
          <br />
          REMEMBERING.
        </h2>

        <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-white/50">
          Have a story to tell, a moment to capture, or a creative idea
          you want to bring to life?
        </p>

        {/* ================= GET IN TOUCH ================= */}

        <button
          onClick={() => setShowContact(!showContact)}
          className="mt-10 inline-flex items-center gap-4 border border-white/20 px-7 py-4 text-[10px] tracking-[0.25em] text-white transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          GET IN TOUCH

          <span
            className={`text-lg transition-transform duration-300 ${
              showContact ? "rotate-90" : ""
            }`}
          >
            →
          </span>
        </button>

        {/* ================= CONTACT OPTIONS ================= */}

        <div
          className={`mx-auto grid max-w-2xl transition-all duration-500 ${
            showContact
              ? "mt-10 max-h-96 grid-rows-[1fr] opacity-100"
              : "mt-0 max-h-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">

            <div className="grid gap-3 sm:grid-cols-3">

              {/* INSTAGRAM */}

              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-white/10 px-6 py-7 transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-white/[0.03]"
              >
                <span className="mb-4 block text-xl text-white">
                  ◎
                </span>

                <span className="block text-[10px] tracking-[0.2em] text-white">
                  INSTAGRAM
                </span>

                <span className="mt-2 block text-[10px] text-white/40 transition group-hover:text-[var(--color-accent)]">
                  SEND A MESSAGE →
                </span>
              </a>

              {/* EMAIL */}

              <a
                href={emailLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-white/10 px-6 py-7 transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-white/[0.03]"
              >
                <span className="mb-4 block text-xl text-white">
                  ✉
                </span>

                <span className="block text-[10px] tracking-[0.2em] text-white">
                  EMAIL
                </span>

                <span className="mt-2 block text-[10px] text-white/40 transition group-hover:text-[var(--color-accent)]">
                  SEND AN EMAIL →
                </span>
              </a>

              {/* WHATSAPP */}

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-white/10 px-6 py-7 transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-white/[0.03]"
              >
                <span className="mb-4 block text-xl text-white">
                  ◉
                </span>

                <span className="block text-[10px] tracking-[0.2em] text-white">
                  WHATSAPP
                </span>

                <span className="mt-2 block text-[10px] text-white/40 transition group-hover:text-[var(--color-accent)]">
                  START A CHAT →
                </span>
              </a>

            </div>

          </div>
        </div>

      </section>
      )}


      {/* ================= FOOTER ================= */}

      <div className="border-t border-white/10 px-6 py-8 md:px-12 lg:px-16">

        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">

          {/* NAME + EMAIL */}

          <div>

            <p className="text-xs tracking-[0.25em] text-white">
              SHUBHAM BANKOLIYA
            </p>

            <p className="mt-2 text-[10px] text-white/40">
              PHOTOGRAPHER / VISUAL STORYTELLER
            </p>

            <a
              href={emailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[10px] text-white/50 transition hover:text-[var(--color-accent)]"
            >
              {email}
            </a>

          </div>


          {/* NAVIGATION */}

          <div className="flex flex-wrap gap-6">

            <Link
              href="/gallery"
              className="text-[10px] tracking-[0.15em] text-white/60 transition hover:text-white"
            >
              WORK
            </Link>

            <Link
              href="/about"
              className="text-[10px] tracking-[0.15em] text-white/60 transition hover:text-white"
            >
              ABOUT
            </Link>


            <Link
              href="/contact"
              className="text-[10px] tracking-[0.15em] text-white/60 transition hover:text-white"
            >
              CONTACT
            </Link>

          </div>


          {/* SOCIAL */}

          <div className="flex items-center gap-6">

            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.15em] text-white/60 transition hover:text-[var(--color-accent)]"
            >
              INSTAGRAM
            </a>

            <a
              href={emailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.15em] text-white/60 transition hover:text-[var(--color-accent)]"
            >
              EMAIL
            </a>

          </div>

        </div>


        {/* COPYRIGHT */}

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 pt-5">

          <p className="text-[9px] tracking-[0.15em] text-white/25">
            © 2026 SHUBHAM BANKOLIYA — ALL RIGHTS RESERVED
          </p>

        </div>

      </div>

    </footer>
  );
}