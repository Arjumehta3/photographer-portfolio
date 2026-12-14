"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { name: "ALL WORK", slug: "" },
  { name: "PORTRAITS", slug: "portraits" },
  { name: "MOMENT", slug: "random" },
  { name: "FASHION", slug: "fashion" },
  { name: "EVENTS", slug: "events" },
  { name: "WILDLIFE", slug: "wildlife" },
  { name: "CINEMATIC", slug: "cinematic" },
  { name: "BTS", slug: "bts" },
];

export default function GallerySidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-28 lg:w-56 lg:self-start">
      <div className="border-b border-white/10 pb-5 lg:border-b-0 lg:pb-0">

        {/* TITLE */}
        <p className="mb-5 text-[9px] tracking-[0.3em] text-[var(--color-accent)]">
          EXPLORE
        </p>

        {/* NAVIGATION */}
        <nav
          className="
            flex
            gap-6
            overflow-x-auto
            pb-2
            scrollbar-none
            lg:block
            lg:space-y-5
            lg:overflow-visible
            lg:pb-0
          "
        >
          {categories.map((category, index) => {
            const href = category.slug
              ? `/gallery/${category.slug}`
              : "/gallery";

            const active = pathname === href;

            return (
              <Link
                key={category.name}
                href={href}
                className={`
                  group
                  flex
                  shrink-0
                  items-center
                  gap-3
                  text-[10px]
                  tracking-[0.18em]
                  transition-all
                  duration-300

                  ${
                    active
                      ? "text-[var(--color-accent)]"
                      : "text-white/40 hover:text-white"
                  }
                `}
              >
                {/* NUMBER */}
                <span
                  className={`
                    text-[8px] transition-colors duration-300
                    ${
                      active
                        ? "text-[var(--color-accent)]"
                        : "text-white/20 group-hover:text-white/50"
                    }
                  `}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* NAME */}
                <span>{category.name}</span>

                {/* ACTIVE LINE */}
                <span
                  className={`
                    h-px bg-[var(--color-accent)] transition-all duration-300
                    ${
                      active
                        ? "w-6 opacity-100"
                        : "w-0 opacity-0 group-hover:w-4 group-hover:opacity-70"
                    }
                  `}
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}