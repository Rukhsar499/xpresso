"use client";

import React from "react";

const CoffeeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8 shrink-0 text-[#0f2922]"
  >
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" x2="6" y1="2" y2="4" />
    <line x1="10" x2="10" y1="2" y2="4" />
    <line x1="14" x2="14" y1="2" y2="4" />
  </svg>
);

const ITEMS = ["LIVE FULLER", "BREW BETTER", "SIP SLOWER"];

export default function MarqueeStrip() {
  return (
    <section
      id="marquee-strip"
      className="relative z-20 w-full overflow-hidden bg-[#c8f028] py-5 sm:py-6"
    >
      <div className="animate-marquee items-center gap-10 pr-10">
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((text, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-display text-4xl uppercase tracking-wide text-[#0f2922] sm:text-5xl lg:text-6xl">
              {text}
            </span>
            <CoffeeIcon />
          </div>
        ))}
      </div>
    </section>
  );
}