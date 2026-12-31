import { germanGrammarUnits } from './grammar'
import { levelsTaught } from '../levels'
import { germanSoundLessons } from './sounds'
import { germanQuests } from './quests'

export { germanGrammarUnits, germanSoundLessons, germanQuests }

// Counts are derived from the content so they can never drift (scripts/validate-content.cjs also checks them).
export const GERMAN_META = {
  code: 'de' as const,
  name: 'German',
  nativeName: 'Deutsch',
  variety: 'Standard German',
  flag: '🇩🇪',
  cefr: levelsTaught(germanGrammarUnits),
  hasConversationPartner: true,
  hasScript: false,
  soundModuleCount: germanSoundLessons.length,
  grammarUnitCount: germanGrammarUnits.length,
  pronunciationQuestCount: germanQuests.length,
  tagline: 'German from your first vowel to your first conversation.',
}
