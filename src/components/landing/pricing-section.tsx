"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Startup",
    price: "Custom",
    blurb: "For lean teams shipping fast with credible, explainable interviews.",
    features: ["Up to 3 active roles", "Agentic templates · core analytics", "Email support"],
    cta: "Talk to sales",
    highlight: false,
  },
  {
    name: "Growth",
    price: "Custom",
    blurb: "High-volume hiring with fairness monitoring and ATS depth.",
    features: [
      "Unlimited roles · regional policies",
      "Bias dashboards · SOC2-ready workflows",
      "Dedicated solutions engineer",
    ],
    cta: "Book architecture review",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    blurb: "Global rollouts with VPC, custom models, and white-glove governance.",
    features: [
      "Private deployment options",
      "Custom competency graphs",
      "24/7 coverage · exec sponsor",
    ],
    cta: "Design a pilot",
    highlight: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-slate-400"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            SaaS plus usage that tracks your scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.06 }}
            className="mt-4 text-lg text-slate-400"
          >
            Platform subscription <span className="text-white">+</span> pay-per-interview economics so
            you align cost with hiring velocity — not shelfware.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 + i * 0.06 }}
              className={`glass-panel relative flex flex-col rounded-3xl p-8 ring-1 ${
                tier.highlight
                  ? "ring-2 ring-cyan-400/50 shadow-[0_0_60px_-12px_rgba(34,211,238,0.35)]"
                  : "ring-white/10"
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-semibold text-white">{tier.name} Plan</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{tier.blurb}</p>
              <p className="mt-8 font-mono text-4xl font-semibold text-white">{tier.price}</p>
              <p className="text-xs text-slate-500">Tailored to interview volume & regions</p>
              <ul className="mt-8 flex-1 space-y-3 text-sm text-slate-300">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className="mt-10 w-full" variant={tier.highlight ? "default" : "secondary"} asChild>
                <a href="#final-cta">{tier.cta}</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
