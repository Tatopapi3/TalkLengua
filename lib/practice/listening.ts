import type { ListeningItem } from '@/types'
import { hashSeed, mulberry32, shuffled } from './rng'
import { normalizeText, wordsOf } from './match'
import { CJK_EDGE_PUNCT } from './cjk'

/** Four English meanings (one right) for "listen and pick the meaning". Distractors come from other items, never repeat, never equal the answer. */
export function meaningOptions(item: ListeningItem, pool: ListeningItem[], count = 4): string[] {
  const rng = mulberry32(hashSeed(item.id))
  const others = shuffled(pool.filter(p => p.id !== item.id && p.english !== item.english), rng)
  const distractors: string[] = []
  for (const o of others) {
    if (!distractors.includes(o.english)) distractors.push(o.english)
    if (distractors.length === count - 1) break
  }
  return shuffled([item.english, ...distractors], rng)
}

/** The tiles of a sentence: explicit word tokens for Japanese and Mandarin (no spaces in the text), else the words. */
const tokensOf = (item: ListeningItem): string[] => (item.tokens ? item.tokens.map(t => t.replace(CJK_EDGE_PUNCT, '')).filter(Boolean) : wordsOf(item.target))

/** Tiles for "tap the words you hear": the sentence's words plus a few decoys from other sentences, in a stable shuffled order. */
export function wordBank(item: ListeningItem, pool: ListeningItem[], decoys = 3): string[] {
  const rng = mulberry32(hashSeed(`bank:${item.id}`))
  const own = tokensOf(item)
  const ownKeys = new Set(own.map(normalizeText))
  const candidates = shuffled(
    [...new Set(pool.filter(p => p.id !== item.id).flatMap(tokensOf))].filter(w => !ownKeys.has(normalizeText(w))),
    rng,
  )
  return shuffled([...own, ...candidates.slice(0, decoys)], rng)
}

/** Order-sensitive check of tapped tiles against the sentence. */
export function tilesMatch(tiles: string[], target: string): boolean {
  return normalizeText(tiles.join(' ')) === normalizeText(target)
}
