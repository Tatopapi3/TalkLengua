'use client'
import Link from 'next/link'
import { useRef, useState } from 'react'
import StrokeOrder from './StrokeOrder'
import { useWritten } from '@/lib/strokes/progress'
import { langAttr } from '@/lib/lang'
import type { StrokeLang } from '@/lib/strokes'

export interface WritingGroup { id: string; title: string; blurb: string; chars: { ch: string; reading: string; meaning?: string }[] }

export default function WritingHub({ lang, name, groups }: { lang: StrokeLang; name: string; groups: WritingGroup[] }) {
  const [sel, setSel] = useState<{ ch: string; reading: string; meaning?: string } | null>(null)
  const written = useWritten(lang)
  const panel = useRef<HTMLDivElement>(null)
  const font = lang === 'ja' ? 'font-ja' : 'font-zh'
  const total = groups.reduce((n, g) => n + g.chars.length, 0)
  const doneCount = groups.reduce((n, g) => n + g.chars.filter(c => written.has(c.ch)).length, 0)

  function pick(c: { ch: string; reading: string; meaning?: string }) {
    setSel(c)
    requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }

  return (
    <main id="main" className="mx-auto max-w-4xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <Link href={`/learn/${lang}`} className="text-sm font-semibold text-accent hover:underline">← {name}</Link>
      <p className="eyebrow mt-4">Writing</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Stroke order &amp; handwriting</h1>
      <p className="mt-2 max-w-2xl text-muted">Pick a character to watch it drawn stroke by stroke, trace it, then write it from memory. Each stroke is checked for shape, direction and order. A tick means you wrote it without hints.</p>
      <p className="mt-3 text-sm font-semibold text-accent" aria-live="polite">{doneCount} of {total} written</p>

      <div ref={panel} className="mt-6 scroll-mt-24">
        {sel ? (
          <StrokeOrder key={sel.ch} lang={lang} char={sel.ch} reading={sel.reading} meaning={sel.meaning} onClose={() => setSel(null)} />
        ) : (
          <p className="rounded-2xl border-2 border-dashed border-line-strong p-6 text-center text-sm text-subtle">Choose a character below to start.</p>
        )}
      </div>

      {groups.map(g => (
        <section key={g.id} className="mt-10" aria-labelledby={`g-${g.id}`}>
          <h2 id={`g-${g.id}`} className="text-xl font-bold">{g.title}</h2>
          <p className="mb-4 text-sm text-muted">{g.blurb}</p>
          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8" aria-label={`${g.title} characters`}>
            {g.chars.map(c => (
              <li key={c.ch}>
                <button type="button" onClick={() => pick(c)} aria-pressed={sel?.ch === c.ch} aria-label={`${c.ch}${c.reading ? `, ${c.reading}` : ''}${written.has(c.ch) ? ', written' : ''}`}
                  className={`card-interactive relative flex min-h-16 w-full flex-col items-center justify-center gap-0.5 p-2 ${sel?.ch === c.ch ? 'border-accent bg-accent-soft' : ''}`}>
                  <span lang={langAttr(lang)} className={`${font} text-2xl font-bold leading-none`}>{c.ch}</span>
                  {c.reading && <span className="text-[11px] font-medium text-muted">{c.reading}</span>}
                  {written.has(c.ch) && <span className="absolute right-1 top-1 text-xs text-ok" aria-hidden>✓</span>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
