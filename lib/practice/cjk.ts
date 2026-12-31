// Helpers for Japanese and Mandarin text: punctuation, kana folding, romaji and pinyin normalisation.
// Pure functions with no dependencies, unit tested in tests/cjk.test.ts.

/** Hiragana, katakana, CJK ideographs (incl. extension A) and the iteration marks. */
export const HAS_CJK = /[぀-ヿ㐀-䶿一-鿿々]/

/** Full-width and CJK punctuation. The long-vowel mark ー is NOT punctuation. */
const CJK_PUNCT_CHARS = '。、，．！？：；「」『』（）［］｛｝【】〈〉《》・･～〜…―—‥'
export const CJK_PUNCT = new RegExp(`[${CJK_PUNCT_CHARS}]`, 'g')
export const CJK_EDGE_PUNCT = new RegExp(`^[${CJK_PUNCT_CHARS}.,!?;:"'“”‘’()]+|[${CJK_PUNCT_CHARS}.,!?;:"'“”‘’()]+$`, 'g')

/** Katakana to hiragana (ー and the other non-letter marks stay), so カタカナ and かたかな compare equal. */
export function katakanaToHiragana(s: string): string {
  return s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
}

/** Compare key for Japanese script answers: NFC, kana folded, no spaces or punctuation (any width), lower-case latin. */
export function scriptKey(s: string): string {
  return katakanaToHiragana(s.normalize('NFKC').toLowerCase().replace(CJK_PUNCT, '').replace(/[\s.,!?;:"'“”‘’()\-]/g, ''))
}

const KUNREI: [RegExp, string][] = [
  [/sya/g, 'sha'], [/syu/g, 'shu'], [/syo/g, 'sho'], [/tya/g, 'cha'], [/tyu/g, 'chu'], [/tyo/g, 'cho'],
  [/zya/g, 'ja'], [/zyu/g, 'ju'], [/zyo/g, 'jo'], [/jya/g, 'ja'], [/jyu/g, 'ju'], [/jyo/g, 'jo'], [/cya/g, 'cha'], [/cyu/g, 'chu'], [/cyo/g, 'cho'],
  [/si/g, 'shi'], [/ti/g, 'chi'], [/tu/g, 'tsu'], [/hu/g, 'fu'], [/zi/g, 'ji'], [/di/g, 'ji'], [/du/g, 'zu'],
]

/**
 * Compare key for typed romaji. Learners type long vowels as ō, ou, oo or plain o, write n' or n-, and sometimes use
 * kunrei spellings (si, ti, tu, hu): all of those land on the same key. Apply it to BOTH sides.
 */
export function romajiKey(s: string): string {
  let t = s.normalize('NFD').toLowerCase()
  t = t.replace(/([aiueo])̄/g, '$1$1') // macron = doubled vowel
  t = t.replace(/[̀-ͯ]/g, '').normalize('NFC')
  t = t.replace(/[\s'’`\-.,!?;:"“”‘’()]/g, '').replace(CJK_PUNCT, '')
  for (const [re, to] of KUNREI) t = t.replace(re, to)
  t = t.replace(/wo/g, 'o') // を is written o in the respelling, wo by some keyboards
  t = t.replace(/ou/g, 'o').replace(/oo/g, 'o').replace(/uu/g, 'u').replace(/aa/g, 'a').replace(/ii/g, 'i').replace(/ee/g, 'e')
  return t
}

// ── Pinyin ─────────────────────────────────────────────────────────────────

const TONE_MARKS: Record<string, string[]> = {
  a: ['ā', 'á', 'ǎ', 'à'], e: ['ē', 'é', 'ě', 'è'], i: ['ī', 'í', 'ǐ', 'ì'], o: ['ō', 'ó', 'ǒ', 'ò'], u: ['ū', 'ú', 'ǔ', 'ù'], ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
}

/** "ni3 hao3" -> "nǐ hǎo". Placement: a or e takes the mark; in "ou" the o does; otherwise the last vowel. 5 or 0 = neutral (no mark). */
export function pinyinNumbersToMarks(s: string): string {
  return s.normalize('NFC').replace(/([a-züv]+?)([1-5])(?![0-9])/gi, (whole, syl: string, n: string) => {
    const tone = Number(n)
    const lower = syl.toLowerCase().replace(/v/g, 'ü')
    if (tone === 5) return lower
    const pick = lower.includes('a') ? lower.indexOf('a') : lower.includes('e') ? lower.indexOf('e') : lower.includes('ou') ? lower.indexOf('o') : (() => {
      let last = -1
      for (let i = 0; i < lower.length; i++) if ('aeiouü'.includes(lower[i])) last = i
      return last
    })()
    if (pick < 0) return whole
    return lower.slice(0, pick) + TONE_MARKS[lower[pick]][tone - 1] + lower.slice(pick + 1)
  })
}

/** Pinyin as typed -> tone-marked, lower-case, syllable spacing and punctuation removed (apostrophes dropped too). */
export function pinyinMarked(s: string): string {
  return pinyinNumbersToMarks(s).normalize('NFC').toLowerCase().replace(/v/g, 'ü').replace(/[\s'’\-.,!?;:"“”‘’()]/g, '').replace(CJK_PUNCT, '')
}

/** Toneless key: tone marks and digits removed, ü folded to u. Lenient comparison for typed answers. */
export function pinyinToneless(s: string): string {
  return pinyinNumbersToMarks(s).normalize('NFD').toLowerCase().replace(/[̀-ͯ]/g, '').normalize('NFC').replace(/ü|v/g, 'u').replace(/[0-9\s'’\-.,!?;:"“”‘’()]/g, '').replace(CJK_PUNCT, '')
}
