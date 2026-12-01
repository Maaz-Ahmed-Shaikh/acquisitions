import { motion } from 'framer-motion';

const nodes = [
  { label: 'Git', x: '12%', y: '22%' },
  { label: 'CI', x: '38%', y: '16%' },
  { label: 'Docker', x: '64%', y: '24%' },
  { label: 'K8s', x: '78%', y: '48%' },
  { label: 'Cloud', x: '68%', y: '72%' },
  { label: 'API', x: '18%', y: '58%' },
] as const;

export function HeroVisual() {
  return (
    <div
      className="animate-float-soft relative overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow)]"
      aria-hidden
    >
      <div className="relative aspect-[4/5] w-full sm:aspect-square lg:aspect-[4/5]">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 20%, var(--glow), transparent 45%), radial-gradient(circle at 80% 75%, rgba(228,165,116,0.12), transparent 40%), linear-gradient(160deg, var(--bg-soft), var(--bg-elevated) 55%, var(--bg))',
          }}
        />

        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 400 500"
          fill="none"
        >
          <path
            d="M60 120 C140 80, 220 90, 280 140 S360 260, 300 320 S160 380, 100 300 S20 180, 60 120"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <path
            d="M80 360 L160 280 L240 320 L320 220"
            stroke="var(--warm)"
            strokeWidth="1"
            opacity="0.55"
          />
          {[
            [160, 280],
            [240, 320],
            [280, 140],
            [300, 320],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="4"
              fill="var(--accent)"
            />
          ))}
        </svg>

        <div className="absolute inset-0 grid-fade opacity-50" />

        {nodes.map((node, index) => (
          <motion.span
            key={node.label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + index * 0.06, duration: 0.4 }}
            className="absolute rounded-full border border-[var(--border-strong)] bg-[var(--glass)] px-3 py-1.5 text-xs font-semibold tracking-wide text-[var(--text)] backdrop-blur-md"
            style={{ left: node.x, top: node.y }}
          >
            {node.label}
          </motion.span>
        ))}

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-6 pb-10 pt-24 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/80 to-transparent">
          <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] border border-[var(--border-strong)] bg-[var(--accent-soft)] shadow-[var(--shadow)]">
            <span className="font-display text-4xl font-extrabold tracking-tight text-[var(--accent)]">
              MS
            </span>
          </div>
          <p className="font-display text-lg font-semibold text-[var(--text)]">
            Maaz Ahmed Shaikh
          </p>
          <p className="text-sm text-[var(--text-muted)]">
            Cloud · DevOps · Backend
          </p>
        </div>
      </div>
    </div>
  );
}
