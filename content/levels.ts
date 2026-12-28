import type { CEFRLevel } from '@/types'

const ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2']

/** The CEFR levels a course really teaches: the distinct levels of its grammar units, easiest first. */
export function levelsTaught(units: { level: CEFRLevel }[]): CEFRLevel[] {
  return ORDER.filter(l => units.some(u => u.level === l))
}
