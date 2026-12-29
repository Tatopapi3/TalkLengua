import { italianGrammarUnits } from './grammar'
import { levelsTaught } from '../levels'
import { italianSoundLessons } from './sounds'
import { italianQuests } from './quests'

export { italianGrammarUnits, italianSoundLessons, italianQuests }

// Counts are derived from the content so they can never drift (scripts/validate-content.cjs also checks them).
export const ITALIAN_META = {
  code: 'it' as const,
  name: 'Italian',
  nativeName: 'Italiano',
  variety: 'Standard Italian',
  flag: '🇮🇹',
  cefr: levelsTaught(italianGrammarUnits),
  hasConversationPartner: true,
  hasScript: false,
  soundModuleCount: italianSoundLessons.length,
  grammarUnitCount: italianGrammarUnits.length,
  pronunciationQuestCount: italianQuests.length,
  tagline: 'Italian from your first vowel to your first conversation.',
}
