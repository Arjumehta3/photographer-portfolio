"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { name: "WORK", href: "/gallery" },
  { name: "ABOUT", href: "/about" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/75 backdrop-blur-md">
      <nav className="mx-auto flex min-h-16 w-full max-w-[1600px] items-center justify-between gap-4 px-[clamp(1rem,4vw,4rem)] py-3">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 text-[clamp(0.7rem,1vw,0.9rem)] tracking-[0.25em] text-white transition hover:text-[var(--color-accent)]"
        >
          SHUBHAM
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden flex-wrap items-center justify-end gap-[clamp(1rem,2.5vw,2.5rem)] min-[900px]:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/gallery" &&
                pathname.startsWith("/gallery"));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative whitespace-nowrap text-[clamp(0.55rem,0.7vw,0.7rem)] tracking-[0.2em] transition ${
                  active
                    ? "text-[var(--color-accent)]"
                    : "text-white/70 hover:text-[var(--color-accent)]"
                }`}
              >
                {item.name}

                {/* ACTIVE LINE */}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-[var(--color-accent)] transition-all duration-300 ${
                    active
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-9 w-9 shrink-0 items-center justify-center text-white transition hover:text-[var(--color-accent)] min-[900px]:hidden"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-black transition-all duration-500 min-[900px]:hidden ${
          menuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-[1600px] px-[clamp(1rem,4vw,4rem)] py-4">
          {navItems.map((item, index) => {
            const active =
              pathname === item.href ||
              (item.href === "/gallery" &&
                pathname.startsWith("/gallery"));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center border-b border-white/10 py-[clamp(0.9rem,2vw,1.3rem)] text-[clamp(0.7rem,1.5vw,0.9rem)] tracking-[0.2em] transition ${
                  active
                    ? "text-[var(--color-accent)]"
                    : "text-white/80 hover:pl-2 hover:text-[var(--color-accent)]"
                }`}
              >
                <span
                  className={`mr-4 text-[9px] ${
                    active
                      ? "text-[var(--color-accent)]"
                      : "text-white/30"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}