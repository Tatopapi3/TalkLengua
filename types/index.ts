export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2'

export type LanguageCode = 'ko' | 'pt' | 'ru' | 'es' | 'en' | 'fr' | 'de' | 'it' | 'ja' | 'zh'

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
  type: 'consonant' | 'vowel' | 'compound_vowel' | 'tense_consonant' | 'kana' | 'kanji' | 'hanzi'
  audioUrl?: string
  /** Japanese and Mandarin script modules: an example word, its reading and its meaning. */
  example?: string
  exampleReading?: string
  exampleEnglish?: string
  /** One short note (a reading, a tip). */
  note?: string
  /** True when stroke-order data ships for this character (see lib/strokes). */
  strokes?: boolean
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
  examples: { target: string; english: string; /** Romaji (Japanese) or pinyin (Mandarin) shown under the sentence. */ reading?: string }[]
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

// ── Practice content (vocabulary decks, listening drills, dialogues) ─────────
// All of it is plain data keyed by language code, so a new language only needs content files plus a registry entry
// in content/practice.ts.

/** One flashcard. `id` is globally unique (it is the key in the learner's spaced-repetition state). */
export interface VocabCard {
  id: string
  /** The word or phrase in the target language. */
  target: string
  /** Romanization (Korean) or respelling (Portuguese). */
  respelling: string
  /** Japanese only: the kana reading (typed answers accept it). Respelling holds the romaji. */
  reading?: string
  english: string
  /** An example sentence in the target language and its English translation. */
  example: string
  exampleEnglish: string
}

export interface VocabDeck {
  id: string
  title: string
  emoji: string
  level: CEFRLevel
  description: string
  cards: VocabCard[]
}

/** A short sentence for the listening drills. */
export interface ListeningItem {
  id: string
  level: CEFRLevel
  target: string
  respelling: string
  /** Japanese only: the kana reading (typed answers accept it). Respelling holds the romaji. */
  reading?: string
  /** Japanese and Mandarin only: the sentence split into words (the text itself has no spaces). */
  tokens?: string[]
  english: string
}

export interface DialogueLine {
  speaker: string
  target: string
  respelling: string
  /** Japanese and Mandarin only: the line split into words (the text itself has no spaces). */
  tokens?: string[]
  english: string
}

export interface DialogueQuestion {
  id: string
  prompt: string
  options: string[]
  correctAnswer: string
}

/** A short conversation with word glosses (tap a word to see its meaning) and comprehension questions. */
export interface Dialogue {
  id: string
  title: string
  emoji: string
  level: CEFRLevel
  setting: string
  lines: DialogueLine[]
  /** token (punctuation stripped, lower-cased) -> short English gloss. Every token in `lines` must have one. */
  glossary: Record<string, string>
  questions: DialogueQuestion[]
}

export interface PracticeContent {
  decks: VocabDeck[]
  listening: ListeningItem[]
  dialogues: Dialogue[]
}
