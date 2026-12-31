import { chineseGrammarUnits } from './grammar'
import { levelsTaught } from '../levels'
import { chineseSoundLessons } from './sounds'
import { chineseQuests } from './quests'

export { chineseGrammarUnits, chineseSoundLessons, chineseQuests }

// Counts are derived from the content so they can never drift (scripts/validate-content.cjs also checks them).
export const CHINESE_META = {
  code: 'zh' as const,
  name: 'Mandarin Chinese',
  nativeName: '中文',
  variety: 'Mandarin (Putonghua), Simplified characters',
  flag: '🇨🇳',
  cefr: levelsTaught(chineseGrammarUnits),
  hasConversationPartner: true,
  hasScript: true,
  soundModuleCount: chineseSoundLessons.length,
  grammarUnitCount: chineseGrammarUnits.length,
  pronunciationQuestCount: chineseQuests.length,
  tagline: 'Pinyin, the four tones and your first 63 hanzi, with stroke order, then everyday Mandarin.',
}
