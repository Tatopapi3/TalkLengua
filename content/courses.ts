// One place that knows which languages have a playable course and where their content lives.
// Pages ask for a course by language code instead of importing Korean (or Portuguese) files directly.
import type { GrammarUnit, LanguageCode, PronunciationQuestN, QuizQuestion, SoundLesson } from '@/types'
import { hangulLessons } from './korean/hangul'
import { koreanGrammarUnits } from './korean/grammar'
import { pronunciationQuests as koreanQuests } from './korean/pronunciation'
import { portugueseGrammarUnits, portugueseSoundLessons, portuguesePronunciationQuests } from './portuguese'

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
    /** Locked "coming soon" rows shown after the real units (Korean keeps its roadmap rows). */
    comingUnits: number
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
      'Start with Hangul — you must complete the alphabet before grammar lessons unlock. Then work through grammar units in order, or jump to any completed lesson to review.',
    soundsBadge: 'START HERE',
    soundsHeading: 'Hangul — Korean Alphabet',
    soundsBlurb: 'Complete all three Hangul modules to unlock grammar lessons.',
    soundIcons: ['🔤', '🔡', '🧱'],
    pronunciationBlurb: 'Speak Korean words out loud — the app listens and scores you',
    comingUnits: 11,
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
  },
  conversationHref: '/conversation?lang=pt',
}

export const COURSES: Partial<Record<LanguageCode, Course>> = { ko: korean, pt: portuguese }

export const COURSE_LIST: Course[] = [korean, portuguese]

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
