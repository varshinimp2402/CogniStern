"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { BadgeCheck, Brain, Eye, FileSearch, Layers, Sparkles } from "lucide-react";

import { DeckImage } from "@/components/landing/deck-image";
import { cn } from "@/lib/utils";
import { assets } from "@/lib/marketing-assets";

const features = [
  {
    title: "Agentic Interview Engine",
    description: "Dynamic follow-ups that mirror elite interviewers — probing reasoning, not keywords.",
    detail: "Real human-like pacing and empathy cues baked into the agent policy.",
    icon: Sparkles,
  },
  {
    title: "Multi-Modal AI Analysis",
    description: "Speech, facial micro-expressions, behavior, and semantic content in one model stack.",
    detail: "Fused embeddings for a single holistic score — not siloed tools.",
    icon: Layers,
  },
  {
    title: "Thinking-Level Evaluation",
    description: "Depth of reasoning, not just correct answers. Maps how candidates build arguments.",
    detail: "Graph-based reasoning traces for staff+ and research roles.",
    icon: Brain,
  },
  {
    title: "Confidence & Behavioral Insights",
    description: "Tone, hesitation patterns, engagement — the signals humans notice at scale.",
    detail: "Calibrated confidence intervals per competency.",
    icon: BadgeCheck,
  },
  {
    title: "Cheating & Integrity Detection",
    description: "Eye gaze anomalies, multiple voices, tab-switch heuristics — enterprise-grade integrity.",
    detail: "Privacy-preserving — configurable retention and audit trails.",
    icon: Eye,
  },
  {
    title: "Explainable AI Reports",
    description: "Timestamped insights recruiters can defend in hiring committees.",
    detail: "Export to ATS as structured evidence, not a black-box number.",
    icon: FileSearch,
  },
];

export function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section id="features" ref={ref} className="relative border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-violet-400/90"
          >
            Platform depth
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Intelligence at every layer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.06 }}
            className="mt-5 text-lg text-slate-400"
          >
            From first question to final packet — engineered for decisions enterprises can trust.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((f, i) => (
            <motion.button
              type="button"
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 + i * 0.06 }}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "glass-panel group relative overflow-hidden rounded-2xl p-6 text-left ring-1 transition-all duration-300",
                active === i
                  ? "border-cyan-400/30 bg-cyan-500/5 ring-cyan-400/40"
                  : "border-transparent ring-white/10 hover:ring-cyan-400/25",
              )}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-600/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <f.icon className="relative h-8 w-8 text-cyan-300" />
              <h3 className="relative mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-400">{f.description}</p>
              <p className="relative mt-4 font-mono text-xs text-slate-500">{f.detail}</p>
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mt-24 space-y-10"
        >
          <p className="text-center text-sm font-medium uppercase tracking-widest text-slate-500">
            Live intelligence surfaces
          </p>
          <div className="grid gap-8 lg:grid-cols-3">
            <DeckImage
              src={assets.semanticAnalysis}
              alt="Semantic analysis of candidate responses and technical depth"
              aspect="deck"
            />
            <DeckImage
              src={assets.thinkingEvaluation}
              alt="Thinking-level evaluation with dimensional reasoning scores"
              aspect="deck"
            />
            <DeckImage
              src={assets.integrityGuard}
              alt="AI interview guard: real-time integrity monitoring and violation detection"
              aspect="deck"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
