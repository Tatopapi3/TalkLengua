import { describe, expect, it } from 'vitest'
import { buildQueue, dayNumber, dueCount, masteryOf, newCardState, previewInterval, review, MASTERED_DAYS, MIN_EASE, type CardState } from '@/lib/srs/scheduler'
import { applyReview, currentStreak, emptySrs, goalMet, logFor, newLeftToday, newPerDay, parseSrs, setGoal, statsFor } from '@/lib/srs/state'

const D = 20000 // an arbitrary "today"

describe('review: new cards', () => {
  it('again keeps a new card due today and is not a lapse', () => {
    const s = review(undefined, 'again', D)
    expect(s).toMatchObject({ interval: 0, reps: 0, lapses: 0, due: D })
  })
  it('good and hard schedule tomorrow, easy in 4 days', () => {
    expect(review(undefined, 'good', D)).toMatchObject({ interval: 1, reps: 1, due: D + 1 })
    expect(review(undefined, 'hard', D).due).toBe(D + 1)
    expect(review(undefined, 'easy', D)).toMatchObject({ interval: 4, due: D + 4 })
  })
})

describe('review: learned cards', () => {
  const learned = (interval: number, reps: number, ease = 2.5): CardState => ({ ease, interval, reps, lapses: 0, due: D, last: D - interval })
  it('good: 1 day -> 6 days -> x ease', () => {
    const a = review(undefined, 'good', D)
    const b = review(a, 'good', D + 1)
    expect(b.interval).toBe(6)
    const c = review(b, 'good', D + 7)
    expect(c.interval).toBe(15) // 6 * 2.5
    expect(c.due).toBe(D + 7 + 15)
  })
  it('good always moves forward by at least a day even with the lowest ease', () => {
    const s = review(learned(1, 2, MIN_EASE), 'good', D)
    expect(s.interval).toBeGreaterThanOrEqual(2)
  })
  it('hard grows slowly and lowers ease; easy grows fast and raises ease', () => {
    const base = learned(10, 3)
    const hard = review(base, 'hard', D)
    const easy = review(base, 'easy', D)
    expect(hard.interval).toBe(12)
    expect(hard.ease).toBeLessThan(base.ease)
    expect(easy.interval).toBeGreaterThan(review(base, 'good', D).interval)
    expect(easy.ease).toBeGreaterThan(base.ease)
  })
  it('again on a learned card is a lapse: back to learning, ease down, due today', () => {
    const s = review(learned(30, 5), 'again', D)
    expect(s).toMatchObject({ interval: 0, reps: 0, lapses: 1, due: D })
    expect(s.ease).toBeCloseTo(2.3)
    // relearning then follows the learning ladder again
    expect(review(s, 'good', D)).toMatchObject({ interval: 1, reps: 1 })
  })
  it('ease never drops below the minimum', () => {
    let s: CardState = learned(10, 3, 1.4)
    for (let i = 0; i < 6; i++) s = review({ ...s, reps: 3, interval: 10 }, 'again', D)
    expect(s.ease).toBe(MIN_EASE)
  })
  it('previewInterval matches what review would do', () => {
    const s = review(undefined, 'good', D)
    expect(previewInterval(s, 'good', D + 1)).toBe(6)
  })
})

describe('mastery and queues', () => {
  it('classifies new / learning / mastered', () => {
    expect(masteryOf(undefined)).toBe('new')
    expect(masteryOf(review(undefined, 'again', D))).toBe('learning')
    expect(masteryOf({ ...newCardState(D), interval: MASTERED_DAYS, reps: 5 })).toBe('mastered')
    expect(masteryOf({ ...newCardState(D), interval: MASTERED_DAYS - 1, reps: 5 })).toBe('learning')
  })
  it('queue: due cards (most overdue first) then new cards up to the cap', () => {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f']
    const states: Record<string, CardState> = {
      a: { ...newCardState(D), due: D - 3, interval: 4, reps: 2 },
      b: { ...newCardState(D), due: D + 2, interval: 4, reps: 2 }, // not due
      c: { ...newCardState(D), due: D, interval: 1, reps: 1 },
    }
    expect(buildQueue(ids, states, D, { newLimit: 2 })).toEqual(['a', 'c', 'd', 'e'])
    expect(buildQueue(ids, states, D, { newLimit: 0 })).toEqual(['a', 'c'])
    expect(buildQueue(ids, states, D, { newLimit: 10, max: 3 })).toEqual(['a', 'c', 'd'])
    expect(dueCount(ids, states, D)).toBe(2)
  })
})

