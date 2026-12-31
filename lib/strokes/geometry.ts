// Stroke geometry for the handwriting practice: resampling, distances and the stroke-by-stroke check.
// Pure functions in a 0-109 box (the KanjiVG box); tested in tests/strokes.test.ts.

export type Pt = [number, number]

export const BOX = 109

export function pathLength(p: Pt[]): number {
  let n = 0
  for (let i = 1; i < p.length; i++) n += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
  return n
}

/** n points spaced evenly along the path (first and last point kept). A single point repeats. */
export function resample(p: Pt[], n: number): Pt[] {
  if (p.length === 0) return []
  if (p.length === 1 || pathLength(p) === 0) return Array.from({ length: n }, () => [p[0][0], p[0][1]] as Pt)
  const total = pathLength(p)
  const step = total / (n - 1)
  const out: Pt[] = [[p[0][0], p[0][1]]]
  let acc = 0
  let target = step
  for (let i = 1; i < p.length && out.length < n; i++) {
    const [x0, y0] = p[i - 1]
    const [x1, y1] = p[i]
    const seg = Math.hypot(x1 - x0, y1 - y0)
    if (seg === 0) continue
    while (acc + seg >= target - 1e-9 && out.length < n) {
      const t = (target - acc) / seg
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t])
      target += step
    }
    acc += seg
  }
  while (out.length < n) out.push([p[p.length - 1][0], p[p.length - 1][1]])
  out[n - 1] = [p[p.length - 1][0], p[p.length - 1][1]]
  return out
}

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1])

/** Mean distance between corresponding points of two paths resampled to the same count (direction matters). */
export function meanDistance(a: Pt[], b: Pt[], n = 16): number {
  const ra = resample(a, n)
  const rb = resample(b, n)
  let s = 0
  for (let i = 0; i < n; i++) s += dist(ra[i], rb[i])
  return s / n
}

export interface StrokeCheck {
  ok: boolean
  /** Why it failed (for the hint): 'short' | 'direction' | 'shape' | 'length'. */
  reason?: 'short' | 'direction' | 'shape' | 'length'
  /** Mean distance to the expected stroke, in box units (smaller is better). */
  distance: number
}

export interface MatchOptions {
  /** Largest mean distance that still counts (box units). Fingers are less precise than a mouse. */
  tolerance?: number
}

/**
 * Does the drawn stroke match the expected one? It must be about the right length, start and end near the expected
 * ends, and follow the same line in the same direction. Tolerance is generous (default 17 of 109), because this is
 * practice, not handwriting recognition: the aim is to catch a wrong stroke, wrong direction or wrong shape.
 */
export function checkStroke(drawn: Pt[], expected: Pt[], opts: MatchOptions = {}): StrokeCheck {
  const tol = opts.tolerance ?? 17
  const expLen = pathLength(expected)
  const len = pathLength(drawn)
  if (drawn.length < 2 || len < Math.min(5, expLen * 0.5)) return { ok: false, reason: 'short', distance: Infinity }
  const d = meanDistance(drawn, expected)
  const reversed = meanDistance([...drawn].reverse(), expected)
  if (reversed + 4 < d && reversed <= tol) return { ok: false, reason: 'direction', distance: d }
  const ratio = len / Math.max(expLen, 1)
  if (ratio < 0.45 || ratio > 2.2) return { ok: false, reason: 'length', distance: d }
  const start = dist(drawn[0], expected[0])
  const end = dist(drawn[drawn.length - 1], expected[expected.length - 1])
  if (d > tol || start > tol * 1.6 || end > tol * 1.6) return { ok: false, reason: 'shape', distance: d }
  return { ok: true, distance: d }
}

/**
 * Checks the stroke against the expected one and, when it fails, whether it matches a LATER stroke instead
 * (meaning the learner knows the stroke but is out of order).
 */
export function checkNextStroke(drawn: Pt[], strokes: Pt[][], index: number, opts: MatchOptions = {}): StrokeCheck & { outOfOrder?: boolean } {
  const res = checkStroke(drawn, strokes[index], opts)
  if (res.ok) return res
  if (res.reason === 'short') return res
  for (let j = index + 1; j < strokes.length; j++) if (checkStroke(drawn, strokes[j], opts).ok) return { ...res, outOfOrder: true }
  return res
}

/** Packed [x1,y1,x2,y2,...] numbers to points. */
export function unpack(flat: number[]): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i + 1 < flat.length; i += 2) out.push([flat[i], flat[i + 1]])
  return out
}

/** SVG path data for a polyline (M then L). */
export function toPathData(p: Pt[]): string {
  return p.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
}
