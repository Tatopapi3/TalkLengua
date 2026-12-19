export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2'

export type LanguageCode = 'ko' | 'pt' | 'ru' | 'es' | 'en' | 'fr' | 'de'

export type Formality = 'casual' | 'polite' | 'formal'

export type QuizType = 'multiple_choice' | 'fill_blank' | 'sentence_reorder' | 'script_id'

export interface Language {
  code: LanguageCode
  name: string
  nativeName: string
  flag: string
  cefr: CEFRLevel[]
  hasConversationPartner: boolean
  hasScript: boolean
  scriptName?: string
}

export interface HangulCharacter {
  character: string
  romanization: string
  type: 'consonant' | 'vowel' | 'compound_vowel' | 'tense_consonant'
  audioUrl?: string
}

/** One spelling-to-sound entry in a 'Sounds & spelling' module (the Portuguese counterpart of a Hangul character). */
export interface SoundEntry {
  /** How it is written, e.g. 'lh', 'ão', 'é'. */
  spelling: string
  /** English-friendly respelling of the example word: syllables joined by hyphens, STRESS in capitals, ~ = nasal. */
  respelling: string
  example: string
  exampleEnglish: string
  note?: string
}

/** A learn-the-sounds module: Hangul for Korean, 'Sounds & spelling' for Portuguese. */
export interface SoundLesson {
  id: string
  title: string
  description: string
  emoji?: string
  characters?: HangulCharacter[]
  syllableExamples?: { components: string[]; result: string; romanization: string; meaning: string }[]
  entries?: SoundEntry[]
  /** Short explanation shown above the entries. */
  intro?: string
  quiz: QuizQuestion[]
}

/** A word to say aloud in a pronunciation quest, normalised across languages. */
export interface PronunciationWordN {
  target: string
  /** Romanization (Korean) or respelling (Portuguese). */
  respelling: string
  english: string
  tip?: string
}

export interface PronunciationQuestN {
  id: string
  title: string
  emoji: string
  description: string
  xp: number
  words: PronunciationWordN[]
}

export interface GrammarUnit {
  id: string
  language: LanguageCode
  level: CEFRLevel
  order: number
  title: string
  subtitle: string
  explanation: string
  examples: { target: string; english: string }[]
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  unitId: string
  order: number
  title: string
  content: string
  quiz: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  type: QuizType
  prompt: string
  promptTranslation?: string
  options?: string[]
  correctAnswer: string
  /** What the speaker button reads aloud. Defaults to the prompt; '' hides the button (e.g. fill-in-the-blank). */
  audio?: string
  grammarTopic: string
  level: CEFRLevel
}

export interface QuizAttempt {
  questionId: string
  userAnswer: string
  correctAnswer: string
  isCorrect: boolean
  timestamp: string
  explanation?: string
}

export interface ConversationMessage {
  role: 'user' | 'assistant'
  content: string
  corrections?: GrammarCorrection[]
  timestamp: string
}

export interface GrammarCorrection {
  original: string
  corrected: string
  explanation: string
}

export interface ConversationSession {
  id: string
  userId: string
  language: LanguageCode
  scenario: ConversationScenario
  formality: Formality
  messages: ConversationMessage[]
  createdAt: string
  updatedAt: string
}

export type ConversationScenario =
  | 'introduce_yourself'
  | 'order_food'
  | 'ask_directions'
  | 'make_a_friend'
  | 'at_work'
  | 'free_chat'

export interface UserProgress {
  userId: string
  language: LanguageCode
  level: CEFRLevel
  xp: number
  completedLessons: string[]
  quizAccuracy: Record<string, number>
  weakTopics: string[]
}