describe('dayNumber', () => {
  it('counts local calendar days, so 23:59 and 00:01 are different days', () => {
    const a = dayNumber(new Date(2026, 5, 10, 23, 59))
    const b = dayNumber(new Date(2026, 5, 11, 0, 1))
    expect(b - a).toBe(1)
    expect(dayNumber(new Date(2026, 5, 10, 0, 0))).toBe(a)
  })
})

describe('state: reviews, new-card cap and streak', () => {
  it('logs reviews and counts new cards once', () => {
    let s = emptySrs()
    s = applyReview(s, 'x', 'again', D)
    s = applyReview(s, 'x', 'good', D)
    s = applyReview(s, 'y', 'good', D)
    expect(logFor(s, D)).toEqual({ reviewed: 3, newCards: 2 })
    expect(newLeftToday(s, D)).toBe(newPerDay(20) - 2)
    expect(newLeftToday(s, D + 1)).toBe(newPerDay(20))
  })
  it('new-card cap follows the goal (half, minimum 5)', () => {
    expect(newPerDay(10)).toBe(5)
    expect(newPerDay(20)).toBe(10)
    expect(newPerDay(50)).toBe(25)
  })
  it('streak: grows on consecutive goal days, resets after a gap, and breaks in the display', () => {
    let s = setGoal(emptySrs(), 5)
    const day = (d: number) => { for (let i = 0; i < 5; i++) s = applyReview(s, `c${d}-${i}`, 'good', d) }
    day(D); expect(s.streak.current).toBe(1); expect(goalMet(s, D)).toBe(true)
    day(D + 1); expect(s.streak.current).toBe(2)
    // more reviews the same day do not double count
    s = applyReview(s, 'extra', 'good', D + 1); expect(s.streak.current).toBe(2)
    expect(currentStreak(s, D + 2)).toBe(2) // still alive: yesterday counted
    expect(currentStreak(s, D + 3)).toBe(0) // missed a day
    day(D + 4); expect(s.streak.current).toBe(1); expect(s.streak.best).toBe(2)
  })
  it('goal not met means no streak', () => {
    let s = emptySrs()
    s = applyReview(s, 'a', 'good', D)
    expect(s.streak.current).toBe(0)
    expect(goalMet(s, D)).toBe(false)
  })
  it('stats count introduced, learning, mastered and due', () => {
    let s = emptySrs()
    s = applyReview(s, 'a', 'good', D)
    s.cards.m = { ease: 2.5, interval: 30, reps: 6, lapses: 0, due: D + 10, last: D - 20 }
    const st = statsFor(s, ['a', 'm', 'z'], D + 1)
    expect(st).toMatchObject({ introduced: 2, learning: 1, mastered: 1, dueNow: 1 })
    expect(st.last7).toHaveLength(7)
  })
})

describe('parseSrs is safe on bad data', () => {
  it('returns an empty state for null, junk, or another version', () => {
    for (const raw of [null, '', '{not json', '[]', '"x"', JSON.stringify({ version: 99, cards: { a: {} } })]) {
      expect(parseSrs(raw)).toEqual(emptySrs())
    }
  })
  it('drops bad cards but keeps good ones, and clamps the goal', () => {
    const raw = JSON.stringify({
      version: 1,
      goal: 100000,
      cards: { ok: { ease: 2.5, interval: 3, reps: 1, lapses: 0, due: D, last: D }, bad: { interval: 'x' }, worse: 5 },
      log: { [String(D)]: { reviewed: 4, newCards: 2 }, nope: 'x' },
      streak: { current: 3, best: 5, lastDay: D },
    })
    const s = parseSrs(raw)
    expect(Object.keys(s.cards)).toEqual(['ok'])
    expect(s.goal).toBe(20)
    expect(s.log[String(D)]).toEqual({ reviewed: 4, newCards: 2 })
    expect(s.streak).toEqual({ current: 3, best: 5, lastDay: D })
  })
})
