"use client";

import { motion } from "framer-motion";

export function NeuralHeroBg() {
  const nodes = [
    { x: 12, y: 22 },
    { x: 28, y: 14 },
    { x: 44, y: 28 },
    { x: 62, y: 18 },
    { x: 78, y: 32 },
    { x: 88, y: 12 },
    { x: 18, y: 48 },
    { x: 38, y: 58 },
    { x: 58, y: 52 },
    { x: 72, y: 62 },
    { x: 92, y: 48 },
    { x: 48, y: 72 },
    { x: 32, y: 82 },
    { x: 68, y: 78 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [0, 6],
    [6, 7],
    [7, 8],
    [8, 9],
    [9, 10],
    [6, 11],
    [11, 12],
    [12, 13],
    [8, 13],
    [2, 8],
    [1, 6],
  ];

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.15" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="0.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {edges.map(([a, b], i) => (
        <motion.line
          key={`e-${a}-${b}-${i}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#edgeGrad)"
          strokeWidth={0.35}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: i * 0.05, ease: "easeOut" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={`n-${i}`}
          cx={n.x}
          cy={n.y}
          r={0.9}
          fill="#22d3ee"
          filter="url(#glow)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          transition={{ duration: 0.5, delay: 0.4 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}
