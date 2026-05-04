"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, Scale, ShieldCheck } from "lucide-react";

const pillars = [
  {
    title: "GDPR & CCPA aligned",
    body: "Regional controls, DSR workflows, and subprocessors under enterprise DPAs — ready for legal review.",
    icon: Scale,
  },
  {
    title: "Secure data handling",
    body: "Encryption in transit and at rest, least-privilege RBAC, and auditable access for every replay.",
    icon: Lock,
  },
  {
    title: "Bias monitoring",
    body: "Continuous fairness dashboards — cohort comparisons with escalation paths when drift is detected.",
    icon: ShieldCheck,
  },
];

export function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="trust" ref={ref} className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/20 via-transparent to-violet-950/20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-slate-400"
          >
            Trust & compliance
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mt-3 text-3xl font-semibold text-white sm:text-4xl"
          >
            Built for regulated enterprises
          </motion.h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="glass-panel rounded-2xl p-8 text-center ring-1 ring-white/10"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/15">
                <p.icon className="h-7 w-7 text-cyan-300" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
