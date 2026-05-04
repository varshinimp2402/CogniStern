"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, LineChart, MessageSquare } from "lucide-react";

import { DeckImage } from "@/components/landing/deck-image";
import { assets } from "@/lib/marketing-assets";

const points = [
  {
    title: "Fully automated video interviews",
    body: "Candidates meet a human-grade agent that listens, adapts, and probes in real time.",
    icon: Bot,
  },
  {
    title: "Adaptive questioning",
    body: "True agentic behavior — follow-ups based on how people think, not a static script.",
    icon: MessageSquare,
  },
  {
    title: "Real-time evaluation",
    body: "Live scoring streams to your team with explainable signals the moment the session ends.",
    icon: LineChart,
  },
];

export function SolutionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="solution"
      ref={ref}
      className="relative py-24 sm:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-cyan-400/90"
          >
            The CogniStern way
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.05 }}
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Meet Your{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Agentic AI Interviewer
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-slate-400"
          >
            One platform to run interviews at scale, understand depth of thought, and ship offers
            with confidence.
          </motion.p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="glass-panel flex gap-4 rounded-2xl p-6 ring-1 ring-cyan-400/10"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 ring-1 ring-cyan-400/30">
                  <p.icon className="h-6 w-6 text-cyan-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-slate-400">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <DeckImage
              src={assets.adaptiveQuestioning}
              alt="Adaptive questioning engine: branching follow-ups based on confident, uncertain, or weak answers"
              aspect="deck"
              frameClassName="ring-violet-400/25"
            />
            <p className="text-center text-xs text-slate-500">
              Every answer shapes the next question — deeper evaluation, not a static script.
            </p>
          </motion.div>
        </div>

        
      </div>
    </section>
  );
}
