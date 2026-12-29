import type { ReactNode } from 'react'
import type { PlayableLang } from '@/lib/lang'

/** Round progress ring (0-100). Draws itself in once; respects reduced motion through the global rule. */
export function ProgressRing({ value, size = 56, stroke = 6, label, children, tone = 'accent' }: {
  value: number; size?: number; stroke?: number; label?: string; children?: ReactNode; tone?: 'accent' | 'ok' | 'bad' | 'warn'
}) {
  const r = (size - stroke) / 2
  const len = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(100, value))
  const color = tone === 'accent' ? 'var(--accent)' : `var(--${tone})`
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={label ?? `${Math.round(pct)} percent`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line-strong)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={len} strokeDashoffset={len * (1 - pct / 100)}
          className="anim-ring" style={{ ['--ring-len' as string]: len }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-sm font-bold tabular-nums">{children ?? `${Math.round(pct)}%`}</div>
    </div>
  )
}

export function ProgressBar({ value, label, className = '', tone }: { value: number; label?: string; className?: string; tone?: 'amber' }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-line-strong ${className}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? 'Progress'}>
      <div
        className="h-full rounded-full transition-[width] duration-500"
        style={{ width: `${pct}%`, backgroundImage: tone === 'amber' ? 'linear-gradient(90deg, var(--warn), var(--warn))' : 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
      />
    </div>
  )
}

/** A1 / A2 chip. A1 is the calm one, A2 a step warmer, so level is readable at a glance. */
export function LevelChip({ level }: { level: string }) {
  const tone = level === 'A1' ? 'border-ok-line bg-ok-soft text-ok' : level === 'A2' ? 'border-warn-line bg-warn-soft text-warn' : 'border-line-strong bg-surface-2 text-muted'
  return <span className={`chip ${tone}`}>{level}</span>
}

/** Flag in a soft tile tinted with the language accent, used the same way on cards, headers and progress. */
export function FlagTile({ code, flag, size = 'md' }: { code: PlayableLang; flag: string; size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'h-16 w-16 text-4xl rounded-2xl' : size === 'sm' ? 'h-9 w-9 text-xl rounded-xl' : 'h-12 w-12 text-3xl rounded-2xl'
  return (
    <span data-lang={code} className={`inline-flex shrink-0 items-center justify-center border border-accent-line bg-accent-soft ${dim}`} aria-hidden>
      {flag}
    </span>
  )
}

/** Friendly notice for when the AI (conversation, grading, explanations) can't be reached. */
export function AiNotice({ children, onRetry }: { children?: ReactNode; onRetry?: () => void }) {
  return (
    <div role="status" className="flex items-start gap-3 rounded-xl border border-warn-line bg-warn-soft p-3.5 text-sm">
      <span className="mt-0.5 text-lg" aria-hidden>🔌</span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-fg">The AI tutor isn&apos;t reachable right now</p>
        <p className="mt-0.5 text-muted">{children ?? 'It may not be set up on this deployment, or the service is busy. Your lessons and quizzes still work.'}</p>
        {onRetry && <button onClick={onRetry} className="mt-2 text-sm font-semibold text-accent underline-offset-2 hover:underline">Try again</button>}
      </div>
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6" aria-busy="true" aria-label="Loading">
      <div className="skeleton h-9 w-56" />
      <div className="skeleton mt-3 h-4 w-80 max-w-full" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[0, 1, 2, 3].map(i => <div key={i} className="skeleton h-24" />)}
      </div>
      <div className="skeleton mt-6 h-40" />
    </div>
  )
}
