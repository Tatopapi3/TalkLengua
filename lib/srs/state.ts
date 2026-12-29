// The learner's whole spaced-repetition state and the pure functions that change it. Storage lives in store.ts.
import { dayNumber, review, type CardState, type Grade } from './scheduler'

export const SRS_VERSION = 1
export const DEFAULT_GOAL = 20
export const GOAL_CHOICES = [10, 20, 30, 50]
const HISTORY_DAYS = 120

export interface DayLog {
  reviewed: number
  newCards: number
}

export interface SrsState {
  version: typeof SRS_VERSION
  cards: Record<string, CardState>
  /** Reviews per day the learner aims for. Also sets the daily cap on brand-new cards. */
  goal: number
  /** Day number -> what was done that day (the last 120 days). */
  log: Record<string, DayLog>
  /** Last day the daily goal was met and the run of consecutive goal days ending there. */
  streak: { current: number; best: number; lastDay: number }
}

export const emptySrs = (): SrsState => ({
  version: SRS_VERSION,
  cards: {},
  goal: DEFAULT_GOAL,
  log: {},
  streak: { current: 0, best: 0, lastDay: 0 },
})

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)

/** Parse saved JSON defensively: anything malformed falls back to an empty (or partially recovered) state. */
export function parseSrs(raw: string | null): SrsState {
  if (!raw) return emptySrs()
  let data: unknown
  try { data = JSON.parse(raw) } catch { return emptySrs() }
  if (!isObj(data) || data.version !== SRS_VERSION) return emptySrs()
  const out = emptySrs()
  if (isObj(data.cards)) {
    for (const [id, c] of Object.entries(data.cards)) {
      if (!isObj(c)) continue
      const interval = num(c.interval, -1)
      const due = num(c.due, NaN)
      if (interval < 0 || !Number.isFinite(due)) continue
      out.cards[id] = { ease: num(c.ease, 2.5), interval, reps: Math.max(0, num(c.reps, 0)), lapses: Math.max(0, num(c.lapses, 0)), due, last: num(c.last, due) }
    }
  }
  const goal = num(data.goal, DEFAULT_GOAL)
  out.goal = goal >= 5 && goal <= 200 ? Math.round(goal) : DEFAULT_GOAL
  if (isObj(data.log)) {
    for (const [d, l] of Object.entries(data.log)) {
      if (isObj(l) && Number.isFinite(Number(d))) out.log[d] = { reviewed: Math.max(0, num(l.reviewed, 0)), newCards: Math.max(0, num(l.newCards, 0)) }
    }
  }
  if (isObj(data.streak)) out.streak = { current: Math.max(0, num(data.streak.current, 0)), best: Math.max(0, num(data.streak.best, 0)), lastDay: num(data.streak.lastDay, 0) }
  return out
}

/** Brand-new cards allowed per day: half the goal, at least 5. */
export const newPerDay = (goal: number) => Math.max(5, Math.round(goal / 2))

export const logFor = (s: SrsState, day: number): DayLog => s.log[String(day)] ?? { reviewed: 0, newCards: 0 }
export const newLeftToday = (s: SrsState, day: number) => Math.max(0, newPerDay(s.goal) - logFor(s, day).newCards)

/** The streak as the learner should see it today: a run that missed yesterday is already broken. */
export function currentStreak(s: SrsState, today: number): number {
  return s.streak.lastDay >= today - 1 ? s.streak.current : 0
}

export function goalMet(s: SrsState, day: number): boolean {
  return logFor(s, day).reviewed >= s.goal
}

/** Record one graded review: update the card, today's log and (when the goal is first met) the streak. Returns a new state. */
export function applyReview(s: SrsState, cardId: string, grade: Grade, today: number): SrsState {
  const wasNew = !s.cards[cardId]
  const next: SrsState = {
    ...s,
    cards: { ...s.cards, [cardId]: review(s.cards[cardId], grade, today) },
    log: { ...s.log },
    streak: { ...s.streak },
  }
  const prev = logFor(s, today)
  next.log[String(today)] = { reviewed: prev.reviewed + 1, newCards: prev.newCards + (wasNew ? 1 : 0) }

  if (prev.reviewed + 1 >= s.goal && s.streak.lastDay !== today) {
    next.streak.current = s.streak.lastDay === today - 1 ? s.streak.current + 1 : 1
    next.streak.lastDay = today
    next.streak.best = Math.max(next.streak.best, next.streak.current)
  }

  // keep the log from growing forever
  const cutoff = today - HISTORY_DAYS
  for (const k of Object.keys(next.log)) if (Number(k) < cutoff) delete next.log[k]
  return next
}

export function setGoal(s: SrsState, goal: number): SrsState {
  return { ...s, goal: Math.min(200, Math.max(5, Math.round(goal))) }
}

export interface SrsStats {
  introduced: number
  learning: number
  mastered: number
  dueNow: number
  reviewedToday: number
  last7: { day: number; reviewed: number }[]
}

/** Stats for the cards that belong to `cardIds` (e.g. one language's decks). */
export function statsFor(s: SrsState, cardIds: string[], today: number): SrsStats {
  let learning = 0
  let mastered = 0
  let dueNow = 0
  let introduced = 0
  for (const id of cardIds) {
    const c = s.cards[id]
    if (!c) continue
    introduced++
    if (c.interval >= 21) mastered++
    else learning++
    if (c.due <= today) dueNow++
  }
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const day = today - 6 + i
    return { day, reviewed: logFor(s, day).reviewed }
  })
  return { introduced, learning, mastered, dueNow, reviewedToday: logFor(s, today).reviewed, last7 }
}

export { dayNumber }
