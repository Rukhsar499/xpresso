"use client";

import React, { useEffect, useRef } from "react";
import CovaCup from "./CovaCup";

// Photo ke andar mug kahan hai (0 se 1). Zaroorat ho to tune karo.
const MUG = { x: 0.447, y: 0.47, h: 0.27, rotate: -15 }; // h = photo width ka hissa
const PHOTO = "/hero-bg.avif";
const HAS_CLEAN_PHOTO = false; // bina mug wali photo lagane par true

type Pose = { x: number; y: number; rz: number; ry: number; s: number };
type Key = Pose & { p: number };

// x = vw, y = vh. p = hero ke BAAD ka scroll (0 se 1)
const CENTER: Pose = { x: -2, y: 8, rz: 0, ry: 0, s: 1 };
const KEYS: Key[] = [
  { p: 0, ...CENTER },
  { p: 0.08, x: 14, y: 4, rz: 8, ry: 45, s: 0.78 },
  { p: 0.21, x: 26, y: -2, rz: -6, ry: 110, s: 0.62 },
  { p: 0.48, x: 29, y: 16, rz: 0, ry: 180, s: 0.74 },
  { p: 0.69, x: -12, y: -6, rz: -8, ry: 220, s: 0.68 },
  { p: 0.73, x: 21, y: -12, rz: 8, ry: 245, s: 0.64 },
  { p: 0.82, x: 18, y: 2, rz: 11, ry: 280, s: 0.62 },
  { p: 0.92, x: 12, y: 8, rz: 12, ry: 320, s: 0.64 },
  { p: 1, x: 6, y: 12, rz: 10, ry: 360, s: 0.66 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const mix = (a: Pose, b: Pose, t: number): Pose => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  rz: lerp(a.rz, b.rz, t),
  ry: lerp(a.ry, b.ry, t),
  s: lerp(a.s, b.s, t),
});

function sample(p: number): Pose {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (p >= a.p && p <= b.p) return mix(a, b, (p - a.p) / (b.p - a.p));
  }
  return KEYS[KEYS.length - 1];
}

const SpinCovaCup = CovaCup as React.ComponentType<{ className?: string }>;

export default function ScrollCoffeeCup() {
  const cupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cup = cupRef.current;
    if (!cup) return;

    const img = new Image();
    img.src = PHOTO;

    let raf = 0;
    let current: Pose | null = null;

    const update = () => {
      raf = requestAnimationFrame(update);

      const hero = document.getElementById("hero");
      const stage = document.getElementById("hero-stage");
      const photo = document.getElementById("hero-photo");
      if (!hero || !stage || !photo || !img.naturalWidth || !cup.offsetHeight) return;

      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const pin = Math.max(1, hero.offsetHeight - vh);
      const t = clamp(window.scrollY / pin);

      // Mug ki screen position (bg-cover ke hisaab se)
      const r = stage.getBoundingClientRect();
      const k = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
      const iw = img.naturalWidth * k;
      const ih = img.naturalHeight * k;
      const hand: Pose = {
        x: ((r.left + (r.width - iw) / 2 + MUG.x * iw - vw / 2) / vw) * 100,
        y: ((r.top + (r.height - ih) / 2 + MUG.y * ih - vh / 2) / vh) * 100,
        rz: MUG.rotate,
        ry: 0,
        s: (MUG.h * iw) / cup.offsetHeight,
      };

      let target: Pose;
      if (window.scrollY <= pin) {
        const start = HAS_CLEAN_PHOTO ? 0.08 : 0.35;
        target = mix(hand, CENTER, smooth((t - start) / (1 - start)));
      } else {
        const max = document.documentElement.scrollHeight - vh;
        target = sample(clamp((window.scrollY - pin) / Math.max(1, max - pin)));
      }

      current = current ? mix(current, target, 0.12) : target;

      cup.style.transform = `translate3d(calc(-50% + ${current.x}vw), calc(-50% + ${current.y}vh), 0) rotate(${current.rz}deg) scale(${current.s})`;
      cup.style.setProperty("--cup-spin", `${current.ry}deg`);
      cup.style.opacity = String(
        HAS_CLEAN_PHOTO ? clamp(t / 0.06) : clamp((t - 0.1) / 0.25)
      );
      photo.style.opacity = String(1 - smooth((t - 0.1) / 0.45));
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={cupRef}
      className="pointer-events-none fixed left-1/2 top-1/2 z-30 hidden opacity-0 will-change-transform lg:block"
    >
      <SpinCovaCup className="w-[310px] select-none drop-shadow-[0_32px_48px_rgba(0,0,0,0.45)]" />
    </div>
  );
}