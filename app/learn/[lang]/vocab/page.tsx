import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getPractice } from '@/content/practice'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import VocabHome from '@/components/practice/VocabHome'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  return { title: `${language?.name ?? ''} vocabulary | TalkLengua` }
}

export default async function VocabPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  const practice = getPractice(lang)
  if (!language || !practice || !isPlayable(lang)) notFound()
  return (
    <div data-lang={lang} className="min-h-screen">
      <AppNav lang={lang} />
      <VocabHome lang={lang} name={language.name} decks={practice.decks.map(d => ({ id: d.id, title: d.title, emoji: d.emoji, level: d.level, description: d.description, cardIds: d.cards.map(c => c.id) }))} />
      <TabBarSpacer />
    </div>
  )
}
