"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechScene } from "@/components/three/SceneGate";

export function TechUniverse() {
  const [active, setActive] = useState<string | null>(null);
  const [category, setCategory] = useState(skills[0]?.category ?? "Cloud");

  const group = skills.find((s) => s.category === category) ?? skills[0];

  return (
    <section id="tech" className="relative section-pad py-24 lg:py-32">
      <SectionHeading
        eyebrow="Tech universe"
        title="An interactive skill constellation."
        description="Explore the stack I work with across cloud, DevOps, backend, data, and security. Levels are self-assessed and editable in content."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass relative h-[420px] overflow-hidden rounded-2xl sm:h-[480px]"
        >
          <TechScene className="h-full w-full" onSelect={setActive} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/80 to-transparent p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-500">
              {active ? `Selected · ${active}` : "Hover a node · drag to orbit"}
            </p>
          </div>
        </motion.div>

        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {skills.map((s) => (
              <button
                key={s.category}
                type="button"
                onClick={() => setCategory(s.category)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition ${
                  category === s.category
                    ? "bg-signal text-ink-950"
                    : "border border-[var(--glass-border)] text-ink-500 hover:border-signal/40 hover:text-signal"
                }`}
              >
                {s.category}
              </button>
            ))}
          </div>

          <ul className="space-y-4">
            {group.items.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="mb-1.5 flex items-baseline justify-between gap-3">
                  <span className="text-sm text-ink-100 sm:text-base">
                    {item.name}
                  </span>
                  <span className="font-mono text-[10px] text-ink-500">
                    {item.level}%
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-ink-800">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-signal-deep to-signal"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
