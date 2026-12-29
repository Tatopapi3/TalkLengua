// Spaced-repetition scheduler: a small SM-2 variant, pure functions only (no storage, no clock).
// Days are whole local calendar days counted from the Unix epoch (see dayNumber), so "due today" means the same thing
// all day and tests can pass any day they like.

export type Grade = 'again' | 'hard' | 'good' | 'easy'
export const GRADES: Grade[] = ['again', 'hard', 'good', 'easy']

export interface CardState {
  /** Ease factor, 1.3 .. 3.0. How fast the interval grows on "good". */
  ease: number
  /** Current interval in days (0 = still being learned today). */
  interval: number
  /** Consecutive successful reviews since the card was new or last lapsed. */
  reps: number
  /** Times the learner pressed "again" on a card they had already learned. */
  lapses: number
  /** Day number the card is next due. */
  due: number
  /** Day number of the last review. */
  last: number
}

export const START_EASE = 2.5
export const MIN_EASE = 1.3
export const MAX_EASE = 3.0
/** A card whose interval reaches this many days counts as mastered. */
export const MASTERED_DAYS = 21

const clampEase = (e: number) => Math.min(MAX_EASE, Math.max(MIN_EASE, Math.round(e * 100) / 100))

/** Whole local days since 1970-01-01 for a Date (uses the local calendar date, not 24h blocks). */
export function dayNumber(date: Date = new Date()): number {
  return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
}

export function newCardState(today: number): CardState {
  return { ease: START_EASE, interval: 0, reps: 0, lapses: 0, due: today, last: today }
}

/**
 * Apply one review. A card that has never been learned (reps 0, interval 0) takes the "new card" ladder:
 * again = see it again today, hard = tomorrow, good = tomorrow, easy = in 4 days.
 * A learned card: again = lapse (ease -0.2, due today, relearn), hard = x1.2, good = x ease, easy = x ease x 1.3.
 * Good always moves the interval forward by at least a day, so a card can never get stuck.
 */
export function review(state: CardState | undefined, grade: Grade, today: number): CardState {
  const s = state ?? newCardState(today)
  const base = { ...s, last: today }

  if (grade === 'again') {
    const wasLearned = s.reps > 0 || s.interval > 0
    return { ...base, ease: wasLearned ? clampEase(s.ease - 0.2) : s.ease, interval: 0, reps: 0, lapses: s.lapses + (wasLearned ? 1 : 0), due: today }
  }

  // not yet learned (new, or relearning after a lapse): the learning ladder
  if (s.reps === 0) {
    const interval = grade === 'easy' ? 4 : 1
    return { ...base, ease: grade === 'easy' ? clampEase(s.ease + 0.15) : grade === 'hard' ? clampEase(s.ease - 0.05) : s.ease, interval, reps: 1, due: today + interval }
  }

  let interval: number
  let ease = s.ease
  if (grade === 'hard') {
    ease = clampEase(s.ease - 0.15)
    interval = Math.max(s.interval + 1, Math.round(s.interval * 1.2))
  } else if (grade === 'good') {
    interval = s.reps === 1 ? 6 : Math.max(s.interval + 1, Math.round(s.interval * s.ease))
  } else {
    ease = clampEase(s.ease + 0.15)
    interval = Math.max(s.interval + 2, Math.round(s.interval * s.ease * 1.3))
    if (s.reps === 1) interval = Math.max(interval, 8)
  }
  return { ...base, ease, interval, reps: s.reps + 1, due: today + interval }
}

/** What each grade button would do, shown on the buttons ("1d", "6d"...). */
export function previewInterval(state: CardState | undefined, grade: Grade, today: number): number {
  return review(state, grade, today).due - today
}

export type Mastery = 'new' | 'learning' | 'mastered'
export function masteryOf(state: CardState | undefined): Mastery {
  if (!state) return 'new'
  return state.interval >= MASTERED_DAYS ? 'mastered' : 'learning'
}

export const isDue = (state: CardState | undefined, today: number) => !!state && state.due <= today

export interface QueueOptions {
  /** How many brand-new cards may still be introduced today. */
  newLimit: number
  /** Optional hard cap on the queue length. */
  max?: number
}

/**
 * Cards for a study session, in order: due cards (most overdue first), then new cards (deck order) up to newLimit.
 * `cardIds` is the pool in deck order; `states` is the learner's saved state.
 */
export function buildQueue(cardIds: string[], states: Record<string, CardState>, today: number, opts: QueueOptions): string[] {
  const due = cardIds
    .filter(id => isDue(states[id], today))
    .sort((a, b) => states[a].due - states[b].due || states[a].ease - states[b].ease)
  const fresh = cardIds.filter(id => !states[id]).slice(0, Math.max(0, opts.newLimit))
  const all = [...due, ...fresh]
  return opts.max ? all.slice(0, opts.max) : all
}

export function dueCount(cardIds: string[], states: Record<string, CardState>, today: number): number {
  return cardIds.reduce((n, id) => n + (isDue(states[id], today) ? 1 : 0), 0)
}
