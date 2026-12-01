import { profile } from "@/data/content";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--glass-border)] bg-ink-900/40">
      <div className="section-pad flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg text-ink-100">{profile.name}</p>
          <p className="mt-1 max-w-md text-sm text-ink-500">{profile.brand}</p>
        </div>
        <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-signal">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-signal">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-signal">
            Email
          </a>
        </div>
      </div>
      <div className="section-pad border-t border-[var(--glass-border)] py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500">
        © {year} {profile.name}. Built with Next.js & WebGL.
      </div>
    </footer>
  );
}
