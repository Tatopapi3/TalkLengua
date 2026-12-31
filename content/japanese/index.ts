import { japaneseGrammarUnits } from './grammar'
import { levelsTaught } from '../levels'
import { japaneseSoundLessons } from './sounds'
import { japaneseQuests } from './quests'

export { japaneseGrammarUnits, japaneseSoundLessons, japaneseQuests }

// Counts are derived from the content so they can never drift (scripts/validate-content.cjs also checks them).
export const JAPANESE_META = {
  code: 'ja' as const,
  name: 'Japanese',
  nativeName: '日本語',
  variety: 'Standard Japanese (polite です/ます style)',
  flag: '🇯🇵',
  cefr: levelsTaught(japaneseGrammarUnits),
  hasConversationPartner: true,
  hasScript: true,
  soundModuleCount: japaneseSoundLessons.length,
  grammarUnitCount: japaneseGrammarUnits.length,
  pronunciationQuestCount: japaneseQuests.length,
  tagline: 'Hiragana, katakana and your first kanji, with stroke order, then everyday polite Japanese.',
}
