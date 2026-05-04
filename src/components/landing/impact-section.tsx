"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

import { DeckImage } from "@/components/landing/deck-image";
import { assets } from "@/lib/marketing-assets";

export function ImpactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" ref={ref} className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/30 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-emerald-400/90"
          >
            Proof at scale
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Hire like a machine.{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Decide like a human.
            </span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.08 }}
          className="mt-14"
        >
          <DeckImage
            src={assets.compareHumanAi}
            alt="Before and after: one percent evaluated with human interviews versus one hundred percent with AI interviewer"
            aspect="deck"
            frameClassName="ring-cyan-400/30"
          />
          <p className="mt-4 text-center text-sm text-slate-400">
            From 1% coverage to 100% — standardized, fast, and bias-aware at scale.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { stat: "60–80%", label: "time reduction", sub: "on hiring loops" },
            { stat: "10×", label: "more interviews", sub: "per recruiter per day" },
            { stat: "100%", label: "candidate evaluation", sub: "every applicant scored" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="glass-panel rounded-2xl p-8 text-center ring-1 ring-white/10"
            >
              <p className="font-mono text-4xl font-bold tracking-tight text-white md:text-5xl">
                {item.stat}
              </p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-cyan-300/90">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-slate-500">{item.sub}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.45 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#demo"
            className="group inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            Watch the loop in action
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
