import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { allCards, getDeck, getPractice } from '@/content/practice'
import ReviewSession from '@/components/practice/ReviewSession'

export async function generateMetadata({ params }: { params: Promise<{ lang: string; deckId: string }> }): Promise<Metadata> {
  const { lang, deckId } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  const deck = getDeck(lang, deckId)
  return { title: `${deckId === 'due' ? 'Review' : (deck?.title ?? 'Vocabulary')} · ${language?.name ?? ''} | TalkLengua` }
}

export default async function DeckPage({ params }: { params: Promise<{ lang: string; deckId: string }> }) {
  const { lang, deckId } = await params
  if (!getPractice(lang) || !isPlayable(lang)) notFound()
  const deck = deckId === 'due' ? undefined : getDeck(lang, deckId)
  if (deckId !== 'due' && !deck) notFound()
  const cards = deck ? deck.cards : allCards(lang)
  return <ReviewSession lang={lang} deckId={deckId} title={deck ? deck.title : 'Review everything due'} cards={cards} backHref={`/learn/${lang}/vocab`} />
}
