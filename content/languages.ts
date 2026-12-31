import type { Language } from '@/types'
import { FEATURED_LANGS, MORE_LANGS, isPlayable, langFont, type PlayableLang } from '@/lib/lang'

export const LANGUAGES: Language[] = [
  {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    cefr: ['A1', 'A2'],
    hasConversationPartner: true,
    hasScript: true,
    scriptName: 'Hangul',
  },
  {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇧🇷',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: false,
  },
  {
    code: 'ru',
    name: 'Russian',
    nativeName: 'Русский',
    flag: '🇷🇺',
    cefr: ['A1', 'A2'],
    hasConversationPartner: false,
    hasScript: true,
    scriptName: 'Cyrillic',
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: false,
  },
  {
    code: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: false,
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: true,
    scriptName: 'Hiragana, katakana and kanji',
  },
  {
    code: 'zh',
    name: 'Mandarin Chinese',
    nativeName: '中文',
    flag: '🇨🇳',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: true,
    scriptName: 'Pinyin and hanzi',
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    cefr: ['A1', 'A2'],
    hasConversationPartner: false,
    hasScript: false,
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: false,
  },
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    cefr: ['A1'],
    hasConversationPartner: true,
    hasScript: false,
  },
]

export const PRIMARY_LANGUAGE = LANGUAGES[0] // Korean

/** The main focus: Korean and Portuguese. */
export const PRIMARY_LANGUAGES = LANGUAGES.filter(l => FEATURED_LANGS.includes(l.code as PlayableLang))
/** Second tier, playable now: Spanish, French, German, Italian. */
export const MORE_LANGUAGES = LANGUAGES.filter(l => MORE_LANGS.includes(l.code as PlayableLang))
/** Not playable yet. */
export const LATER_LANGUAGES = LANGUAGES.filter(l => !isPlayable(l.code))

/** Korean uses Noto Sans KR for target-language text; Latin-script languages use the default font. */
export const targetFontClass = (code: string) => langFont(code)
