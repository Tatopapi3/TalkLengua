// One registry for everything that differs per playable language: names, flags, BCP-47 tags (lang attributes, text to
// speech, speech recognition), fonts and the wording used for pronunciation help. To add a language, add an entry here,
// a course in content/courses.ts, practice content in content/practice.ts, an accent in app/globals.css, and prompts
// in app/api/converse + app/api/grade (see README "Adding a language").

export const PLAYABLE_LANGS = ['ko', 'pt', 'es', 'fr', 'de', 'it', 'ja', 'zh'] as const
export type PlayableLang = (typeof PLAYABLE_LANGS)[number]

/** Korean and Portuguese are the main focus; the others are the second tier ("More languages"). */
export const FEATURED_LANGS: PlayableLang[] = ['ko', 'pt']
export const MORE_LANGS: PlayableLang[] = ['es', 'fr', 'de', 'it', 'ja', 'zh']

export interface LangMeta {
  code: PlayableLang
  name: string
  native: string
  flag: string
  /** BCP-47 tag for lang="" attributes, speech synthesis and recognition. */
  tag: string
  /** Variety taught, shown in blurbs. */
  variety: string
  /** Tailwind font class for target-language text ('' = default font). */
  font: string
  /** Hangul-style script course (Korean) rather than a 'Sounds & spelling' course. */
  script: boolean
  /** What the helper line under a word is called. */
  respellingName: string
  /** Latin-script languages where accents may be typed without (an opt-in for dictation / typing practice). */
  accentForgiving: boolean
  /** Placeholder for typed answers. */
  typePlaceholder: string
  /** A letter that stands for the language's sounds module on the progress page. */
  glyph: string
  /** Written without spaces between words (Japanese, Mandarin): practice content carries explicit word tokens. */
  cjk: boolean
  /** Label above a script / sounds module ('Hangul module', 'Kana module', 'Sounds & spelling'). */
  moduleLabel: string
  /** Name of the module group on the progress page ('Hangul', 'Sounds', 'Kana & pinyin'). */
  moduleGroup: string
}

export const LANG_META: Record<PlayableLang, LangMeta> = {
  ko: { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷', tag: 'ko-KR', variety: 'Standard (Seoul) Korean', font: 'font-korean', script: true, respellingName: 'romanization', accentForgiving: false, typePlaceholder: '한글 or romanization', glyph: 'ㄱ', cjk: false, moduleLabel: 'Hangul module', moduleGroup: 'Hangul' },
  pt: { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇧🇷', tag: 'pt-BR', variety: 'Brazilian Portuguese', font: '', script: false, respellingName: 'pronunciation', accentForgiving: true, typePlaceholder: 'Type in Portuguese', glyph: 'ã', cjk: false, moduleLabel: 'Sounds & spelling', moduleGroup: 'Sounds' },
  es: { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸', tag: 'es-MX', variety: 'Latin American Spanish', font: '', script: false, respellingName: 'pronunciation', accentForgiving: true, typePlaceholder: 'Type in Spanish', glyph: 'ñ', cjk: false, moduleLabel: 'Sounds & spelling', moduleGroup: 'Sounds' },
  fr: { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷', tag: 'fr-FR', variety: 'French (France)', font: '', script: false, respellingName: 'pronunciation', accentForgiving: true, typePlaceholder: 'Type in French', glyph: 'é', cjk: false, moduleLabel: 'Sounds & spelling', moduleGroup: 'Sounds' },
  de: { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪', tag: 'de-DE', variety: 'Standard German', font: '', script: false, respellingName: 'pronunciation', accentForgiving: true, typePlaceholder: 'Type in German', glyph: 'ü', cjk: false, moduleLabel: 'Sounds & spelling', moduleGroup: 'Sounds' },
  ja: { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵', tag: 'ja-JP', variety: 'Standard Japanese (polite です/ます style)', font: 'font-ja', script: true, respellingName: 'romaji', accentForgiving: false, typePlaceholder: 'Kana, kanji or romaji', glyph: 'あ', cjk: true, moduleLabel: 'Kana & kanji module', moduleGroup: 'Kana & kanji' },
  zh: { code: 'zh', name: 'Mandarin Chinese', native: '中文', flag: '🇨🇳', tag: 'zh-CN', variety: 'Mandarin (Putonghua), Simplified characters', font: 'font-zh', script: true, respellingName: 'pinyin', accentForgiving: false, typePlaceholder: 'Hanzi or pinyin', glyph: '字', cjk: true, moduleLabel: 'Pinyin & hanzi module', moduleGroup: 'Pinyin & hanzi' },
  it: { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹', tag: 'it-IT', variety: 'Standard Italian', font: '', script: false, respellingName: 'pronunciation', accentForgiving: true, typePlaceholder: 'Type in Italian', glyph: 'à', cjk: false, moduleLabel: 'Sounds & spelling', moduleGroup: 'Sounds' },
}

export const isPlayable = (code: string): code is PlayableLang => (PLAYABLE_LANGS as readonly string[]).includes(code)

/** BCP-47 tag for any code (falls back to the code itself for languages that are not playable yet). */
export const langTag = (code: string): string => (isPlayable(code) ? LANG_META[code].tag : code)

/** The lang="" attribute value: the specific regional tag so screen readers pick the right voice. */
export const langAttr = langTag

export const langFont = (code: string): string => (isPlayable(code) ? LANG_META[code].font : '')

/** What a typed answer that matched the respelling instead of the native script is called ("Romaji or kana accepted"). */
export const viaLabel = (code: string): string =>
  code === 'ko' ? 'Romanization' : code === 'ja' ? 'Romaji or kana' : code === 'zh' ? 'Pinyin' : 'Respelling'
