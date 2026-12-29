import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getPractice } from '@/content/practice'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import { PracticeCards } from '@/components/practice/PracticeCards'
import { DailyGoal } from '@/components/practice/DailyGoal'
import { StrictToggle } from '@/components/practice/StrictToggle'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: `${LANGUAGES.find(l => l.code === lang)?.name ?? ''} practice | TalkLengua` }
}

export default async function PracticeHub({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  const practice = getPractice(lang)
  if (!language || !practice || !isPlayable(lang)) notFound()
  const counts = { decks: practice.decks.length, cards: practice.decks.reduce((n, d) => n + d.cards.length, 0), listening: practice.listening.length, stories: practice.dialogues.length }
  return (
    <div data-lang={lang} className="min-h-screen">
      <AppNav lang={lang} />
      <main id="main" className="mx-auto max-w-4xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
        <p className="eyebrow">Practice</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Practise your {language.name}</h1>
        <p className="mt-2 max-w-xl text-muted">A little every day beats a lot once a week. Vocabulary, listening and stories fit around the lessons and quests.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <DailyGoal />
          <div className="flex flex-col gap-4">
            <StrictToggle context="both" />
          </div>
        </div>
        <h2 className="mb-4 mt-10 text-xl font-bold">Choose an activity</h2>
        <PracticeCards lang={lang} counts={counts} />
      </main>
      <TabBarSpacer />
    </div>
  )
}
