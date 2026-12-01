"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/SocialIcons";

export function Projects() {
  return (
    <section id="projects" className="relative section-pad py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_right,_var(--hero-glow-2),_transparent_50%)]" />
      <SectionHeading
        eyebrow="Projects"
        title="Systems that ship."
        description="Real repositories and an architecture showcase. No fabricated live demos."
      />

      <div className="grid gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
            className="glass group relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10"
          >
            <div className="absolute -right-16 top-0 h-40 w-40 rounded-full bg-signal/5 blur-3xl transition group-hover:bg-signal/15" />
            <div className="relative grid gap-6 lg:grid-cols-[auto_1fr_auto] lg:items-start">
              <span className="font-mono text-xs text-signal">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl text-ink-100 sm:text-3xl">
                    {project.title}
                  </h3>
                  {project.architectureOnly ? (
                    <span className="rounded-full border border-ember/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ember">
                      {project.demoLabel ?? "Architecture showcase"}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-signal">{project.tagline}</p>
                <p className="mt-4 max-w-3xl leading-relaxed text-ink-500">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[var(--glass-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 lg:flex-col lg:items-end">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-signal/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal transition hover:bg-signal hover:text-ink-950"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Repository
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
                    Demo architecture
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
