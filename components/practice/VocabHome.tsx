'use client'
import { LANG_META, type PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { LevelChip, ProgressBar } from '@/components/ui/bits'
import { DailyGoal } from './DailyGoal'
import { useSrs } from '@/lib/srs/store'
import { dueCount, MASTERED_DAYS } from '@/lib/srs/scheduler'
import { newLeftToday } from '@/lib/srs/state'

export interface SlimDeck { id: string; title: string; emoji: string; level: string; description: string; cardIds: string[] }

/** The vocabulary landing page: today's work, the daily goal, and every deck with its progress. */
export default function VocabHome({ lang, name, decks }: { lang: PlayableLang; name: string; decks: SlimDeck[] }) {
  const { srs, today, ready } = useSrs()
  const allIds = decks.flatMap(d => d.cardIds)
  const due = ready ? dueCount(allIds, srs.cards, today) : 0
  const started = ready ? allIds.filter(id => srs.cards[id]).length : 0
  const mastered = ready ? allIds.filter(id => (srs.cards[id]?.interval ?? 0) >= MASTERED_DAYS).length : 0
  const newToday = ready ? Math.min(allIds.filter(id => !srs.cards[id]).length, newLeftToday(srs, today)) : 0

  return (
    <main id="main" className="mx-auto max-w-4xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      <p className="eyebrow">Vocabulary</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{name} words</h1>
      <p className="mt-2 max-w-xl text-muted">
        Flashcards on a spaced-repetition schedule: a word you know comes back after longer and longer gaps, a word you miss comes back soon.
        {` Everything is ${LANG_META[lang].variety}.`}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="card flex flex-col justify-between p-5" aria-labelledby="today-h">
          <div>
            <h2 id="today-h" className="font-bold">Today</h2>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div><dt className="text-xs text-subtle">Due</dt><dd className="text-2xl font-bold tabular-nums text-warn">{due}</dd></div>
              <div><dt className="text-xs text-subtle">New</dt><dd className="text-2xl font-bold tabular-nums text-accent">{newToday}</dd></div>
              <div><dt className="text-xs text-subtle">Mastered</dt><dd className="text-2xl font-bold tabular-nums text-ok">{mastered}</dd></div>
            </dl>
            <p className="mt-3 text-sm text-muted">{started} of {allIds.length} words started. Mastered means you can leave a word for three weeks and still remember it.</p>
          </div>
          <Link href={`/learn/${lang}/vocab/due`} className="btn-primary mt-5">{due + newToday > 0 ? `Review ${due} due${newToday ? ` + ${newToday} new` : ''} →` : 'Practise anyway →'}</Link>
        </section>
        <DailyGoal />
      </div>

      <h2 className="mb-4 mt-10 text-xl font-bold">Decks</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {decks.map(d => {
          const s = ready ? d.cardIds.filter(id => srs.cards[id]).length : 0
          const m = ready ? d.cardIds.filter(id => (srs.cards[id]?.interval ?? 0) >= MASTERED_DAYS).length : 0
          const dd = ready ? dueCount(d.cardIds, srs.cards, today) : 0
          return (
            <li key={d.id}>
              <Link href={`/learn/${lang}/vocab/${d.id}`} className="card-interactive flex h-full flex-col p-5">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-2xl" aria-hidden>{d.emoji}</span>
                  <span className="flex items-center gap-2">{dd > 0 && <span className="chip border-warn-line bg-warn-soft text-warn">{dd} due</span>}<LevelChip level={d.level} /></span>
                </div>
                <h3 className="font-semibold">{d.title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{d.description}</p>
                <ProgressBar value={(s / d.cardIds.length) * 100} label={`${d.title}: ${s} of ${d.cardIds.length} words started`} className="mt-4" />
                <p className="mt-2 text-xs font-semibold text-accent">{s}/{d.cardIds.length} started{m > 0 ? ` · ${m} mastered` : ''}</p>
              </Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
