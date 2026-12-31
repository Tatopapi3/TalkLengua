// One place that knows each language's practice content (vocabulary decks, listening items, dialogues).
// To add a language: create content/<lang>/{vocab,listening,dialogues}.ts like Korean's, then add it here.
import type { LanguageCode, PracticeContent, VocabCard, VocabDeck } from '@/types'
import { koreanDecks } from './korean/vocab'
import { koreanListening } from './korean/listening'
import { koreanDialogues } from './korean/dialogues'
import { portugueseDecks } from './portuguese/vocab'
import { portugueseListening } from './portuguese/listening'
import { portugueseDialogues } from './portuguese/dialogues'
import { spanishDecks } from './spanish/vocab'
import { spanishListening } from './spanish/listening'
import { spanishDialogues } from './spanish/dialogues'
import { frenchDecks } from './french/vocab'
import { frenchListening } from './french/listening'
import { frenchDialogues } from './french/dialogues'
import { germanDecks } from './german/vocab'
import { germanListening } from './german/listening'
import { germanDialogues } from './german/dialogues'
import { italianDecks } from './italian/vocab'
import { italianListening } from './italian/listening'
import { italianDialogues } from './italian/dialogues'
import { japaneseDecks } from './japanese/vocab'
import { japaneseListening } from './japanese/listening'
import { japaneseDialogues } from './japanese/dialogues'
import { chineseDecks } from './chinese/vocab'
import { chineseListening } from './chinese/listening'
import { chineseDialogues } from './chinese/dialogues'

export const PRACTICE: Partial<Record<LanguageCode, PracticeContent>> = {
  ko: { decks: koreanDecks, listening: koreanListening, dialogues: koreanDialogues },
  pt: { decks: portugueseDecks, listening: portugueseListening, dialogues: portugueseDialogues },
  es: { decks: spanishDecks, listening: spanishListening, dialogues: spanishDialogues },
  fr: { decks: frenchDecks, listening: frenchListening, dialogues: frenchDialogues },
  de: { decks: germanDecks, listening: germanListening, dialogues: germanDialogues },
  it: { decks: italianDecks, listening: italianListening, dialogues: italianDialogues },
  ja: { decks: japaneseDecks, listening: japaneseListening, dialogues: japaneseDialogues },
  zh: { decks: chineseDecks, listening: chineseListening, dialogues: chineseDialogues },
}

export const getPractice = (lang: string): PracticeContent | undefined => PRACTICE[lang as LanguageCode]
export const getDeck = (lang: string, deckId: string): VocabDeck | undefined => getPractice(lang)?.decks.find(d => d.id === deckId)
export const allCards = (lang: string): VocabCard[] => getPractice(lang)?.decks.flatMap(d => d.cards) ?? []
export const allCardIds = (lang: string): string[] => allCards(lang).map(c => c.id)
