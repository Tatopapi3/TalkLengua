import { portugueseGrammarUnits } from './grammar'
import { portugueseSoundLessons } from './sounds'
import { portuguesePronunciationQuests } from './pronunciation'

export { portugueseGrammarUnits, portugueseSoundLessons, portuguesePronunciationQuests }

// Counts are derived from the content so they can never drift (tests/validate-content also checks them).
export const PORTUGUESE_META = {
  code: 'pt' as const,
  name: 'Portuguese',
  nativeName: 'Português',
  variety: 'Brazilian Portuguese (pt-BR)',
  flag: '🇧🇷',
  cefr: ['A1'] as const,
  hasConversationPartner: true,
  hasScript: false,
  soundModuleCount: portugueseSoundLessons.length,
  grammarUnitCount: portugueseGrammarUnits.length,
  pronunciationQuestCount: portuguesePronunciationQuests.length,
  tagline: 'Brazilian Portuguese from your first sound to your first conversation.',
}
