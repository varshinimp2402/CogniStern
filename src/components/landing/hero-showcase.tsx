"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import {
  Activity,
  Brain,
  Lock,
  Mic,
  Target,
  User,
  Video,
  Volume2,
} from "lucide-react";

import { WorldMapDots } from "@/components/landing/world-map-dots";

const PHASE_MS = 2800;
const SUBPHASES = 3 as const; // 0 question · 1 answer · 2 scoring

const EXCHANGES = [
  {
    question:
      "Walk me through how you'd debug a latency spike in a distributed system—where do you look first?",
    answer:
      "I'd start with metrics and traces to find the hot path—then drill into that shard or service before touching code.",
    composite: 8.7,
    reasoning: 91,
    communication: 84,
    technical: 86,
    insight: "Structured debugging narrative · strong prioritization",
    delta: "+0.3 vs cohort",
  },
  {
    question: "What tradeoffs matter most before you introduce a cache layer?",
    answer:
      "Freshness vs consistency, eviction behavior, and what happens when the cache is wrong—I'd document those explicitly.",
    composite: 8.9,
    reasoning: 88,
    communication: 90,
    technical: 89,
    insight: "Clear tradeoff framing · production-aware",
    delta: "+0.5 vs cohort",
  },
  {
    question: "Tell me about a time you pushed back on scope—how did you resolve it?",
    answer:
      "I brought usage data to the table and proposed a phased release so we still shipped signal early.",
    composite: 8.8,
    reasoning: 85,
    communication: 92,
    technical: 82,
    insight: "Stakeholder fluency · evidence-led negotiation",
    delta: "+0.4 vs cohort",
  },
] as const;

