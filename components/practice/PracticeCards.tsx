'use client'
import Link from 'next/link'
import { useLangDue } from '@/lib/srs/useLangDue'
import { usePlacement } from '@/lib/practice/settings'
import { isStrokeLang, strokeChars } from '@/lib/strokes'

export interface PracticeCounts { decks: number; cards: number; listening: number; stories: number }

const ICON = {
  vocab: 'M3 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM21 9v10a2 2 0 0 1-2 2H8',
  listen: 'M3 14v-2a9 9 0 0 1 18 0v2M3 14h3v5H3zM18 14h3v5h-3z',
  stories: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM8 7h8M8 11h6',
  placement: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  writing: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
}

function Card({ href, icon, title, blurb, meta, badge }: { href: string; icon: string; title: string; blurb: string; meta: string; badge?: string }) {
  return (
    <Link href={href} className="card-interactive group flex items-center gap-4 p-5">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-line bg-accent-soft text-accent" aria-hidden>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2 font-bold">{title}{badge && <span className="chip border-warn-line bg-warn-soft text-warn">{badge}</span>}</span>
        <span className="block text-sm text-muted">{blurb}</span>
        <span className="mt-1 block text-xs font-semibold text-accent">{meta}</span>
      </span>
      <span className="text-accent transition group-hover:translate-x-1" aria-hidden>→</span>
    </Link>
  )
}

/** The four practice tools as cards, with today's due count on Vocabulary and a note if a placement test was taken. */
export function PracticeCards({ lang, counts }: { lang: string; counts: PracticeCounts }) {
  const { due, ready } = useLangDue(lang)
  const placed = !!usePlacement(lang)
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card href={`/learn/${lang}/vocab`} icon={ICON.vocab} title="Vocabulary" blurb="Flashcards that come back just before you forget them" meta={`${counts.decks} decks · ${counts.cards} words`} badge={ready && due > 0 ? `${due} due today` : undefined} />
      <Card href={`/learn/${lang}/listening`} icon={ICON.listen} title="Listening" blurb="Hear a sentence, then write it or pick its meaning" meta={`${counts.listening} sentences · slow playback`} />
      <Card href={`/learn/${lang}/stories`} icon={ICON.stories} title="Stories" blurb="Short conversations: tap any word to see what it means" meta={`${counts.stories} dialogues · comprehension questions`} />
      {isStrokeLang(lang) && <Card href={`/learn/${lang}/writing`} icon={ICON.writing} title="Writing" blurb="Watch, trace and write characters stroke by stroke" meta={`${strokeChars(lang).length} characters · stroke order`} />}
      <Card href={`/learn/${lang}/placement`} icon={ICON.placement} title="Placement test" blurb="Not a beginner? Find the right place to start in about 3 minutes" meta={placed ? 'Taken · tap to retake' : '15 adaptive questions'} />
    </div>
  )
}
