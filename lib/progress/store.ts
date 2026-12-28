'use client'

export interface QuizAttemptRecord {
  questionId: string
  lessonId: string
  languageCode: string
  grammarTopic: string
  isCorrect: boolean
  timestamp: number
}

export interface ProgressStore {
  xp: number
  completedLessons: string[]
  attempts: QuizAttemptRecord[]
  /** Dialogues finished: id -> best comprehension score. */
  stories?: Record<string, { score: number; total: number }>
  /** Listening drill totals per language. */
  listening?: Record<string, { attempts: number; correct: number }>
}

const KEY = 'talklengua_progress'
const LEGACY_KEY = 'hyeotalk_progress' // the app's earlier name: migrate saved progress once

function load(): ProgressStore {
  if (typeof window === 'undefined') return { xp: 0, completedLessons: [], attempts: [] }
  try {
    let raw = localStorage.getItem(KEY)
    if (!raw) {
      raw = localStorage.getItem(LEGACY_KEY)
      if (raw) localStorage.setItem(KEY, raw)
    }
    return raw ? JSON.parse(raw) : { xp: 0, completedLessons: [], attempts: [] }
  } catch {
    return { xp: 0, completedLessons: [], attempts: [] }
  }
}

function save(store: ProgressStore) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(store))
}

export function recordAttempt(attempt: QuizAttemptRecord) {
  const store = load()
  store.attempts.push(attempt)
  store.xp += attempt.isCorrect ? 10 : 2
  save(store)
}

export function completeLesson(lessonId: string) {
  const store = load()
  if (!store.completedLessons.includes(lessonId)) {
    store.completedLessons.push(lessonId)
    store.xp += 50
  }
  save(store)
}

export function awardXp(amount: number) {
  if (!(amount > 0)) return
  const store = load()
  store.xp += Math.round(amount)
  save(store)
}

/** Record a finished dialogue. XP is paid once per dialogue (30), plus 10 per comprehension question the first time it is answered well. */
export function recordStory(id: string, score: number, total: number): number {
  const store = load()
  const stories = (store.stories ??= {})
  const prev = stories[id]
  let gained = 0
  if (!prev) gained = 30 + score * 10
  else if (score > prev.score) gained = (score - prev.score) * 10
  if (!prev || score >= prev.score) stories[id] = { score, total }
  store.xp += gained
  save(store)
  return gained
}

export function recordListening(languageCode: string, correct: boolean) {
  const store = load()
  const all = (store.listening ??= {})
  const cur = (all[languageCode] ??= { attempts: 0, correct: 0 })
  cur.attempts++
  if (correct) cur.correct++
  store.xp += correct ? 5 : 1
  save(store)
}

export function getProgress(): ProgressStore {
  return load()
}

const forLanguage = (attempts: QuizAttemptRecord[], languageCode?: string) =>
  languageCode ? attempts.filter(a => (a.languageCode ?? 'ko') === languageCode) : attempts

export function getWeakTopics(languageCode?: string): { topic: string; wrongCount: number }[] {
  const store = load()
  const counts: Record<string, { wrong: number; total: number }> = {}
  for (const a of forLanguage(store.attempts, languageCode)) {
    if (!counts[a.grammarTopic]) counts[a.grammarTopic] = { wrong: 0, total: 0 }
    counts[a.grammarTopic].total++
    if (!a.isCorrect) counts[a.grammarTopic].wrong++
  }
  return Object.entries(counts)
    .filter(([, v]) => v.wrong >= 1)
    .map(([topic, v]) => ({ topic, wrongCount: v.wrong }))
    .sort((a, b) => b.wrongCount - a.wrongCount)
}

export function getReviewQuestions(): { questionId: string; lessonId: string; grammarTopic: string; languageCode: string }[] {
  const store = load()
  const wrongCounts: Record<string, { lessonId: string; grammarTopic: string; languageCode: string; count: number }> = {}
  for (const a of store.attempts) {
    if (!a.isCorrect) {
      if (!wrongCounts[a.questionId]) {
        wrongCounts[a.questionId] = { lessonId: a.lessonId, grammarTopic: a.grammarTopic, languageCode: a.languageCode ?? 'ko', count: 0 }
      }
      wrongCounts[a.questionId].count++
    }
  }
  return Object.entries(wrongCounts)
    .filter(([, v]) => v.count >= 2)
    .map(([questionId, v]) => ({ questionId, lessonId: v.lessonId, grammarTopic: v.grammarTopic, languageCode: v.languageCode }))
}

export function getAccuracy(languageCode?: string): number {
  const attempts = forLanguage(load().attempts, languageCode)
  if (attempts.length === 0) return 0
  const correct = attempts.filter(a => a.isCorrect).length
  return Math.round((correct / attempts.length) * 100)
}
