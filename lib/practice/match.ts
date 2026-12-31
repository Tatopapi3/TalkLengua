// Comparing what a learner typed with the expected answer.

/** Remove accents and diacritics; also ß → ss and œ → oe, so "Strasse" matches "Straße" when accents are forgiven. */
export const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC').replace(/ß/g, 'ss').replace(/œ/g, 'oe')

const PUNCT = /[.,!?¿¡;:"'“”‘’…~()\[\]{}·\-–—/\\]/g

/** Lower-case, NFC, no punctuation, single spaces. */
export function normalizeText(s: string): string {
  return s.normalize('NFC').toLowerCase().replace(PUNCT, ' ').replace(/\s+/g, ' ').trim()
}

/** Words of a sentence as shown to the learner: split on spaces, punctuation trimmed off the ends. */
export function wordsOf(s: string): string[] {
  return s.trim().split(/\s+/).map(w => w.replace(/^[.,!?¿¡;:"'“”‘’…()]+|[.,!?¿¡;:"'“”‘’…()]+$/g, '')).filter(Boolean)
}

/** Key for glossary look-ups: punctuation stripped, lower-cased. */
export const glossKey = (w: string) => w.normalize('NFC').toLowerCase().replace(/^[.,!?¿¡;:"'“”‘’…()]+|[.,!?¿¡;:"'“”‘’…()]+$/g, '')

export interface TypedResult {
  correct: boolean
  /** Right letters but missing or wrong accents (Portuguese). */
  accentOnly?: boolean
  /** Matched the romanization / respelling rather than the native spelling. */
  viaRespelling?: boolean
}

export interface TypedOptions {
  /** Treat a missing accent as correct (the result still says accentOnly). Default true. */
  ignoreAccents?: boolean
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
  if (lang === 'ko') {
    const squash = (s: string) => normalizeText(s).replace(/\s+/g, '')
    if (squash(answer) === squash(target)) return { correct: true }
    if (squash(answer) === squash(respelling)) return { correct: true, viaRespelling: true }
    return { correct: false }
  }
  if (stripAccents(a) === stripAccents(t)) return ignoreAccents ? { correct: true, accentOnly: true } : { correct: false, accentOnly: true }
  return { correct: false }
}
