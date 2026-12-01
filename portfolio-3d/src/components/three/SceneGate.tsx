"use client";

import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { cn } from "@/lib/cn";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false, loading: () => <FallbackCore /> },
);

const TechCanvas = dynamic(
  () => import("./TechCanvas").then((m) => m.TechCanvas),
  { ssr: false, loading: () => <FallbackUniverse /> },
);

function FallbackCore() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute inset-0 bg-hero-wash" />
      <div className="relative grid place-items-center">
        <div className="h-44 w-44 rounded-full border border-signal/30 bg-ink-800/60 shadow-glow sm:h-56 sm:w-56" />
        <div className="absolute h-28 w-28 rounded-full border border-ember/40 sm:h-36 sm:w-36" />
        <span className="absolute font-display text-4xl font-semibold tracking-[0.2em] text-ink-100 sm:text-5xl">
          MS
        </span>
      </div>
    </div>
  );
}

function FallbackUniverse() {
  const nodes = [
    "AWS",
    "Docker",
    "Kubernetes",
    "Node.js",
    "PostgreSQL",
    "CI/CD",
    "Terraform",
    "Linux",
  ];
  return (
    <div className="grid h-full place-items-center p-6">
      <div className="flex max-w-lg flex-wrap justify-center gap-3">
        {nodes.map((n) => (
          <span
            key={n}
            className="glass rounded-full px-4 py-2 font-mono text-xs tracking-wide text-ink-300"
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HeroScene({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();

  if (webgl === false || reduced) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <FallbackCore />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {webgl === null ? <FallbackCore /> : <HeroCanvas reducedMotion={false} />}
    </div>
  );
}

export function TechScene({
  className,
  onSelect,
}: {
  className?: string;
  onSelect?: (label: string | null) => void;
}) {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();

  if (webgl === false || reduced) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <FallbackUniverse />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {webgl === null ? (
        <FallbackUniverse />
      ) : (
        <TechCanvas reducedMotion={false} onSelect={onSelect} />
      )}
    </div>
  );
}
