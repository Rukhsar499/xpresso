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

const STEPS = [
  {
    num: "01",
    title: "ORIGIN",
    desc: "Coffee sourced from remarkable growing regions.",
    img: "/1.avif",
  },
  {
    num: "02",
    title: "ROAST",
    desc: "Small-batch roasting designed to reveal each bean's character.",
    img: "/2.avif",
  },
  {
    num: "03",
    title: "BREW",
    desc: "Precise brewing that lets every flavor shine.",
    img: "/3.jpg",
  },
];

export default function CraftSection() {
  return (
    <section
      id="craft-section"
      className="relative z-20 w-full bg-white px-4 py-16 sm:px-8 lg:px-14 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Pale Lime Panel (Mug yahan se guzrega) */}
        <div
          id="craft-cup-panel"
          className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-[#eef8dc] p-6 sm:min-h-[540px] sm:p-8 lg:col-span-5"
        >
          <span className="font-display text-5xl uppercase tracking-tight text-[#b8eb32] sm:text-6xl">
            COVA
          </span>
        </div>

        {/* Right Copy + 01/02/03 Cards */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:pl-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0f2922]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b8eb32]" />
              Rooted in Craft
            </span>

            <div className="relative mt-4 max-w-xl">
              <h2 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-[#0f2922] sm:text-6xl lg:text-[68px]">
                BETTER COFFEE
                <br />
                STARTS WITH
                <br />
                BETTER BEANS.
              </h2>
              <span className="font-script absolute -bottom-2 left-[145px] text-3xl text-[#b8eb32] sm:left-[215px] sm:text-4xl">
                From origin to cup.
              </span>
            </div>

            <p className="mt-7 max-w-md text-sm leading-relaxed text-gray-600">
              We work with carefully selected coffee from exceptional growing
              regions, choosing beans for their character, complexity, and story.
            </p>

            <Link
              href="#story"
              className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[#c8f028] py-1.5 pl-5 pr-1.5 font-display text-xs tracking-wide text-[#0f2922] transition hover:bg-[#b8eb32]"
            >
              <span>OUR COFFEE STORY</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0f2922]">
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          {/* 01 / 02 / 03 Row */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.num}>
                <div className="relative h-36 overflow-hidden rounded-2xl bg-[#f3f4f2]">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#c8f028] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0f2922]">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl text-[#0f2922]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}