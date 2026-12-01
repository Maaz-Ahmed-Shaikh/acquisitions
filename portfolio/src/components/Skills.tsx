import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/content';

export function Skills() {
  const [active, setActive] = useState(skillCategories[0]?.id ?? 'cloud');
  const category = useMemo(
    () => skillCategories.find(c => c.id === active) ?? skillCategories[0],
    [active]
  );

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Tools I use to ship and operate systems.
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            Levels are editable honesty markers — strength from recent projects,
            not certificates.
          </p>
        </motion.div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          {skillCategories.map(cat => {
            const selected = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                id={`skill-tab-${cat.id}`}
                aria-controls={`skill-panel-${cat.id}`}
                onClick={() => setActive(cat.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? 'bg-[var(--accent)] text-[#04110f]'
                    : 'border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <motion.div
          key={category.id}
          id={`skill-panel-${category.id}`}
          role="tabpanel"
          aria-labelledby={`skill-tab-${category.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid gap-4 sm:grid-cols-2"
        >
          {category.skills.map((skill, index) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition hover:border-[var(--border-strong)]"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-medium text-[var(--text)]">
                  {skill.name}
                </span>
                <span className="text-sm tabular-nums text-[var(--text-muted)]">
                  {skill.level}%
                </span>
              </div>
              <div
                className="skill-track h-2 overflow-hidden rounded-full"
                aria-hidden
              >
                <motion.div
                  className="skill-fill h-full rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.04,
                    ease: 'easeOut',
                  }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
