'use client'
import type { PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { LevelChip } from '@/components/ui/bits'
import { useProgress } from '@/lib/progress/useProgress'

export interface SlimStory { id: string; title: string; emoji: string; level: string; setting: string; lines: number; questions: number }

export default function StoriesHome({ lang, name, stories }: { lang: PlayableLang; name: string; stories: SlimStory[] }) {
  const done = useProgress()?.stories ?? {}
  const finished = stories.filter(s => done[`${lang}:${s.id}`]).length
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <p className="eyebrow">Stories</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{name} conversations</h1>
      <p className="mt-2 max-w-xl text-muted">Short, real-life dialogues. Listen, tap words you do not know, then answer three questions. {finished} of {stories.length} finished.</p>
      <ul className="mt-8 space-y-3">
        {stories.map((s, i) => {
          const d = done[`${lang}:${s.id}`]
          return (
            <li key={s.id}>
              <Link href={`/learn/${lang}/stories/${s.id}`} className="card-interactive group flex items-center gap-4 p-4 sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-2xl" aria-hidden>{s.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 font-semibold"><span className="text-subtle tabular-nums">{String(i + 1).padStart(2, '0')}</span> {s.title} <LevelChip level={s.level} /></span>
                  <span className="block text-sm text-muted">{s.setting}</span>
                  <span className="block text-xs text-subtle">{s.lines} lines · {s.questions} questions</span>
                </span>
                {d ? <span className="chip border-ok-line bg-ok-soft text-ok">✓ {d.score}/{d.total}</span> : <span className="text-accent opacity-0 transition group-hover:opacity-100" aria-hidden>→</span>}
              </Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
