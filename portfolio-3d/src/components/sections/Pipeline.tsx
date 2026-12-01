"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { pipeline } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Pipeline() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  const run = () => {
    if (running) return;
    setRunning(true);
    setStep(0);
    let i = 0;
    const tick = () => {
      i += 1;
      if (i >= pipeline.length) {
        setRunning(false);
        return;
      }
      setStep(i);
      window.setTimeout(tick, 700);
    };
    window.setTimeout(tick, 700);
  };

  return (
    <section id="pipeline" className="relative section-pad py-24 lg:py-32">
      <SectionHeading
        eyebrow="DevOps pipeline"
        title="From commit to cluster."
        description="An interactive model of the delivery path I design for: GitHub → Actions → Docker → Registry → Kubernetes / Cloud."
      />

      <div className="glass overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            Active stage · {pipeline[step].label}
          </p>
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-950 transition hover:bg-signal-deep disabled:cursor-wait disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            {running ? "Running…" : "Simulate deploy"}
          </button>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-0">
          {pipeline.map((node, index) => {
            const active = index <= step;
            const current = index === step;
            return (
              <div key={node.id} className="flex flex-1 items-center gap-3 lg:flex-col lg:items-stretch lg:gap-0">
                <button
                  type="button"
                  onClick={() => !running && setStep(index)}
                  className={`relative w-full rounded-xl border px-4 py-5 text-left transition lg:min-h-[140px] ${
                    current
                      ? "border-signal bg-signal/10 shadow-glow"
                      : active
                        ? "border-signal/30 bg-ink-800/60"
                        : "border-[var(--glass-border)] bg-ink-900/40"
                  }`}
                >
                  <span className="font-mono text-[10px] text-ink-500">
                    0{index + 1}
                  </span>
                  <p className="mt-2 font-display text-lg text-ink-100">
                    {node.label}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">{node.detail}</p>
                  <AnimatePresence>
                    {current && (
                      <motion.span
                        layoutId="pipeline-pulse"
                        className="absolute right-3 top-3 h-2 w-2 rounded-full bg-signal"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      />
                    )}
                  </AnimatePresence>
                </button>
                {index < pipeline.length - 1 ? (
                  <ArrowRight className="mx-auto hidden h-4 w-4 shrink-0 text-ink-500 lg:my-3 lg:block lg:rotate-0" />
                ) : null}
              </div>
            );
          })}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 border-t border-[var(--glass-border)] pt-6"
        >
          <p className="text-sm leading-relaxed text-ink-300">
            {step === 0 &&
              "Source of truth lives in GitHub — branches, reviews, and versioned infrastructure as code."}
            {step === 1 &&
              "GitHub Actions runs build, test, and quality checks on every meaningful change."}
            {step === 2 &&
              "Docker packages a reproducible runtime so the same artifact moves across environments."}
            {step === 3 &&
              "Images land in a container registry, ready for promotion and audited pulls."}
            {step === 4 &&
              "Kubernetes or cloud targets pull the image, schedule pods, and expose the service."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
