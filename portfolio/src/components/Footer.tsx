import { profile } from '../data/content';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {year} {profile.name}. Built with React, Vite & Tailwind.
        </p>
        <a
          href="#top"
          className="font-medium text-[var(--text)] transition hover:text-[var(--accent)]"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
