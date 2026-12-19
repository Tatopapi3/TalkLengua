import Link from 'next/link'

/** Two overlapping speech bubbles: Korean indigo and Portuguese green, joined by a shared tail. */
export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="TalkLengua" className="shrink-0">
      <defs>
        <linearGradient id="bm-ko" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6d5df6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id="bm-pt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#10b981" />
          <stop offset="1" stopColor="#eab308" />
        </linearGradient>
      </defs>
      <path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h12A3.5 3.5 0 0 1 23 5.5v8a3.5 3.5 0 0 1-3.5 3.5H12l-5 4v-4H7.5A3.5 3.5 0 0 1 4 13.5z" fill="url(#bm-ko)" />
      <path d="M28 14.5v8a3.5 3.5 0 0 1-3.5 3.5H24v4l-5-4h-7.5A3.5 3.5 0 0 1 8 22.5v-1.2c.5.1 1 .2 1.5.2H19a4 4 0 0 0 4-4V11h1.5a3.5 3.5 0 0 1 3.5 3.5z" fill="url(#bm-pt)" opacity="0.95" />
    </svg>
  )
}

export function Brand({ href = '/', compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 rounded-lg" aria-label="TalkLengua home">
      <BrandMark />
      {!compact && (
        <span className="text-[1.15rem] font-bold tracking-tight">
          Talk<span className="gradient-text">Lengua</span>
        </span>
      )}
    </Link>
  )
}
