// Adaptive placement: a staircase over difficulty "bands" (one band per grammar unit, in course order).
// Right answers move the estimate up, wrong ones down, with smaller steps as the test goes on. The recommended start
// is the unit at the final estimate. It is an approximation meant to save a confident learner some time, not an exam.

export interface PlacementState {
  theta: number
  step: number
  asked: string[]
  history: { id: string; band: number; correct: boolean }[]
}

export const PLACEMENT_LENGTH = 15

export function startPlacement(bands: number): PlacementState {
  const start = Math.min(bands - 1, Math.max(0, Math.round(bands * 0.2)))
  return { theta: start, step: Math.max(1.5, bands / 5), asked: [], history: [] }
}

export function recordAnswer(s: PlacementState, bands: number, id: string, band: number, correct: boolean): PlacementState {
  const theta = Math.min(bands - 1, Math.max(0, s.theta + (correct ? s.step : -s.step)))
  return { theta, step: Math.max(0.75, s.step * 0.78), asked: [...s.asked, id], history: [...s.history, { id, band, correct }] }
}

export interface PlacementQuestionRef { id: string; band: number }

/** The unasked question whose band is closest to the current estimate (ties: lowest id, so the choice is deterministic). */
export function pickNext<T extends PlacementQuestionRef>(pool: T[], s: PlacementState, rand: () => number = Math.random): T | undefined {
  const left = pool.filter(q => !s.asked.includes(q.id))
  if (!left.length) return undefined
  const target = s.theta
  const best = Math.min(...left.map(q => Math.abs(q.band - target)))
  const closest = left.filter(q => Math.abs(q.band - target) <= best + 0.001)
  return closest[Math.floor(rand() * closest.length)]
}

/** Band to start at: the estimate, rounded down. */
export function recommendedBand(s: PlacementState, bands: number): number {
  return Math.min(bands - 1, Math.max(0, Math.floor(s.theta)))
}

export function placementAccuracy(s: PlacementState): number {
  return s.history.length ? Math.round((s.history.filter(h => h.correct).length / s.history.length) * 100) : 0
}
