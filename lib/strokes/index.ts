// Stroke-order data: which characters have it, and a lazy per-character loader (one small JSON file each, in
// public/strokes/<lang>/<hex>.json, so nothing ships in the JS bundle). Sources and licences: public/strokes/CREDITS.md.
import { STROKE_CHARS } from './chars'
import { unpack, type Pt } from './geometry'

export type StrokeLang = 'ja' | 'zh'
export const isStrokeLang = (lang: string): lang is StrokeLang => lang === 'ja' || lang === 'zh'

export interface CharStrokes {
  char: string
  strokes: Pt[][]
}

export const strokeChars = (lang: StrokeLang): string[] => Array.from(STROKE_CHARS[lang])
export const hasStrokes = (lang: string, ch: string): boolean => isStrokeLang(lang) && STROKE_CHARS[lang].includes(ch)

export const hexOf = (ch: string): string => (ch.codePointAt(0) ?? 0).toString(16).padStart(5, '0')
export const strokeUrl = (lang: StrokeLang, ch: string): string => `/strokes/${lang}/${hexOf(ch)}.json`

/** Validates the JSON shape; throws on anything unexpected so a bad file never half-renders. */
export function parseStrokeData(json: unknown, expectedChar?: string): CharStrokes {
  const o = json as { c?: unknown; s?: unknown }
  if (!o || typeof o.c !== 'string' || !Array.isArray(o.s) || o.s.length === 0) throw new Error('bad stroke data')
  if (expectedChar && o.c !== expectedChar) throw new Error(`stroke data is for ${o.c}, not ${expectedChar}`)
  const strokes = o.s.map(s => {
    if (!Array.isArray(s) || s.length < 4 || s.length % 2 !== 0 || s.some(n => typeof n !== 'number' || !Number.isFinite(n))) throw new Error('bad stroke')
    return unpack(s as number[])
  })
  return { char: o.c, strokes }
}

const cache = new Map<string, Promise<CharStrokes>>()

/** Fetches (once) the strokes of one character. Rejects if there is no data or the request fails. */
export function loadStrokes(lang: StrokeLang, ch: string, fetchImpl: typeof fetch = fetch): Promise<CharStrokes> {
  if (!hasStrokes(lang, ch)) return Promise.reject(new Error(`no stroke data for ${ch}`))
  const key = `${lang}:${ch}`
  let p = cache.get(key)
  if (!p) {
    p = fetchImpl(strokeUrl(lang, ch))
      .then(r => { if (!r.ok) throw new Error(`stroke data ${r.status}`); return r.json() })
      .then(j => parseStrokeData(j, ch))
    p.catch(() => cache.delete(key))
    cache.set(key, p)
  }
  return p
}

export const clearStrokeCache = () => cache.clear()
