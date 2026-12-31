"use client";

import React, { useEffect, useRef } from "react";
import CovaCup from "./CovaCup";

interface Keyframe {
  p: number;
  xVw: number;
  yVh: number;
  rotateZ: number; // 2D tilt
  rotateY: number; // 3D spin angle (degrees)
  scale: number;
}

// Hamesha ascending order (0.0 -> 1.0) mein rakho
const KEYFRAMES: Keyframe[] = [
  { p: 0.0, xVw: -2, yVh: 2, rotateZ: -12, rotateY: 0, scale: 1.02 },     // Hero
  { p: 0.16, xVw: 14, yVh: 4, rotateZ: 8, rotateY: 45, scale: 0.78 },     // Marquee strip
  { p: 0.34, xVw: 26, yVh: -2, rotateZ: -6, rotateY: 110, scale: 0.62 },  // Favorites top-right
  { p: 0.56, xVw: 29, yVh: 16, rotateZ: 0, rotateY: 180, scale: 0.74 },   // Editorial dock
  { p: 0.74, xVw: -12, yVh: -6, rotateZ: -8, rotateY: 220, scale: 0.68 }, // Craft panel entry
  { p: 0.77, xVw: 21, yVh: -12, rotateZ: 8, rotateY: 245, scale: 0.64 },  // SourceOrigins: Top-right
  { p: 0.85, xVw: 18, yVh: 2, rotateZ: 11, rotateY: 280, scale: 0.62 },   // Row 01 (ETHIOPIA)
  { p: 0.93, xVw: 12, yVh: 8, rotateZ: 12, rotateY: 320, scale: 0.64 },   // Row 02/03
  { p: 1.0, xVw: 6, yVh: 12, rotateZ: 10, rotateY: 360, scale: 0.66 },    // Row 04 (GUATEMALA)
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sampleKeyframes(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const curr = KEYFRAMES[i];
    const next = KEYFRAMES[i + 1];
    if (clamped >= curr.p && clamped <= next.p) {
      const span = next.p - curr.p || 1;
      const t = (clamped - curr.p) / span;
      return {
        xVw: lerp(curr.xVw, next.xVw, t),
        yVh: lerp(curr.yVh, next.yVh, t),
        rotateZ: lerp(curr.rotateZ, next.rotateZ, t),
        rotateY: lerp(curr.rotateY, next.rotateY, t),
        scale: lerp(curr.scale, next.scale, t),
      };
    }
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1];
  return { ...last };
}

const SpinCovaCup = CovaCup as React.ComponentType<{
  className?: string;
  spinDeg?: number;
}>;

export default function ScrollCoffeeCup() {
  const cupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cup = cupRef.current;
    if (!cup) return;

    let rafId = 0;
    let current = sampleKeyframes(0);

    const update = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = window.scrollY / maxScroll;
      const target = sampleKeyframes(progress);

      const ease = 0.12;
      current = {
        xVw: lerp(current.xVw, target.xVw, ease),
        yVh: lerp(current.yVh, target.yVh, ease),
        rotateZ: lerp(current.rotateZ, target.rotateZ, ease),
        rotateY: lerp(current.rotateY, target.rotateY, ease),
        scale: lerp(current.scale, target.scale, ease),
      };

      cup.style.transform = `translate3d(calc(-50% + ${current.xVw}vw), calc(-50% + ${current.yVh}vh), 0) rotate(${current.rotateZ}deg) scale(${current.scale})`;
      cup.style.setProperty("--cup-spin", `${current.rotateY}deg`);

      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      ref={cupRef}
      className="pointer-events-none fixed left-1/2 top-1/2 z-30 hidden opacity-100 will-change-transform md:block"
      style={{
        transform:
          "translate3d(calc(-50% - 2vw), calc(-50% + 2vh), 0) rotate(-12deg) scale(1.02)",
        ["--cup-spin" as string]: "0deg",
      }}
    >
      <SpinCovaCup className="w-[230px] select-none drop-shadow-[0_32px_48px_rgba(0,0,0,0.45)] lg:w-[310px]" />
    </div>
  );
}