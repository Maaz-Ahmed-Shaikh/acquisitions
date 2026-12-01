import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-60" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-24 pt-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28 lg:pt-12">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-[var(--accent)]"
          >
            Portfolio
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-[clamp(2.4rem,6vw,4.35rem)] font-extrabold leading-[1.05] tracking-tight text-[var(--text)]"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-br from-[var(--text)] via-[var(--text)] to-[var(--accent)] bg-clip-text text-transparent">
              Maaz Ahmed Shaikh
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-5 max-w-xl font-display text-xl font-semibold leading-snug text-[var(--text)] sm:text-2xl"
          >
            {profile.tagline}
          </motion.p>

          <div className="mt-4 h-8 overflow-hidden sm:h-9" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={profile.roles[roleIndex]}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-base font-medium text-[var(--accent)] sm:text-lg"
              >
                {profile.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-4 max-w-lg text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.05rem]"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#04110f] transition hover:brightness-110"
            >
              View Projects
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              <Download size={16} aria-hidden />
              Download Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,var(--glow),transparent_55%)] blur-2xl"
            aria-hidden
          />
          <div className="animate-float-soft relative overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow)]">
            <img
              src={profile.photo}
              alt="Maaz Ahmed Shaikh outdoors in a white shirt"
              width={1080}
              height={1080}
              className="aspect-[4/5] w-full object-cover object-[center_18%] sm:aspect-square lg:aspect-[4/5]"
              fetchPriority="high"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/55 via-transparent to-transparent"
              aria-hidden
            />
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        aria-label="Scroll to about section"
      >
        <span>Scroll</span>
        <ArrowDown size={16} className="animate-bounce" aria-hidden />
      </a>
    </section>
  )
}
