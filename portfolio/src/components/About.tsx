import { motion } from 'framer-motion';
import { about } from '../data/content';

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            About
          </p>
          <h2
            id="about-heading"
            className="font-display max-w-2xl text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Engineering with cloud discipline and builder energy.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="space-y-5 text-[1.05rem] leading-relaxed text-[var(--text-muted)]"
          >
            {about.paragraphs.map(p => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="grid gap-3 self-start sm:grid-cols-3 lg:grid-cols-1"
          >
            {about.highlights.map(item => (
              <li
                key={item.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition hover:border-[var(--border-strong)] hover:shadow-[var(--shadow)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-[var(--text)]">
                  {item.value}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
