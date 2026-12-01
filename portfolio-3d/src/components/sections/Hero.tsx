"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Mail } from "lucide-react";
import { profile } from "@/data/content";
import { HeroScene } from "@/components/three/SceneGate";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-ink-950"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-wash" />
      <div className="pointer-events-none absolute inset-0 grid-atmosphere opacity-70" />

      <div className="section-pad relative grid min-h-[100svh] items-center gap-10 pb-16 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-20 lg:pt-24">
        <div className="relative z-10 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow"
          >
            {profile.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-5 font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[0.92] tracking-tight text-ink-100"
          >
            {profile.heroH1}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="mt-6 max-w-xl font-display text-lg font-medium leading-snug text-signal sm:text-2xl"
          >
            {profile.heroHeadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-4 text-base text-ink-500 sm:text-lg"
          >
            {profile.heroSupport}
          </motion.p>

          <div className="mt-5 h-7 overflow-hidden font-mono text-xs uppercase tracking-[0.22em] text-ink-300">
            <AnimatePresence mode="wait">
              <motion.span
                key={profile.roles[roleIndex]}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-block"
              >
                {profile.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="rounded-full bg-signal px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-950 transition hover:bg-signal-deep hover:text-ink-100"
            >
              View work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[var(--glass-border)] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-300 transition hover:border-signal/50 hover:text-signal"
            >
              Contact
            </a>
            <a
              href={profile.resumePath}
              download
              className="rounded-full border border-ember/40 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ember transition hover:bg-ember/10"
            >
              Resume PDF
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-8 flex items-center gap-4 text-ink-500"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-signal"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-signal"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="transition hover:text-signal"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[48vh] min-h-[320px] w-full lg:h-[70vh]"
          aria-hidden
        >
          <HeroScene className="h-full w-full" />
          <div className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-ink-500">
            Abstract digital core · MS monogram
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-500 transition hover:text-signal"
      >
        Explore
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
