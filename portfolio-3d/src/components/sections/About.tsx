"use client";

import { motion } from "framer-motion";
import { about, profile } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="relative section-pad py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,_var(--hero-glow),_transparent_55%)]" />
      <SectionHeading
        eyebrow="About"
        title="Infrastructure as craft."
        description={profile.brand}
      />

      <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={p}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="max-w-2xl text-lg leading-relaxed text-ink-300"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-signal/10 blur-2xl" />
          <p className="eyebrow">Focus</p>
          <ul className="mt-6 space-y-4">
            {about.focus.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-[var(--glass-border)] pb-4 last:border-0 last:pb-0"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                <span className="font-display text-lg text-ink-100">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            No personal photo — abstract identity only
          </p>
        </motion.aside>
      </div>
    </section>
  );
}
