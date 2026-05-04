"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { assets } from "@/lib/marketing-assets";

export function DemoSection() {
  const ref = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [playing, setPlaying] = useState(false);

  const handlePlayDemo = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    setPlaying(true);
    void video.play();
  };

  return (
    <section id="demo" ref={ref} className="relative border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-sm font-medium uppercase tracking-widest text-cyan-400/90"
          >
            Product tour
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            See CogniStern in motion
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.06 }}
            className="mt-4 text-lg text-slate-400"
          >
            Candidate interview UI, recruiter command center, and live ranking — the full loop in one
            cinematic walkthrough.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.12 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="glass-panel relative aspect-video overflow-hidden rounded-3xl ring-1 ring-cyan-400/25">
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover object-center"
              controls
              playsInline
              preload="metadata"
              poster={assets.agenticInterviewer}
              onPlay={() => setPlaying(true)}
            >
              <source src="/cognistern/demo.mp4" type="video/mp4" />
            </video>
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30 transition-opacity duration-300 ${
                playing ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            />
            <div
              className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6 p-8 text-center transition-opacity duration-300 ${
                playing ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={handlePlayDemo}
                className="group pointer-events-auto relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 shadow-lg shadow-cyan-500/30 transition-transform hover:scale-105"
                aria-label="Play demo video"
              >
                <Play className="ml-1 h-8 w-8 text-white" fill="currentColor" />
                <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/30 opacity-40 group-hover:opacity-60" />
              </button>
              <div>
                <p className="text-lg font-medium text-white drop-shadow-md">
                  Watch the CogniStern walkthrough
                </p>
                <p className="mt-2 max-w-md text-sm text-slate-300 drop-shadow">
                  See the candidate interview UI, recruiter command center, and live ranking in motion.
                </p>
              </div>
              <Button className="pointer-events-auto" variant="outline" size="sm" asChild>
                <a href="#final-cta">Get the full walkthrough</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
