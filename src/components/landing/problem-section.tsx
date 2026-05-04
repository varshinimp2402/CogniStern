"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Clock, Filter, Users } from "lucide-react";

import { DeckImage } from "@/components/landing/deck-image";
import { assets } from "@/lib/marketing-assets";

const stats = [
  { label: "Applications in", value: "5,000+", sub: "per role", icon: Users },
  { label: "Actually interviewed", value: "~15", sub: "Manual bottleneck", icon: Filter },
  { label: "Time per interview", value: "3 hrs", sub: "Scheduling + live calls", icon: Clock },
  { label: "Outcome", value: "High bias", sub: "Missed talent", icon: AlertTriangle },
];

export function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="problem"
      ref={ref}
      className="relative border-t border-white/5 bg-slate-950/50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="text-sm font-medium uppercase tracking-widest text-rose-400/90"
            >
              The broken funnel
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 }}
              className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Modern Hiring is{" "}
              <span className="bg-gradient-to-r from-rose-300 to-orange-300 bg-clip-text text-transparent">
                Broken
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400"
            >
              Floods of applicants collapse into a tiny set of live interviews. Recruiters burn out,
              coverage stays at 1%, and exceptional candidates never get a fair shot.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <DeckImage
              src={assets.hiringFunnel}
              alt="The hiring funnel: five thousand candidates enter and only one percent are interviewed at the bottom"
              aspect="deck"
              frameClassName="ring-rose-500/20"
            />
          </motion.div>
        </div>

        

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="glass-panel rounded-2xl p-6 ring-1 ring-white/10"
            >
              <s.icon className="h-5 w-5 text-rose-400/80" />
              <p className="mt-4 font-mono text-3xl font-semibold text-white">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-200">{s.label}</p>
              <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
