// One place that knows each language's practice content (vocabulary decks, listening items, dialogues).
// To add a language: create content/<lang>/{vocab,listening,dialogues}.ts like Korean's, then add it here.
import type { LanguageCode, PracticeContent, VocabCard, VocabDeck } from '@/types'
import { koreanDecks } from './korean/vocab'
import { koreanListening } from './korean/listening'
import { koreanDialogues } from './korean/dialogues'
import { portugueseDecks } from './portuguese/vocab'
import { portugueseListening } from './portuguese/listening'
import { portugueseDialogues } from './portuguese/dialogues'

export const PRACTICE: Partial<Record<LanguageCode, PracticeContent>> = {
  ko: { decks: koreanDecks, listening: koreanListening, dialogues: koreanDialogues },
  pt: { decks: portugueseDecks, listening: portugueseListening, dialogues: portugueseDialogues },
}

export const getPractice = (lang: string): PracticeContent | undefined => PRACTICE[lang as LanguageCode]
export const getDeck = (lang: string, deckId: string): VocabDeck | undefined => getPractice(lang)?.decks.find(d => d.id === deckId)
export const allCards = (lang: string): VocabCard[] => getPractice(lang)?.decks.flatMap(d => d.cards) ?? []
export const allCardIds = (lang: string): string[] => allCards(lang).map(c => c.id)
