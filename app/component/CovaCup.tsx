"use client";

import React from "react";

export default function CovaCup({
  className = "w-[260px] h-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Cup body cylindrical 3D shading */}
        <linearGradient id="cupBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d8d6ce" />
          <stop offset="22%" stopColor="#f5f4ef" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="85%" stopColor="#e5e3dc" />
          <stop offset="100%" stopColor="#cbc8bf" />
        </linearGradient>

        {/* Lid dark forest green shading */}
        <linearGradient id="lidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d2b22" />
          <stop offset="30%" stopColor="#1b4d3e" />
          <stop offset="65%" stopColor="#163f33" />
          <stop offset="100%" stopColor="#091f18" />
        </linearGradient>

        {/* Lid top rim highlight */}
        <linearGradient id="lidRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#11352a" />
          <stop offset="35%" stopColor="#266350" />
          <stop offset="75%" stopColor="#184638" />
          <stop offset="100%" stopColor="#0b241c" />
        </linearGradient>

        {/* Lime green sleeve cylindrical shading */}
        <linearGradient id="sleeveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8ec424" />
          <stop offset="28%" stopColor="#b8eb42" />
          <stop offset="62%" stopColor="#aee338" />
          <stop offset="100%" stopColor="#85b820" />
        </linearGradient>

        {/* Shadow under lid */}
        <linearGradient id="lidShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </linearGradient>

        {/* Clip path for cup body */}
        <clipPath id="cupClip">
          <path d="M58 122 L302 122 L272 442 C270 456 230 466 180 466 C130 466 90 456 88 442 L58 122 Z" />
        </clipPath>
      </defs>

      {/* Main Cup Body */}
      <g clipPath="url(#cupClip)">
        <path
          d="M58 122 L302 122 L272 442 C270 456 230 466 180 466 C130 466 90 456 88 442 L58 122 Z"
          fill="url(#cupBodyGrad)"
        />

        {/* Subtle shadow right under the lid */}
        <rect x="50" y="122" width="260" height="26" fill="url(#lidShadow)" />

        {/* Lime Green Sleeve */}
        <path
          d="M54 205 Q180 218 306 205 L295 342 Q180 355 65 342 Z"
          fill="url(#sleeveGrad)"
        />

        {/* Top & Bottom subtle sleeve edges */}
        <path
          d="M54 205 Q180 218 306 205"
          stroke="#d2f774"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M65 342 Q180 355 295 342"
          stroke="#6d9918"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
        />

        {/* COVA Bold Typography on Sleeve */}
        <g transform="translate(0, 4)">
          <text
            x="132"
            y="305"
            textAnchor="middle"
            fill="#12382c"
            fontFamily="Impact, 'Anton', 'Arial Black', sans-serif"
            fontSize="82"
            fontWeight="900"
            letterSpacing="-1"
            transform="skewY(2)"
          >
            COVA
          </text>

          {/* Circular Emblem Icon (just like screenshot) */}
          <g transform="translate(244, 276)">
            <circle
              cx="0"
              cy="0"
              r="11"
              stroke="#12382c"
              strokeWidth="2.6"
              fill="none"
            />
            <circle cx="0" cy="0" r="3.5" fill="#12382c" />
          </g>

          {/* SPECIALTY COFFEE Micro Text */}
          <text
            x="266"
            y="273"
            fill="#12382c"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="1.2"
          >
            SPECIALTY
          </text>
          <text
            x="266"
            y="284"
            fill="#12382c"
            fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="1.2"
          >
            COFFEE
          </text>
        </g>

        {/* Bottom rim shadow */}
        <ellipse
          cx="180"
          cy="456"
          rx="92"
          ry="10"
          fill="#b8b5ac"
          opacity="0.5"
        />
      </g>

      {/* Dark Green Lid Assembly */}
      <g>
        {/* Sip spout raised tab */}
        <path
          d="M210 38 L256 38 C262 38 265 42 266 48 L269 64 L204 64 L206 46 C207 41 208 38 210 38 Z"
          fill="url(#lidGrad)"
        />
        <ellipse cx="236" cy="40" rx="26" ry="3.5" fill="#276351" />

        {/* Upper dome of lid */}
        <path
          d="M66 94 L78 64 C80 58 125 53 180 53 C235 53 280 58 282 64 L294 94 Z"
          fill="url(#lidGrad)"
        />
        {/* Dome top edge highlight */}
        <ellipse
          cx="180"
          cy="63"
          rx="102"
          ry="8"
          fill="none"
          stroke="#2c6e5a"
          strokeWidth="1.5"
          opacity="0.75"
        />

        {/* Middle recessed groove */}
        <path d="M56 94 L304 94 L308 104 L52 104 Z" fill="#0b241d" />

        {/* Thick outer lip / rim of lid */}
        <rect
          x="44"
          y="102"
          width="272"
          height="22"
          rx="11"
          fill="url(#lidRimGrad)"
        />
        {/* Subtle specular highlight on lid rim */}
        <path
          d="M56 106 Q180 112 304 106"
          stroke="#3a856e"
          strokeWidth="1.5"
          fill="none"
          opacity="0.65"
        />
      </g>
    </svg>
  );
}