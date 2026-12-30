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

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-5 pointer-events-none">
      <header
        className="animate-reveal pointer-events-auto relative mx-auto flex max-w-[1440px] items-center justify-between rounded-full bg-white px-5 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:px-7"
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
            {["About", "Coffee", "Menu", "Journal", "Locations"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="border-b border-gray-100 pb-2 text-sm font-semibold text-[#0f2922]"
              >
                {item}
              </Link>
            ))}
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
    </div>
  );
}