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

export default function EditorialLatteSection() {
  return (
    <section
      id="editorial-section"
      className="relative z-20 min-h-[115vh] w-full overflow-hidden bg-[#161a18] px-4 py-20 text-white sm:px-8 lg:px-14"
    >
      {/* Background latte-art photography */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: "url('/latte-pour-bg.avif')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0e1f1a]/65 via-black/35 to-[#0e1f1a]/80" />

      <div className="relative z-10 mx-auto flex min-h-[95vh] max-w-[1440px] flex-col justify-between">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <div className="relative max-w-2xl">
            <h2 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[84px]">
              WHEN THE DAY
              <br />
              CALLS FOR
              <br />
              SOMETHING BETTER.
            </h2>
            <span className="font-script absolute -bottom-3 left-[210px] text-3xl text-[#c8f028] sm:left-[285px] sm:text-5xl">
              Take your time.
            </span>
          </div>

          <div className="max-w-xs lg:text-left">
            <p className="text-sm leading-relaxed text-white/80">
              A quiet morning. A long conversation. A creative afternoon. COVA is
              made for the moments that deserve a little more time.
            </p>
            <Link
              href="#about"
              className="group mt-5 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 font-display text-xs tracking-wide text-[#0f2922] transition hover:bg-[#d4f259]"
            >
              <span>DISCOVER COVA</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8f028] text-[#0f2922]">
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Row: Taste Notes Left + Signature Latte Glass Card Right */}
        <div className="mt-24 flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
              Taste Notes
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {["ESPRESSO", "MILK", "VANILLA"].map((note) => (
                <span
                  key={note}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-1.5 text-xs font-semibold tracking-wider text-white backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c8f028]" />
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Target frame jahan mug dock karega */}
          <div
            id="signature-cup-slot"
            className="flex w-[265px] flex-col justify-between rounded-[28px] border border-white/30 bg-white/10 p-3.5 backdrop-blur-md sm:w-[295px]"
          >
            <div className="h-[290px] w-full" aria-hidden="true" />
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-[#0f2922] shadow-lg">
              <div>
                <h3 className="font-display text-2xl leading-none">
                  SIGNATURE LATTE
                </h3>
                <p className="mt-1 text-[11px] font-medium text-gray-500">
                  Espresso · Milk · Vanilla
                </p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c8f028] text-[#0f2922]">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}