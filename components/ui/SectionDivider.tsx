"use client";

import { useState } from "react";

export default function SectionDivider() {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  return (
    <div
      className="group relative h-12 overflow-hidden border-y border-white/[0.08] bg-black"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        setPosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
    >
      {/* Cursor-following glow */}
      <div
        className="pointer-events-none absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          background:
            "radial-gradient(circle, rgba(191,95,255,0.35), transparent 70%)",
        }}
      />

      {/* Center line */}
      <div className="absolute left-1/2 top-1/2 h-px w-16 -translate-x-1/2 bg-[var(--color-accent)] transition-all duration-500 group-hover:w-32" />

      {/* Small center point */}
      <div
        className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)] transition-all duration-500 group-hover:scale-150"
      />
    </div>
  );
}