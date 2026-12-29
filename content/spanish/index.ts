import { spanishGrammarUnits } from './grammar'
import { levelsTaught } from '../levels'
import { spanishSoundLessons } from './sounds'
import { spanishQuests } from './quests'

export { spanishGrammarUnits, spanishSoundLessons, spanishQuests }

// Counts are derived from the content so they can never drift (scripts/validate-content.cjs also checks them).
export const SPANISH_META = {
  code: 'es' as const,
  name: 'Spanish',
  nativeName: 'Español',
  variety: 'Latin American Spanish',
  flag: '🇪🇸',
  cefr: levelsTaught(spanishGrammarUnits),
  hasConversationPartner: true,
  hasScript: false,
  soundModuleCount: spanishSoundLessons.length,
  grammarUnitCount: spanishGrammarUnits.length,
  pronunciationQuestCount: spanishQuests.length,
  tagline: 'Latin American Spanish from your first vowel to your first conversation.',
}
