import { motion } from 'framer-motion';
import { Cloud, Container, GitBranch, Package, Workflow } from 'lucide-react';
import { pipelineSteps } from '../data/content';

const icons = {
  github: GitBranch,
  actions: Workflow,
  docker: Container,
  registry: Package,
  k8s: Cloud,
} as const;

export function Pipeline() {
  return (
    <section
      id="pipeline"
      className="relative scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="pipeline-heading"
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
            DevOps workflow
          </p>
          <h2
            id="pipeline-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            From commit to cluster — a calm delivery path.
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            GitHub → GitHub Actions → Docker → Registry → Kubernetes / Cloud.
          </p>
        </motion.div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute left-[10%] right-[10%] top-[2.35rem] hidden h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40 lg:block"
            aria-hidden
          />

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {pipelineSteps.map((step, index) => {
              const Icon = icons[step.id];
              return (
                <motion.li
                  key={step.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-center"
                >
                  <div
                    className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    style={{
                      animation: `pipeline-pulse 2.8s ease-in-out ${index * 0.35}s infinite`,
                    }}
                  >
                    <Icon size={22} aria-hidden />
                  </div>
                  <p className="font-display text-base font-semibold text-[var(--text)]">
                    {step.label}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {step.detail}
                  </p>
                  {index < pipelineSteps.length - 1 && (
                    <span className="mt-3 block text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)] lg:hidden">
                      next →
                    </span>
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
