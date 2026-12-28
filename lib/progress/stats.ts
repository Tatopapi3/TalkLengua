// Small pure helpers behind the progress page: day streak and the last seven days of activity.
// They take the attempts list (see store.ts) and a clock so they are easy to test.

export interface AttemptLike { timestamp: number; languageCode?: string }

const dayKey = (t: number) => {
  const d = new Date(t)
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

/** Consecutive days with at least one answered question, counting back from today (or yesterday, so a streak survives until midnight). */
export function getDayStreak(attempts: AttemptLike[], now: number = Date.now()): number {
  const days = new Set(attempts.map(a => dayKey(a.timestamp)))
  const DAY = 86400000
  let cursor = now
  if (!days.has(dayKey(cursor))) cursor -= DAY
  let streak = 0
  while (days.has(dayKey(cursor))) {
    streak++
    cursor -= DAY
  }
  return streak
}

/** Answers per day for the last 7 days, oldest first. */
export function getLast7Days(attempts: AttemptLike[], now: number = Date.now()): { label: string; count: number; today: boolean }[] {
  const DAY = 86400000
  const counts = new Map<string, number>()
  for (const a of attempts) counts.set(dayKey(a.timestamp), (counts.get(dayKey(a.timestamp)) ?? 0) + 1)
  return Array.from({ length: 7 }, (_, i) => {
    const t = now - (6 - i) * DAY
    return {
      label: new Date(t).toLocaleDateString('en', { weekday: 'short' }).slice(0, 2),
      count: counts.get(dayKey(t)) ?? 0,
      today: i === 6,
    }
  })
}
