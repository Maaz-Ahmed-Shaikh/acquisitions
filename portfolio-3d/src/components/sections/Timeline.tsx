"use client";

import { motion } from "framer-motion";
import { education, experience, training } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  ...experience.map((e) => ({
    ...e,
    subtitle: `${e.org} · ${e.location}`,
  })),
  ...education.map((e) => ({
    ...e,
    subtitle: e.org,
    bullets: undefined as string[] | undefined,
  })),
  ...training.map((t) => ({
    title: t.title,
    org: t.org,
    period: t.note,
    kind: t.kind,
    subtitle: t.org,
    bullets: undefined as string[] | undefined,
  })),
];

const kindLabel: Record<string, string> = {
  experience: "Experience",
  education: "Education",
  training: "Training",
};

export function Timeline() {
  return (
    <section id="timeline" className="relative section-pad py-24 lg:py-32">
      <SectionHeading
        eyebrow="Timeline"
        title="Path so far."
        description="Education, internship, and training — facts only, no invented roles or certifications."
      />

      <ol className="relative max-w-4xl space-y-0 border-l border-[var(--glass-border)] pl-8 sm:pl-10">
        {items.map((item, index) => (
          <motion.li
            key={`${item.title}-${item.period}`}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="relative pb-12 last:pb-0"
          >
            <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full border-2 border-signal bg-ink-950 sm:-left-[2.65rem]" />
            <p className="eyebrow">{kindLabel[item.kind]}</p>
            <h3 className="mt-2 font-display text-xl text-ink-100 sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-1 text-signal">{item.subtitle}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
              {item.period}
            </p>
            {"bullets" in item && item.bullets ? (
              <ul className="mt-4 space-y-2">
                {item.bullets.map((b) => (
                  <li key={b} className="text-sm leading-relaxed text-ink-300">
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
