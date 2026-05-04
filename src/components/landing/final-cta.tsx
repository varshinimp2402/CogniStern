"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section
      id="final-cta"
      className="relative border-t border-white/10 bg-gradient-to-b from-slate-950 via-slate-900/80 to-black py-24 sm:py-32"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          Transform Your Hiring Today
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-400"
        >
          Deploy agentic interviews in weeks, not quarters. Show your board a hiring engine that scales
          like infrastructure — with ethics on the console.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button size="lg" asChild>
            <a href="mailto:hello@cognistern.com?subject=Book%20a%20CogniStern%20demo">Book Demo</a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="#hero">Start Free Trial</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
