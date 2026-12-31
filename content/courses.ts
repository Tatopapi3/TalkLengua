// One place that knows which languages have a playable course and where their content lives.
// Pages ask for a course by language code instead of importing Korean (or Portuguese) files directly.
import type { GrammarUnit, LanguageCode, PronunciationQuestN, QuizQuestion, SoundLesson } from '@/types'
import { hangulLessons } from './korean/hangul'
import { koreanGrammarUnits } from './korean/grammar'
import { pronunciationQuests as koreanQuests } from './korean/pronunciation'
import { portugueseGrammarUnits, portugueseSoundLessons, portuguesePronunciationQuests } from './portuguese'
import { spanishGrammarUnits, spanishSoundLessons, spanishQuests } from './spanish'
import { frenchGrammarUnits, frenchSoundLessons, frenchQuests } from './french'
import { germanGrammarUnits, germanSoundLessons, germanQuests } from './german'
import { italianGrammarUnits, italianSoundLessons, italianQuests } from './italian'
import { japaneseGrammarUnits, japaneseSoundLessons, japaneseQuests } from './japanese'
import { chineseGrammarUnits, chineseSoundLessons, chineseQuests } from './chinese'

export interface Course {
  code: LanguageCode
  /** Hangul modules for Korean, 'Sounds & spelling' modules for Portuguese. */
  soundLessons: SoundLesson[]
  /** URL segment of the sound lessons: /learn/ko/hangul/<id>, /learn/pt/sounds/<id>. */
  soundsPath: 'hangul' | 'sounds'
  grammarUnits: GrammarUnit[]
  pronunciationQuests: PronunciationQuestN[]
  /** Text on the course page. */
  ui: {
    intro: string
    soundsBadge: string
    soundsHeading: string
    soundsBlurb: string
    soundIcons: string[]
    pronunciationBlurb: string
    /** Locked "coming soon" rows shown after the real units. */
    comingUnits: number
    /** The dashed "Coming next" note under the units (shown when there are no locked rows). */
    comingNext: string
  }
  conversationHref: string
}

const korean: Course = {
  code: 'ko',
  soundLessons: hangulLessons as SoundLesson[],
  soundsPath: 'hangul',
  grammarUnits: koreanGrammarUnits,
  pronunciationQuests: koreanQuests.map(q => ({
    ...q,
    words: q.words.map(w => ({ target: w.korean, respelling: w.romanization, english: w.english, tip: w.tip })),
  })),
  ui: {
    intro:
      'Start with Hangul, the Korean alphabet: it takes about an hour and makes everything else readable. Then work through the grammar units in order (nothing is locked, so you can jump around to review), practise out loud, and chat with the AI partner.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Hangul — Korean Alphabet',
    soundsBlurb: 'Three short modules: vowels, consonants and syllable blocks. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '🔡', '🧱'],
    pronunciationBlurb: 'Speak Korean words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'More A2 units (connecting sentences with 그리고 / 그래서, giving reasons with -아서/어서, comparing) and the first B1 grammar.',
  },
  conversationHref: '/conversation',
}

