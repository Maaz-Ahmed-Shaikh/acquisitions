import { motion } from 'framer-motion';
import { timeline } from '../data/content';

const typeLabel = {
  experience: 'Experience',
  education: 'Education',
  training: 'Training',
} as const;

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="experience-heading"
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
            Experience & education
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            A clear timeline — no invented titles.
          </h2>
        </motion.div>

        <ol className="relative mt-12 space-y-6 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-[var(--border-strong)] sm:before:left-4">
          {timeline.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="relative grid gap-4 pl-10 sm:grid-cols-[9.5rem_1fr] sm:gap-8 sm:pl-12"
            >
              <span
                className="absolute left-0 top-2 h-6 w-6 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:left-1 sm:h-7 sm:w-7"
                aria-hidden
              />
              <div className="pt-1">
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {item.period}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {typeLabel[item.type]}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                  {item.org}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.description.map(line => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
