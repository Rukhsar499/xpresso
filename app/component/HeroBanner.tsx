"use client";

import React, { useState } from "react";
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

export default function HeroBanner() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#1a2e2b]">
      {/* Background Image (Apni image public/hero-bg.jpg mein rakhein) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-100"
        style={{ backgroundImage: "url('/hero-bg.avif')" }}
      >
        {/* Subtle dark gradient overlay taaki text clearly padha jaye */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-black/10" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-4 py-4 sm:px-8 sm:py-6">
        {/* Top Navbar Pill */}
        <header
          className="animate-reveal relative flex items-center justify-between rounded-full bg-white px-5 py-2.5 shadow-lg sm:px-7"
          style={{ animationDelay: "0.05s" }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl tracking-wide text-[#0f2922]"
          >
            COVA
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#1b302a] md:flex">
            <Link href="#about" className="transition hover:text-[#8ec432]">
              About
            </Link>
            <Link href="#coffee" className="transition hover:text-[#8ec432]">
              Coffee
            </Link>
            <Link href="#menu" className="transition hover:text-[#8ec432]">
              Menu
            </Link>
            <Link href="#journal" className="transition hover:text-[#8ec432]">
              Journal
            </Link>
            <Link href="#locations" className="transition hover:text-[#8ec432]">
              Locations
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="hidden md:block">
            <Link
              href="#order"
              className="group flex items-center gap-3 rounded-full bg-[#0f2922] py-1.5 pl-5 pr-1.5 font-display text-sm tracking-wide text-white transition hover:bg-[#173b31]"
            >
              <span>ORDER ONLINE</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full bg-[#0f2922] md:hidden"
          >
            <span
              className={`h-0.5 w-4 bg-white transition ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-white transition ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-white transition ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>

          {/* Mobile Dropdown */}
          {menuOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-xl md:hidden">
              {["About", "Coffee", "Menu", "Journal", "Locations"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-gray-100 pb-2 text-sm font-semibold text-[#0f2922]"
                  >
                    {item}
                  </Link>
                )
              )}
              <Link
                href="#order"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#0f2922] py-2.5 font-display text-sm tracking-wide text-white"
              >
                ORDER ONLINE
              </Link>
            </div>
          )}
        </header>

        {/* Desktop Floating White Card 1: Top Left */}
        <div className="pointer-events-auto hidden lg:block absolute left-8 top-[16%] z-20">
          <div className="animate-float-1 flex w-[235px] items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-xl">
            <div>
              <h3 className="font-display text-lg leading-none text-[#0f2922]">
                HOUSE BLEND
              </h3>
              <p className="mt-1 text-[11px] font-medium text-gray-500">
                Chocolate · Caramel · Hazelnut
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922]">
              <ArrowUpRightIcon className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* Desktop Floating White Card 2: Top Right */}
        <div className="pointer-events-auto hidden lg:block absolute right-12 top-[23%] z-20">
          <div className="animate-float-2 flex w-[225px] items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-xl">
            <div>
              <h3 className="font-display text-lg leading-none text-[#0f2922]">
                COLD BREW
              </h3>
              <p className="mt-1 text-[11px] font-medium text-gray-500">
                Smooth · Rich · Refreshing
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922]">
              <ArrowUpRightIcon className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* Desktop Floating White Card 3: Bottom Right */}
        <div className="pointer-events-auto hidden lg:block absolute bottom-[10%] right-12 z-20">
          <div className="animate-float-3 flex w-[240px] items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-xl">
            <div>
              <h3 className="font-display text-lg leading-none text-[#0f2922]">
                SIGNATURE LATTE
              </h3>
              <p className="mt-1 text-[11px] font-medium text-gray-500">
                Espresso · Vanilla · Milk
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922]">
              <ArrowUpRightIcon className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* Bottom Left Hero Text Content */}
        <div className="mt-auto max-w-xl pb-4 pt-20 sm:pb-8 sm:pt-32 lg:pb-10 lg:pl-4">
          {/* Line 1 */}
          <div className="overflow-hidden">
            <h1
              className="animate-reveal font-display text-[52px] uppercase leading-[0.95] tracking-tight text-white sm:text-[68px] lg:text-[78px]"
              style={{ animationDelay: "0.2s" }}
            >
              COFFEE
            </h1>
          </div>

          {/* Line 2 + Script Text */}
          <div className="relative flex flex-wrap items-baseline gap-2">
            <div className="overflow-hidden">
              <h1
                className="animate-reveal font-display text-[52px] uppercase leading-[0.95] tracking-tight text-white sm:text-[68px] lg:text-[78px]"
                style={{ animationDelay: "0.35s" }}
              >
                FOR SLOW
              </h1>
            </div>
            <span
              className="animate-reveal font-script text-3xl text-[#d4f259] sm:text-4xl lg:absolute lg:left-[210px] lg:top-[18px] lg:whitespace-nowrap lg:text-[42px]"
              style={{ animationDelay: "0.55s" }}
            >
              Made with care.
            </span>
          </div>

          {/* Line 3 */}
          <div className="overflow-hidden">
            <h1
              className="animate-reveal font-display text-[52px] uppercase leading-[0.95] tracking-tight text-white sm:text-[68px] lg:text-[78px]"
              style={{ animationDelay: "0.5s" }}
            >
              MOMENTS.
            </h1>
          </div>

          {/* Subtitle Description */}
          <p
            className="animate-reveal mt-5 max-w-md text-sm leading-relaxed text-white/90 sm:text-[15px]"
            style={{ animationDelay: "0.7s" }}
          >
            Specialty coffee, beautifully roasted and thoughtfully brewed for
            mornings, meetings, conversations, and everything in between.
          </p>

          {/* Buttons */}
          <div
            className="animate-reveal mt-7 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: "0.85s" }}
          >
            <Link
              href="#explore"
              className="group flex items-center gap-3 rounded-full bg-[#d4f259] py-1.5 pl-5 pr-1.5 font-display text-sm tracking-wide text-[#0f2922] shadow-lg transition hover:bg-[#c5e544]"
            >
              <span>EXPLORE COFFEE</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0f2922] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="#visit"
              className="group flex items-center gap-3 rounded-full border border-white/60 bg-black/20 py-1.5 pl-5 pr-1.5 font-display text-sm tracking-wide text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <span>VISIT COVA</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0f2922] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>
          </div>

          {/* Mobile / Tablet White Cards Stack */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
            {[
              {
                title: "HOUSE BLEND",
                desc: "Chocolate · Caramel · Hazelnut",
                cls: "animate-float-1",
              },
              {
                title: "COLD BREW",
                desc: "Smooth · Rich · Refreshing",
                cls: "animate-float-2",
              },
              {
                title: "SIGNATURE LATTE",
                desc: "Espresso · Vanilla · Milk",
                cls: "animate-float-3",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`${card.cls} flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-lg`}
              >
                <div>
                  <h3 className="font-display text-base leading-none text-[#0f2922]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">
                    {card.desc}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d4f259] text-[#0f2922]">
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}