const portuguese: Course = {
  code: 'pt',
  soundLessons: portugueseSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: portugueseGrammarUnits,
  pronunciationQuests: portuguesePronunciationQuests,
  ui: {
    intro:
      'Start with the sounds: Portuguese spelling is regular once you know the nasal vowels and a handful of tricky consonants. Then work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is Brazilian Portuguese.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Sounds & Spelling',
    soundsBlurb: 'Four short modules that make everything else easier. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '👃', '🔡', '🧱'],
    pronunciationBlurb: 'Speak Portuguese words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'The past tense (pretérito perfeito), more verbs and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=pt',
}

const spanish: Course = {
  code: 'es',
  soundLessons: spanishSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: spanishGrammarUnits,
  pronunciationQuests: spanishQuests,
  ui: {
    intro:
      'Start with the sounds: Spanish has just five pure vowels and spelling you can trust once you know a few rules. Then work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is Latin American Spanish.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Sounds & Spelling',
    soundsBlurb: 'Four short modules: vowels, tricky consonants, the rolled r and stress. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '🔡', '🌀', '📍'],
    pronunciationBlurb: 'Speak Spanish words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'The past tense (pretérito), more verbs and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=es',
}

const french: Course = {
  code: 'fr',
  soundLessons: frenchSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: frenchGrammarUnits,
  pronunciationQuests: frenchQuests,
  ui: {
    intro:
      'Start with the sounds: French spelling hides a lot of silent letters, but the rules are regular once you know the vowels, the nasal sounds and liaison. Then work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is French as spoken in France.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Sounds & Spelling',
    soundsBlurb: 'Four short modules: vowels, nasal vowels, consonants and the r, and silent letters with liaison. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '👃', '🔡', '🔗'],
    pronunciationBlurb: 'Speak French words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'The passé composé, more verbs and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=fr',
}

const german: Course = {
  code: 'de',
  soundLessons: germanSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: germanGrammarUnits,
  pronunciationQuests: germanQuests,
  ui: {
    intro:
      'Start with the sounds: German is spelled much as it is pronounced once you know the umlauts, the two ch sounds and a handful of letters that change (w, v, z, j, s). Then work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is Standard German.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Sounds & Spelling',
    soundsBlurb: 'Four short modules: vowels and umlauts, ch and sch, letters that change sound, and length with word endings. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '🔡', '🔀', '🥁'],
    pronunciationBlurb: 'Speak German words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'The dative case, the perfect tense and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=de',
}

const italian: Course = {
  code: 'it',
  soundLessons: italianSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: italianGrammarUnits,
  pronunciationQuests: italianQuests,
  ui: {
    intro:
      'Start with the sounds: Italian is spelled almost exactly as it sounds once you know soft and hard c and g, a few letter pairs (gn, gl, sc) and double consonants. Then work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is Standard Italian.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Sounds & Spelling',
    soundsBlurb: 'Four short modules: vowels and stress, soft and hard c and g, letters like gn and gl, and double consonants. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '🔡', '🔀', '✌️'],
    pronunciationBlurb: 'Speak Italian words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'The passato prossimo, more verbs and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=it',
}

const japanese: Course = {
  code: 'ja',
  soundLessons: japaneseSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: japaneseGrammarUnits,
  pronunciationQuests: japaneseQuests,
  ui: {
    intro:
      'Start with the writing system: hiragana first, then katakana, then your first kanji. Each character comes with an example word, audio and a stroke-order animation you can trace. Then work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is standard Japanese in the polite です / ます style.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Kana & Kanji',
    soundsBlurb: 'Ten short modules: hiragana, katakana, combined sounds and your first 53 kanji. Recommended first, but nothing is locked.',
    soundIcons: ['あ', 'は', 'が', 'ア', 'ハ', 'ガ', '🔗', '一', '日', '学'],
    pronunciationBlurb: 'Speak Japanese words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'Plain-form verbs, the て-form, the past tense of adjectives and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=ja',
}

const chinese: Course = {
  code: 'zh',
  soundLessons: chineseSoundLessons,
  soundsPath: 'sounds',
  grammarUnits: chineseGrammarUnits,
  pronunciationQuests: chineseQuests,
  ui: {
    intro:
      'Start with the sounds: pinyin spells Mandarin with the Roman alphabet, and the four tones change the meaning of a word. Then meet your first hanzi (Chinese characters) with a stroke-order animation you can trace. Work through the grammar units in order, practise out loud, and chat with the AI partner. Everything here is Mandarin (Putonghua) in Simplified characters.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Pinyin, Tones & Hanzi',
    soundsBlurb: 'Six short modules: initials, finals, the four tones, tone changes and your first 63 hanzi. Recommended first, but nothing is locked.',
    soundIcons: ['🔤', '🔡', '🎵', '🔀', '字', '人'],
    pronunciationBlurb: 'Speak Mandarin words out loud — the app listens and scores you',
    comingUnits: 0,
    comingNext: 'The completed-action 了, comparisons with 比, directions and A2 units on food, travel and daily life.',
  },
  conversationHref: '/conversation?lang=zh',
}

export const COURSES: Partial<Record<LanguageCode, Course>> = { ko: korean, pt: portuguese, es: spanish, fr: french, de: german, it: italian, ja: japanese, zh: chinese }

export const COURSE_LIST: Course[] = [korean, portuguese, spanish, french, german, italian, japanese, chinese]

export function getCourse(code: string): Course | undefined {
  return COURSES[code as LanguageCode]
}

export function courseQuestions(course: Course): QuizQuestion[] {
  return [
    ...course.soundLessons.flatMap(l => l.quiz),
    ...course.grammarUnits.flatMap(u => u.lessons.flatMap(l => l.quiz)),
  ]
}

/** Every quiz question in the app with the language it belongs to (used by Review). */
export function allQuestionsByLanguage(): { question: QuizQuestion; languageCode: LanguageCode }[] {
  return COURSE_LIST.flatMap(c => courseQuestions(c).map(question => ({ question, languageCode: c.code })))
}

export const lessonIdsOf = (course: Course): string[] => [
  ...course.soundLessons.map(l => l.id),
  ...course.grammarUnits.flatMap(u => u.lessons.map(l => l.id)),
]
