'use client'
import type { PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { allCardIds, getPractice } from '@/content/practice'
import { useSrs } from '@/lib/srs/store'
import { currentStreak, statsFor } from '@/lib/srs/state'
import { useProgress } from '@/lib/progress/useProgress'
import { ProgressBar } from '@/components/ui/bits'

const DAY = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

/** Vocabulary, listening and story numbers for the progress page. */
export function PracticeStats({ lang }: { lang: PlayableLang }) {
  const { srs, today, ready } = useSrs()
  const progress = useProgress()
  const ids = allCardIds(lang)
  const st = statsFor(srs, ids, today)
  const listening = progress?.listening?.[lang]
  const stories = getPractice(lang)?.dialogues ?? []
  const storiesDone = stories.filter(s => progress?.stories?.[`${lang}:${s.id}`]).length
  const maxDay = Math.max(1, ...st.last7.map(d => d.reviewed))
  const streak = ready ? currentStreak(srs, today) : 0

  return (
    <section className="card mb-6 p-6" aria-labelledby="practice-h">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="practice-h" className="font-semibold">Vocabulary &amp; practice</h2>
        <Link href={`/learn/${lang}/practice`} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">Practise →</Link>
      </div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Words learned', value: ready ? `${st.introduced}/${ids.length}` : '–' },
          { label: 'Mastered', value: ready ? st.mastered : '–' },
          { label: 'Due now', value: ready ? st.dueNow : '–' },
          { label: 'Review streak', value: ready ? `${streak} ${streak === 1 ? 'day' : 'days'}` : '–' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-line bg-surface-2 p-3">
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="mt-0.5 text-xl font-bold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted">Words started</span><span className="font-semibold tabular-nums">{st.introduced}/{ids.length}</span></div>
        <ProgressBar value={ids.length ? (st.introduced / ids.length) * 100 : 0} label="Words started" />
      </div>
      <div className="mt-5 flex h-14 items-end gap-2" role="img" aria-label={`Cards reviewed in the last 7 days: ${st.last7.map(d => d.reviewed).join(', ')}`}>
        {st.last7.map((d, i) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
            <div className="flex h-10 w-full items-end"><div className={`w-full rounded-md ${d.reviewed ? 'bg-accent-solid' : 'bg-surface-2'}`} style={{ height: `${d.reviewed ? 12 + (d.reviewed / maxDay) * 88 : 10}%`, opacity: i === 6 || !d.reviewed ? 1 : 0.7 }} /></div>
            <span className={`text-[10px] font-semibold ${i === 6 ? 'text-accent' : 'text-subtle'}`}>{DAY[(new Date(d.day * 86_400_000).getUTCDay())]}</span>
          </div>
        ))}
      </div>
      <ul className="mt-5 space-y-1.5 text-sm text-muted">
        <li>🎧 Listening: {listening ? `${listening.correct} of ${listening.attempts} sentences right (${Math.round((listening.correct / Math.max(1, listening.attempts)) * 100)}%)` : 'not started yet'}</li>
        <li>📖 Stories: {storiesDone} of {stories.length} finished</li>
      </ul>
    </section>
  )
}
