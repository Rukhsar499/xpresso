"use client";

import React from "react";
import Link from "next/link";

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

const ORIGINS = [
  {
    num: "01",
    country: "ETHIOPIA",
    notes: "FLORAL / CITRUS / HONEY",
    desc: "Bright, expressive, and beautifully aromatic.",
    img: "/4.avif",
    href: "#origin-ethiopia",
  },
  {
    num: "02",
    country: "COLOMBIA",
    notes: "CARAMEL / CHOCOLATE / BERRY",
    desc: "Balanced sweetness with a rich, smooth finish.",
    img: "/5.avif",
    href: "#origin-colombia",
  },
  {
    num: "03",
    country: "BRAZIL",
    notes: "COCOA / HAZELNUT / TOFFEE",
    desc: "Comforting, nutty, and effortlessly smooth.",
    img: "/6.avif",
    href: "#origin-brazil",
  },
  {
    num: "04",
    country: "GUATEMALA",
    notes: "PLUM / CACAO / SPICE",
    desc: "Deep complexity with a bright fruit finish.",
    img: "/7.avif",
    href: "#origin-guatemala",
  },
];

export default function SourceOriginsSection() {
  return (
    <section
      id="source-section"
      className="relative z-20 w-full bg-[#f3f9e3] px-4 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0f2922]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b8eb32]" />
              From the Source
            </span>

            {/* Heading + Script (Clean spacing, no overlap) */}
            <div className="mt-4">
              <h2 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-[#0f2922] sm:text-7xl lg:text-[78px]">
                A WORLD
                <br />
                IN EVERY
                <br />
                CUP.
              </h2>
              <span className="font-script mt-1 inline-block text-3xl text-[#1b4d3e] sm:ml-24 sm:text-5xl">
                Taste the journey.
              </span>
            </div>
          </div>

          <Link
            href="#origins"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#0f2922] py-1.5 pl-5 pr-1.5 font-display text-xs tracking-wide text-white transition hover:bg-[#173b31]"
          >
            <span>EXPLORE ALL ORIGINS</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8f028] text-[#0f2922] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* Origin Rows: Hover karne par box white hoga */}
        <div className="mt-12 divide-y divide-black/10">
          {ORIGINS.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group relative flex flex-col justify-between gap-4 rounded-2xl px-4 py-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_34px_rgba(15,41,34,0.08)] sm:flex-row sm:items-center sm:px-6"
            >
              {/* Left: Number + Country */}
              <div className="flex items-center gap-6 sm:gap-10">
                <span className="font-mono text-sm font-semibold text-gray-500 transition-colors group-hover:text-[#0f2922]">
                  {item.num}
                </span>
                <h3 className="font-display text-4xl uppercase tracking-tight text-[#0f2922] sm:text-5xl lg:text-6xl">
                  {item.country}
                </h3>
              </div>

              {/* Right: Notes + Description + Thumbnail + Arrow */}
              <div className="flex flex-wrap items-center justify-between gap-5 sm:justify-end sm:gap-8">
                <div className="max-w-[230px]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f2922]">
                    {item.notes}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    {item.desc}
                  </p>
                </div>

                <div className="relative h-16 w-28 overflow-hidden rounded-xl bg-[#dce8c4] sm:h-20 sm:w-36">
                  <img
                    src={item.img}
                    alt={item.country}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c8f028] text-[#0f2922] transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}