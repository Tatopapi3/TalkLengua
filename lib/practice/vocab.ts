import type { VocabCard } from '@/types'
import { hashSeed, mulberry32, shuffled } from './rng'

/** Four English meanings for a flashcard in "listen and choose" mode. Distractors never share the answer's meaning or spelling. */
export function cardMeaningOptions(card: VocabCard, pool: VocabCard[], count = 4): string[] {
  const rng = mulberry32(hashSeed(`meaning:${card.id}`))
  const others = shuffled(pool.filter(c => c.id !== card.id && c.english !== card.english && c.target !== card.target), rng)
  const picked: string[] = []
  for (const o of others) {
    if (!picked.includes(o.english)) picked.push(o.english)
    if (picked.length === count - 1) break
  }
  return shuffled([card.english, ...picked], rng)
}

/** "today", "1d", "6d", "3mo", "1.5y": the label on a grade button. */
export function formatInterval(days: number): string {
  if (days <= 0) return 'today'
  if (days < 30) return `${days}d`
  if (days < 365) return `${Math.round(days / 30)}mo`
  return `${(Math.round((days / 365) * 10) / 10).toString()}y`
}
