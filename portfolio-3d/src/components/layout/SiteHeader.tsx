"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/data/content";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "glass shadow-panel" : "bg-transparent",
      )}
    >
      <div className="section-pad flex h-16 items-center justify-between lg:h-20">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-[0.18em] text-ink-100 sm:text-base"
        >
          MAZ<span className="text-signal">.</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-500 transition hover:text-signal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.resumePath}
            download
            className="hidden rounded-full border border-signal/40 bg-signal/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-signal transition hover:bg-signal hover:text-ink-950 sm:inline-flex"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--glass-border)] text-ink-300 lg:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--glass-border)] bg-ink-900/95 px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-ink-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.resumePath}
              download
              className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-signal"
              onClick={() => setOpen(false)}
            >
              Download resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
