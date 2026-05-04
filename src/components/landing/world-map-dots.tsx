"use client";

import { motion } from "framer-motion";

const dots = [
  { x: 18, y: 35, d: 0 },
  { x: 22, y: 42, d: 0.1 },
  { x: 48, y: 30, d: 0.2 },
  { x: 52, y: 38, d: 0.15 },
  { x: 72, y: 40, d: 0.25 },
  { x: 78, y: 52, d: 0.3 },
  { x: 35, y: 55, d: 0.2 },
  { x: 58, y: 58, d: 0.35 },
  { x: 85, y: 48, d: 0.4 },
  { x: 28, y: 62, d: 0.45 },
  { x: 44, y: 68, d: 0.5 },
];

export function WorldMapDots() {
  return (
    <svg
      viewBox="0 0 100 80"
      className="h-full w-full opacity-90"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="dotGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* simplified arcs suggesting continents */}
      <path
        d="M10 38 Q25 28 45 32 T78 36 Q88 42 82 52 Q70 62 52 58 Q38 54 28 48 Q14 44 10 38"
        fill="none"
        stroke="rgba(148,163,184,0.12)"
        strokeWidth="0.4"
      />
      <path
        d="M42 22 Q52 18 62 24 Q72 30 68 40"
        fill="none"
        stroke="rgba(148,163,184,0.1)"
        strokeWidth="0.35"
      />
      {dots.map((d, i) => (
        <motion.circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={1.2}
          fill="url(#dotGlow)"
          initial={{ opacity: 0.2, scale: 0.5 }}
          animate={{ opacity: [0.35, 0.95, 0.45], scale: [0.8, 1.15, 0.9] }}
          transition={{
            duration: 3.5,
            delay: d.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
