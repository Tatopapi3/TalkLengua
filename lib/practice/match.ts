// Comparing what a learner typed with the expected answer.
import { CJK_EDGE_PUNCT, CJK_PUNCT, HAS_CJK, pinyinMarked, pinyinToneless, romajiKey, scriptKey } from './cjk'

/** Remove accents and diacritics; also ß → ss and œ → oe, so "Strasse" matches "Straße" when accents are forgiven. */
export const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').replace(/ß/g, 'ss').replace(/œ/g, 'oe')

const PUNCT = /[.,!?¿¡;:"'“”‘’…~()\[\]{}·\-–—/\\]/g
export { HAS_CJK }

/** Lower-case, NFC, no punctuation, single spaces. */
export function normalizeText(s: string): string {
  const t = s.normalize('NFC').toLowerCase().replace(CJK_PUNCT, ' ').replace(PUNCT, ' ').replace(/\s+/g, ' ').trim()
  // No spaces between words in Japanese and Chinese: a space the learner typed (or the content carries) must not matter.
  return HAS_CJK.test(t) ? t.replace(/\s+/g, '') : t
}

/** Words of a sentence as shown to the learner: split on spaces, punctuation trimmed off the ends. */
export function wordsOf(s: string): string[] {
  return s.trim().split(/\s+/).map(w => w.replace(/^[.,!?¿¡;:"'“”‘’…()]+|[.,!?¿¡;:"'“”‘’…()]+$/g, '').replace(CJK_EDGE_PUNCT, '')).filter(Boolean)
}

/** Key for glossary look-ups: punctuation stripped, lower-cased. */
export const glossKey = (w: string) => w.normalize('NFC').toLowerCase().replace(/^[.,!?¿¡;:"'“”‘’…()]+|[.,!?¿¡;:"'“”‘’…()]+$/g, '').replace(CJK_EDGE_PUNCT, '')

export interface TypedResult {
  correct: boolean
  /** Right letters but missing or wrong accents (Portuguese). */
  accentOnly?: boolean
  /** Matched the romanization / respelling rather than the native spelling. */
  viaRespelling?: boolean
}

export interface TypedOptions {
  /** Treat a missing accent (or, in Mandarin, a missing or wrong tone) as correct. The result still says accentOnly. Default true. */
  ignoreAccents?: boolean
  /** Japanese: the kana reading of the target, accepted as an answer too. */
  reading?: string
}

/**
 * Grade a typed answer against the native-script target.
 * Korean learners may not have a Hangul keyboard, so the romanization (hyphens and spaces ignored) is accepted too.
 * Portuguese accepts a missing accent unless ignoreAccents is false.
 */
export function gradeTyped(answer: string, target: string, respelling: string, lang: string, opts: TypedOptions = {}): TypedResult {
  const ignoreAccents = opts.ignoreAccents ?? true
  const a = normalizeText(answer)
  const t = normalizeText(target)
  if (!a) return { correct: false }
  if (a === t) return { correct: true }
  if (lang === 'ja') {
    // Kana, kanji or romaji. Katakana and hiragana compare equal; romaji ignores long-vowel spelling and spaces.
    const k = scriptKey(answer)
    if (!k) return { correct: false }
    if (k === scriptKey(target)) return { correct: true }
    if (opts.reading && k === scriptKey(opts.reading)) return { correct: true, viaRespelling: true }
    if (/^[\x00-\x7f\u0100-\u017f\s'’\-.,!?]*$/.test(answer) && romajiKey(answer) === romajiKey(respelling)) return { correct: true, viaRespelling: true }
    return { correct: false }
  }
  if (lang === 'zh') {
    // Hanzi, or pinyin with tone marks, tone numbers (ni3 hao3) or no tones at all.
    if (a === t) return { correct: true }
    if (/^[\x00-\x7f\u00c0-\u02ff\u1e00-\u1eff\s'’\-.,!?]*$/.test(answer)) {
      if (pinyinMarked(answer) === pinyinMarked(respelling)) return { correct: true, viaRespelling: true }
      if (pinyinToneless(answer) === pinyinToneless(respelling)) return ignoreAccents ? { correct: true, accentOnly: true, viaRespelling: true } : { correct: false, accentOnly: true }
    }
    return { correct: false }
  }
  if (lang === 'ko') {
    const squash = (s: string) => normalizeText(s).replace(/\s+/g, '')
    if (squash(answer) === squash(target)) return { correct: true }
    if (squash(answer) === squash(respelling)) return { correct: true, viaRespelling: true }
    return { correct: false }
  }
  if (stripAccents(a) === stripAccents(t)) return ignoreAccents ? { correct: true, accentOnly: true } : { correct: false, accentOnly: true }
  return { correct: false }
}
