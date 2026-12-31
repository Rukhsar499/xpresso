"use client";

import React from "react";
import Link from "next/link";
import CovaCup from "./CovaCup";

const ArrowRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const ArrowUpRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

export default function FavoritesSection() {
  return (
    <section
      id="favorites-section"
      className="relative z-20 w-full bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top Row: Heading Left, Cup Anchor + CTA Right */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e8f8a8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0f2922]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8ec424]" />
              Our Favorites
            </span>

            <div className="relative mt-4">
              <h2 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-[#0f2922] sm:text-6xl lg:text-[72px]">
                THREE CUPS.
                <br />
                ENDLESS WAYS
                <br />
                TO ENJOY.
              </h2>
              <span className="font-script absolute bottom-0 left-[175px] text-3xl text-[#b6e62e] sm:left-[225px] sm:text-4xl">
                Find your favorite.
              </span>
            </div>
          </div>

          {/* ScrollTrigger Target Anchor (Fixed mug yahan land karega) */}
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:gap-10">
            <div
              id="favorites-cup-anchor"
              className="h-[220px] w-[170px] shrink-0"
              aria-hidden="true"
            />

            <div className="max-w-xs">
              <p className="text-sm leading-relaxed text-gray-600">
                Three ways into COVA: our everyday blend, a bright single origin,
                and the cold brew people cross town for.
              </p>
              <Link
                href="#shop"
                className="group mt-4 inline-flex items-center gap-3 rounded-full bg-[#0f2922] py-1.5 pl-5 pr-1.5 font-display text-xs tracking-wide text-white transition hover:bg-[#173b31]"
              >
                <span>SHOP ALL COFFEE</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Product Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
            <div className="relative flex h-[280px] items-center justify-center bg-[#e7dfd3] p-6">
              <span className="absolute right-4 top-4 rounded-full bg-[#d4f259] px-3 py-1 text-[11px] font-bold uppercase text-[#0f2922]">
                • Best Seller
              </span>
              <div className="h-44 w-28 rounded-sm bg-[#c9a87c] shadow-md" />
            </div>
            <div className="flex items-end justify-between p-5">
              <div>
                <h3 className="font-display text-2xl text-[#0f2922]">
                  COVA HOUSE BLEND
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Chocolate / Caramel / Hazelnut
                </p>
                <p className="mt-4 font-display text-xl text-[#0f2922]">
                  $18.00
                </p>
              </div>
              <Link
                href="#buy-blend"
                className="group flex items-center gap-2 rounded-full bg-[#0f2922] py-1.5 pl-4 pr-1.5 font-display text-xs text-white"
              >
                <span>SHOP NOW</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922]">
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </article>

          {/* Card 2 */}
          <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
            <div className="relative flex h-[280px] items-center justify-center bg-[#e4e6e5] p-6">
              <span className="absolute right-4 top-4 rounded-full bg-[#d4f259] px-3 py-1 text-[11px] font-bold uppercase text-[#0f2922]">
                • New
              </span>
              <div className="h-48 w-32 rounded-sm bg-[#d8d0c0] shadow-md" />
            </div>
            <div className="flex items-end justify-between p-5">
              <div>
                <h3 className="font-display text-2xl text-[#0f2922]">
                  ETHIOPIA SINGLE ORIGIN
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Blueberry / Citrus / Floral
                </p>
                <p className="mt-4 font-display text-xl text-[#0f2922]">
                  $22.00
                </p>
              </div>
              <Link
                href="#buy-ethiopia"
                className="group flex items-center gap-2 rounded-full bg-[#d4f259] py-1.5 pl-4 pr-1.5 font-display text-xs text-[#0f2922]"
              >
                <span>SHOP NOW</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0f2922]">
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </article>

          {/* Card 3: Static COVA mug + iced glass */}
          <article
            id="cold-brew-card"
            className="overflow-hidden rounded-3xl border border-gray-200 bg-white"
          >
            <div className="relative flex h-[280px] items-center justify-center gap-4 bg-[#f2f4f3] p-6">
              <span className="absolute right-4 top-4 rounded-full bg-[#d4f259] px-3 py-1 text-[11px] font-bold uppercase text-[#0f2922]">
                • Fan Favorite
              </span>
              <CovaCup className="w-[115px] -rotate-3 drop-shadow-md" />
              <div className="h-36 w-24 rounded-xl border border-black/10 bg-gradient-to-b from-[#6e472b] via-[#c7a17a] to-[#f7f4ee] shadow-sm" />
            </div>
            <div className="flex items-end justify-between p-5">
              <div>
                <h3 className="font-display text-2xl text-[#0f2922]">
                  COLD BREW
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Cocoa / Brown Sugar / Smooth
                </p>
                <p className="mt-4 font-display text-xl text-[#0f2922]">
                  $6.00
                </p>
              </div>
              <Link
                href="#order-cold-brew"
                className="group flex items-center gap-2 rounded-full bg-[#d4f259] py-1.5 pl-4 pr-1.5 font-display text-xs text-[#0f2922]"
              >
                <span>ORDER NOW</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0f2922]">
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}