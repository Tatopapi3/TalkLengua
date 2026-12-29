import { frenchGrammarUnits } from './grammar'
import { levelsTaught } from '../levels'
import { frenchSoundLessons } from './sounds'
import { frenchQuests } from './quests'

export { frenchGrammarUnits, frenchSoundLessons, frenchQuests }

// Counts are derived from the content so they can never drift (scripts/validate-content.cjs also checks them).
export const FRENCH_META = {
  code: 'fr' as const,
  name: 'French',
  nativeName: 'Français',
  variety: 'French (France)',
  flag: '🇫🇷',
  cefr: levelsTaught(frenchGrammarUnits),
  hasConversationPartner: true,
  hasScript: false,
  soundModuleCount: frenchSoundLessons.length,
  grammarUnitCount: frenchGrammarUnits.length,
  pronunciationQuestCount: frenchQuests.length,
  tagline: 'French from your first vowel to your first conversation.',
}
