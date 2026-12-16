export { basicConsonants, basicVowels, compoundVowels, tenseConsonants, hangulLessons, syllableExamples } from './hangul'
import { koreanGrammarUnits } from './grammar'
import { hangulLessons } from './hangul'
import { pronunciationQuests } from './pronunciation'
export { koreanGrammarUnits } from './grammar'

export const KOREAN_META = {
  code: 'ko' as const,
  name: 'Korean',
  nativeName: '한국어',
  flag: '🇰🇷',
  cefr: ['A1', 'A2'] as const, // what the course teaches today: Hangul plus A1-A2 grammar (B1/B2 are not written yet)
  hasConversationPartner: true,
  hasScript: true,
  scriptName: 'Hangul',
  scriptRequired: false, // Hangul first is recommended, but nothing is locked
  hangulModuleCount: hangulLessons.length,
  pronunciationQuestCount: pronunciationQuests.length,
  grammarUnitCount: koreanGrammarUnits.length, // derived from the content so it can never drift
  tagline: 'Korean from your first letter to your first conversations: Hangul, A1–A2 grammar and speaking practice.',
}