function AgentVoiceBars({ active }: { active: boolean }) {
  return (
    <div className="flex h-8 items-end justify-center gap-0.5 opacity-90">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-gradient-to-t from-cyan-600 to-cyan-300"
          animate={
            active
              ? {
                  height: [6, 10 + (i % 4) * 4, 7, 14 + (i % 3) * 3, 5],
                }
              : { height: 5 }
          }
          transition={
            active
              ? { duration: 1.1 + i * 0.06, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

function CandidateVoiceBars({ active }: { active: boolean }) {
  return (
    <div className="flex h-7 items-end justify-center gap-0.5">
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-gradient-to-t from-amber-600 to-amber-300"
          animate={
            active
              ? {
                  height: [5, 12 + (i % 3) * 5, 6, 16, 4],
                }
              : { height: 4 }
          }
          transition={
            active
              ? { duration: 0.9 + i * 0.05, repeat: Infinity, ease: "easeInOut", delay: i * 0.04 }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

/** Live interview mock with rotating Q/A phases and scoring. */
export function HeroShowcase() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), PHASE_MS);
    return () => clearInterval(id);
  }, []);

  const exchangeIdx = Math.floor(tick / SUBPHASES) % EXCHANGES.length;
  const phase = tick % SUBPHASES;
  const ex = EXCHANGES[exchangeIdx];

  const agentSpeaking = phase === 0;
  const candidateSpeaking = phase === 1;
  const scoring = phase === 2;

  const timerLabel = useMemo(() => {
    const base = 24 * 60 + 14 + exchangeIdx * 2 + phase;
    const m = Math.floor(base / 60);
    const s = base % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }, [exchangeIdx, phase]);

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="relative min-h-[min(540px,74vh)] w-full max-h-[min(620px,82vh)]">
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-600/20 blur-2xl" />

        <div className="glass-panel relative flex min-h-[inherit] flex-col overflow-hidden rounded-[2rem] ring-1 ring-cyan-400/25">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 ring-1 ring-cyan-400/35">
                <Brain className="h-5 w-5 text-cyan-100" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Live interview</p>
                <p className="font-mono text-[11px] text-slate-500">
                  Exchange {exchangeIdx + 1} of {EXCHANGES.length} ·{" "}
                  {scoring ? "Updating rubric" : agentSpeaking ? "Agent turn" : "Candidate turn"}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400 sm:inline-flex">
                <span className="text-slate-500">Time</span> {timerLabel}
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                LIVE
              </span>
              <span className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 px-2 py-1 text-[10px] text-slate-500">
                <Lock className="h-3 w-3" /> E2EE
              </span>
            </div>
          </div>

          {/* Phase stepper */}
          <div className="flex border-b border-white/5 px-4 py-2 sm:px-5">
            {(["Question", "Answer", "Score"] as const).map((label, i) => (
              <div
                key={label}
                className={`flex flex-1 items-center justify-center gap-1.5 border-b-2 py-1.5 text-[10px] font-medium uppercase tracking-wider transition-colors ${
                  phase === i
                    ? "border-cyan-400 text-cyan-200"
                    : "border-transparent text-slate-600"
                }`}
              >
                <Target className={`h-3 w-3 ${phase === i ? "text-cyan-400" : ""}`} />
                {label}
              </div>
            ))}
          </div>

          {/* Split */}
          <div className="relative flex min-h-0 flex-1 flex-col gap-3 p-3 sm:flex-row sm:gap-0 sm:p-4">
            <motion.div
              className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-slate-900/95 to-black sm:rounded-r-none sm:border-r-0 ${
                agentSpeaking
                  ? "border-cyan-400/50 shadow-[0_0_32px_-8px_rgba(34,211,238,0.35)]"
                  : "border-cyan-500/35"
              }`}
              animate={{ opacity: agentSpeaking ? 1 : 0.88 }}
              transition={{ duration: 0.35 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(34,211,238,0.15)_0%,transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(168,85,247,0.1)_0%,transparent_50%)]" />

              <div className="relative flex items-center justify-between border-b border-white/5 px-3 py-2">
                <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                  AI interviewer
                </span>
                <span
                  className={`flex items-center gap-1 text-[10px] ${agentSpeaking ? "text-cyan-400" : "text-slate-500"}`}
                >
                  <Volume2 className="h-3 w-3" /> {agentSpeaking ? "Speaking" : "Listening"}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col items-center justify-center px-3 py-4 sm:py-6">
                <motion.div
                  className="relative"
                  animate={{ scale: agentSpeaking ? [1, 1.03, 1] : 1 }}
                  transition={{ duration: 2, repeat: agentSpeaking ? Infinity : 0, ease: "easeInOut" }}
                >
                  <div className="absolute inset-0 rounded-full bg-cyan-400/25 blur-2xl" />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-slate-800/90 to-slate-950 shadow-[0_0_40px_-8px_rgba(34,211,238,0.5)] ring-1 ring-white/10 sm:h-28 sm:w-28">
                    <Brain className="h-12 w-12 text-cyan-100 sm:h-16 sm:w-16" strokeWidth={1.1} />
                  </div>
                  <motion.div
                    className="pointer-events-none absolute -inset-3 rounded-3xl border border-dashed border-cyan-500/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>

                <div className="relative z-10 mt-4 w-full max-w-[200px]">
                  <AgentVoiceBars active={agentSpeaking} />
                  <p className="mt-2 text-center text-[11px] text-slate-500">
                    {agentSpeaking ? "Issuing adaptive prompt…" : "Attending to candidate audio"}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="relative hidden w-10 shrink-0 flex-col items-center justify-center bg-black/20 sm:flex">
              <div className="absolute inset-y-8 w-px bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent" />
              <motion.div
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-slate-950/90 shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)]"
                animate={{
                  scale: scoring ? [1, 1.08, 1] : 1,
                  boxShadow: scoring
                    ? ["0 0 20px -4px rgba(168,85,247,0.35)", "0 0 36px 2px rgba(34,211,238,0.4)", "0 0 20px -4px rgba(168,85,247,0.35)"]
                    : undefined,
                }}
                transition={{ duration: 1.5, repeat: scoring ? Infinity : 0 }}
              >
                <Activity className="h-5 w-5 text-cyan-300" />
              </motion.div>
              <span className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-slate-600">
                {scoring ? "Score" : "Link"}
              </span>
            </div>

            <div className="flex items-center gap-2 px-1 sm:hidden">
              <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/40 to-transparent" />
              <Activity className="h-4 w-4 text-cyan-500/70" />
              <div className="h-px flex-1 bg-gradient-to-l from-amber-500/30 to-transparent" />
            </div>

            <motion.div
              className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-slate-900/90 to-black sm:rounded-l-none sm:border-l-0 ${
                candidateSpeaking
                  ? "border-amber-400/45 shadow-[0_0_28px_-8px_rgba(251,191,36,0.22)]"
                  : "border-amber-500/25"
              }`}
              animate={{ opacity: candidateSpeaking ? 1 : 0.88 }}
              transition={{ duration: 0.35 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(251,191,36,0.07)_0%,transparent_55%)]" />

              <div className="relative flex items-center justify-between border-b border-white/5 px-3 py-2">
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-100/95">
                  Candidate
                </span>
                <span className="flex items-center gap-1 text-[10px] text-amber-200/80">
                  <Video className="h-3 w-3" /> Camera on
                </span>
              </div>

              <div className="relative flex flex-1 flex-col items-center justify-center px-3 py-4 sm:py-6">
                <div className="relative w-full max-w-[200px]">
                  <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-amber-400/20 via-transparent to-slate-600/20 blur-md" />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-slate-700/40 to-slate-950 ring-1 ring-white/10">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.5)_100%)]" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                    <div className="flex h-full flex-col items-center justify-center pt-3">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-amber-400/10 blur-xl" />
                        <motion.div
                          className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/20 bg-gradient-to-b from-slate-600/80 to-slate-900 shadow-inner sm:h-[5.25rem] sm:w-[5.25rem]"
                          animate={{ scale: candidateSpeaking ? [1, 1.04, 1] : 1 }}
                          transition={{ duration: 1.8, repeat: candidateSpeaking ? Infinity : 0 }}
                        >
                          <User className="h-10 w-10 text-slate-300/90 sm:h-11 sm:w-11" strokeWidth={1.25} />
                        </motion.div>
                      </div>
                      <div className="mt-3 w-full px-2">
                        <CandidateVoiceBars active={candidateSpeaking} />
                      </div>
                      <p className="mt-2 px-2 text-center text-[10px] leading-snug text-slate-500">
                        {candidateSpeaking ? "Answering · streamed to agent" : "Awaiting next prompt"}
                      </p>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-black/50 px-2 py-1.5 ring-1 ring-white/10 backdrop-blur-sm">
                      <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <Mic className={`h-3 w-3 ${candidateSpeaking ? "text-amber-400" : "text-emerald-400/90"}`} />{" "}
                        {candidateSpeaking ? "Speaking" : "Mic on"}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {candidateSpeaking ? "Live" : "Idle"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Transcript + scoring */}
          <div className="border-t border-white/10 bg-black/30 px-4 py-3 sm:px-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${exchangeIdx}-${phase}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="space-y-3"
              >
                {/* Question */}
                <div className="flex gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 ring-1 ring-cyan-400/30">
                    <Brain className="h-4 w-4 text-cyan-200" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Agent</p>
                    <p className="mt-1 text-[13px] leading-snug text-slate-200">{ex.question}</p>
                  </div>
                </div>

                {phase >= 1 && (
                  <div className="flex gap-3 border-l-2 border-amber-500/30 pl-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 ring-1 ring-amber-400/25">
                      <User className="h-4 w-4 text-amber-100" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Candidate</p>
                      <p className="mt-1 text-[13px] leading-snug text-slate-300">{ex.answer}</p>
                    </div>
                  </div>
                )}

                {/* Rubric — visible in scoring phase */}
                <motion.div
                  className="overflow-hidden rounded-xl bg-black/45 px-3 py-3 ring-1 ring-white/10"
                  initial={false}
                  animate={{
                    opacity: scoring ? 1 : 0.45,
                    scale: scoring ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Live rubric
                    </p>
                    <span className="font-mono text-[10px] text-emerald-400/90">{ex.delta}</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {(
                      [
                        ["Reasoning", ex.reasoning],
                        ["Communication", ex.communication],
                        ["Technical", ex.technical],
                      ] as const
                    ).map(([label, pct]) => (
                      <div key={`${exchangeIdx}-${label}`}>
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>{label}</span>
                          <span className="font-mono text-slate-400">{pct}%</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-800">
                          <motion.div
                            key={`${exchangeIdx}-${label}-bar`}
                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                            initial={{ width: "0%" }}
                            animate={{ width: `${pct}%` }}
                            transition={{
                              duration: scoring ? 0.85 : 0.25,
                              ease: "easeOut",
                              delay: scoring ? 0.08 : 0,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 border-t border-white/5 pt-2 text-[11px] leading-snug text-slate-500">
                    <span className="text-slate-400">AI note · </span>
                    {ex.insight}
                  </p>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <motion.div
              className="mt-3 flex items-center gap-2 rounded-xl bg-black/40 px-3 py-2 ring-1 ring-white/10"
              animate={{ opacity: scoring ? [0.9, 1, 0.9] : [0.75, 1, 0.75] }}
              transition={{ duration: scoring ? 1.2 : 2.5, repeat: Infinity }}
            >
              <Activity className="h-4 w-4 shrink-0 text-violet-400" />
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                {scoring ? (
                  <motion.div
                    key="fuse"
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                    animate={{ width: ["38%", "96%", "44%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                ) : (
                  <motion.div
                    key="stream"
                    className="h-full w-2/5 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                    animate={{ x: ["-120%", "280%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>
              <span className="shrink-0 font-mono text-[10px] text-slate-500">
                {scoring ? "Fusing multimodal signals…" : agentSpeaking ? "Capturing question…" : "Transcribing answer…"}
              </span>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="glass-panel absolute -right-3 top-40 z-10 hidden min-w-[168px] max-w-[200px] rounded-xl p-3 ring-cyan-400/25 xl:block"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          key={exchangeIdx}
        >
          <p className="text-[10px] uppercase tracking-wider text-slate-500">Composite score</p>
          <div className="mt-1 flex items-baseline gap-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={`${exchangeIdx}-${ex.composite}`}
                initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.45 }}
                className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-white"
              >
                {ex.composite.toFixed(1)}
              </motion.span>
            </AnimatePresence>
            <span className="font-mono text-sm text-slate-500">/10</span>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-cyan-300/85">{ex.insight}</p>
        </motion.div>

        <motion.div
          className="glass-panel absolute -left-4 bottom-44 z-10 hidden rounded-xl p-3 ring-violet-400/25 lg:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <p className="text-[10px] uppercase tracking-wider text-slate-500">Integrity</p>
          <p className="text-sm font-medium text-white">No anomalies</p>
          <p className="mt-1 font-mono text-[10px] text-slate-500">Session hash verified</p>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -bottom-8 left-1/2 h-36 w-[110%] max-w-none -translate-x-1/2 opacity-55">
        <WorldMapDots />
      </div>
    </div>
  );
}
