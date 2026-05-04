"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, LineChart, MessageCircle } from "lucide-react";

const items = [
  {
    title: "Mock interviews",
    body: "Role-specific scenarios with the same agentic engine enterprises use — practice like it’s real.",
    icon: MessageCircle,
  },
  {
    title: "AI feedback",
    body: "Actionable rubrics: communication, structure, technical depth, and confidence — in minutes.",
    icon: LineChart,
  },
  {
    title: "Adaptive coaching",
    body: "Drills that evolve with you. Close gaps before you sit with a company that uses CogniStern.",
    icon: BookOpen,
  },
];

export function StudentSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="students" ref={ref} className="relative border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            <p className="text-sm font-medium uppercase tracking-widest text-cyan-400/90">
              Student mode
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Practice. Improve.{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Get Hired.
              </span>
            </h2>
            <p className="mt-6 text-lg text-slate-400">
              The same models that evaluate you can train you — ethically, transparently, and on your
              schedule.
            </p>
          </motion.div>

          <div className="space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="glass-panel flex gap-4 rounded-2xl p-6 ring-1 ring-white/10"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 ring-1 ring-violet-400/30">
                  <item.icon className="h-6 w-6 text-violet-300" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-400">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
