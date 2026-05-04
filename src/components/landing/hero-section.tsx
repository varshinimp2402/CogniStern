"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroShowcase } from "@/components/landing/hero-showcase";
import { NeuralHeroBg } from "@/components/landing/neural-hero-bg";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pt-16"
    >
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-400/5 blur-[100px]" />
      </div>

      <div className="absolute inset-0 opacity-40">
        <NeuralHeroBg />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl flex-1 items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div style={{ y, opacity }} className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-cyan-200/90"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Agentic AI · Talent Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="glow-text bg-gradient-to-br from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              From 1% to 100%
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-400 bg-clip-text text-transparent">
              Every Candidate Evaluated
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            AI-powered agentic interviews that scale hiring from 15 candidates to 500+ with zero bias
            and full intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" asChild>
              <a href="#final-cta">Request Demo</a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="#demo" className="gap-2">
                <Play className="h-4 w-4 text-cyan-300" />
                See How It Works
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-8 text-sm text-slate-500"
          >
            <div>
              <p className="font-mono text-2xl font-semibold text-white">500+</p>
              <p>interviews / week</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">100%</p>
              <p>candidate coverage</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white">&lt;5h</p>
              <p>recruiter time</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <HeroShowcase />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 pb-8 text-center"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-slate-600">Scroll to explore</span>
        <div className="mx-auto mt-3 h-10 w-px bg-gradient-to-b from-cyan-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}
