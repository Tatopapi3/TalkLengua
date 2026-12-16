import type { Language } from '@/types'

export const LANGUAGES: Language[] = [
  {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    cefr: ['A1', 'A2', 'B1', 'B2'],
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
    cefr: ['A1', 'A2'],
    hasConversationPartner: false,
    hasScript: false,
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
    cefr: ['A1', 'A2'],
    hasConversationPartner: false,
    hasScript: false,
  },
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    cefr: ['A1', 'A2'],
    hasConversationPartner: false,
    hasScript: false,
  },
]

export const PRIMARY_LANGUAGE = LANGUAGES[0] // Korean

/** Languages with a playable course (Korean and Portuguese); the rest are shown as "coming later". */
export const PRIMARY_LANGUAGES = LANGUAGES.filter(l => l.code === 'ko' || l.code === 'pt')
export const LATER_LANGUAGES = LANGUAGES.filter(l => l.code !== 'ko' && l.code !== 'pt')

/** Korean uses Noto Sans KR for target-language text; Latin-script languages use the default font. */
export const targetFontClass = (code: string) => (code === 'ko' ? 'font-korean' : '')
