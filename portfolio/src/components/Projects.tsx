import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects, type Project } from '../data/content';
import { GitHubIcon } from './BrandIcons';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'devops', label: 'DevOps' },
  { id: 'demo', label: 'Demo' },
] as const;

type FilterId = (typeof filters)[number]['id'];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow)] sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        {project.tags.map(tag => (
          <span
            key={tag}
            className="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
          >
            {tag}
          </span>
        ))}
        {project.demoNote && (
          <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
            Demo architecture
          </span>
        )}
      </div>

      <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-[var(--text)]">
        {project.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-[var(--accent)]">
        {project.subtitle}
      </p>

      <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-muted)]">
        <p>
          <span className="font-semibold text-[var(--text)]">Problem. </span>
          {project.problem}
        </p>
        <p>
          <span className="font-semibold text-[var(--text)]">Solution. </span>
          {project.solution}
        </p>
      </div>

      <ul className="mt-5 space-y-2 text-sm text-[var(--text-muted)]">
        {project.features.map(feature => (
          <li key={feature} className="flex gap-2">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
              aria-hidden
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map(tech => (
          <span
            key={tech}
            className="rounded-lg bg-[var(--bg-soft)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.demoNote && (
        <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
          {project.demoNote}
        </p>
      )}

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <GitHubIcon size={16} />
          GitHub
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#04110f] transition hover:brightness-110"
          >
            <ExternalLink size={16} aria-hidden />
            Live demo
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterId>('all');
  const filtered = useMemo(
    () =>
      filter === 'all' ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
            >
              Work that shows how I build and ship.
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map(item => {
              const selected = item.id === filter;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    selected
                      ? 'bg-[var(--accent)] text-[#04110f]'
                      : 'border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
