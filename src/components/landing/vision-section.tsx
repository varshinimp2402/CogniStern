"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import { DeckImage } from "@/components/landing/deck-image";
import { assets } from "@/lib/marketing-assets";

export function VisionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/40 via-slate-950 to-slate-950" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-violet-400/90"
          >
            North star
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            The Future of Hiring is{" "}
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent">
              Intelligent
            </span>
          </motion.h2>
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="mt-8 space-y-4 text-lg text-slate-300"
          >
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white">AI-powered</strong> — agents that reason with candidates,
                not chatbots that transcribe.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
              <span>
                <strong className="text-white">Human-centered</strong> — designers in the loop for
                empathy, accessibility, and dignity.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>
                <strong className="text-white">Limitless opportunity</strong> — global talent graph that
                rewards substance over pedigree.
              </span>
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <DeckImage
            src={assets.visionGlobal}
            alt="The future of hiring: global network connecting CogniStern AI to candidates worldwide"
            variant="light"
            aspect="deck"
            frameClassName="ring-cyan-400/25"
          />
        </motion.div>
      </div>
    </section>
  );
}
