"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { DeckImage } from "@/components/landing/deck-image";
import { assets } from "@/lib/marketing-assets";

export function DashboardShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-sm font-medium uppercase tracking-widest text-violet-400/90"
            >
              Command center
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Rankings, scores, and narrative — in one glass dashboard
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.06 }}
              className="mt-5 text-lg text-slate-400"
            >
              Recruiters see an{" "}
              <span className="text-white">8.8/10-style composite</span>, competency breakdowns, and a
              truth-seeking insights panel aligned with how hiring committees actually decide.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <DeckImage
              src={assets.recruiterDashboard}
              alt="CogniStern recruiter dashboard: ranked candidates, scores, and job metrics"
              variant="light"
              aspect="deck"
              frameClassName="ring-white/15"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="mt-16 grid gap-8 lg:grid-cols-2"
        >
          <DeckImage
            src={assets.candidateEvaluation}
            alt="Multi-modal candidate evaluation with behavioral overlays and competency scores"
            aspect="deck"
          />
          <DeckImage
            src={assets.aiReasoning}
            alt="AI reasoning dashboard with transcript highlights and competency breakdown"
            aspect="deck"
          />
        </motion.div>
      </div>
    </section>
  );
}
