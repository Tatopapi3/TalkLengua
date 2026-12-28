// Tiny sentence diff for showing a correction inline: which words (and, inside a changed word, which letters)
// the tutor changed. No dependencies; sentences are short so a plain LCS is plenty.

export type Seg = { text: string; changed: boolean }

const tokens = (s: string) => s.trim().split(/\s+/).filter(Boolean)

/** Split a changed word pair into its unchanged prefix / changed middle / unchanged suffix. */
function splitPair(a: string, b: string): { a: Seg[]; b: Seg[] } {
  let p = 0
  while (p < a.length && p < b.length && a[p] === b[p]) p++
  let sa = a.length
  let sb = b.length
  while (sa > p && sb > p && a[sa - 1] === b[sb - 1]) { sa--; sb-- }
  const mk = (w: string, from: number, to: number): Seg[] =>
    [
      { text: w.slice(0, from), changed: false },
      { text: w.slice(from, to), changed: true },
      { text: w.slice(to), changed: false },
    ].filter(s => s.text !== '')
  return { a: mk(a, p, sa), b: mk(b, p, sb) }
}

/**
 * Compare the learner's sentence with the corrected one. Returns each sentence as words, every word a list of
 * segments, so the UI can strike through the removed part of the original and highlight the added part of the fix.
 */
export function diffSentence(original: string, corrected: string): { original: Seg[][]; corrected: Seg[][] } {
  const a = tokens(original)
  const b = tokens(corrected)
  const n = a.length
  const m = b.length
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1])

  const outA: Seg[][] = []
  const outB: Seg[][] = []
  let i = 0
  let j = 0
  let delRun: string[] = []
  let insRun: string[] = []
  const flush = () => {
    const pairs = Math.min(delRun.length, insRun.length)
    for (let k = 0; k < pairs; k++) {
      const s = splitPair(delRun[k], insRun[k])
      outA.push(s.a)
      outB.push(s.b)
    }
    for (let k = pairs; k < delRun.length; k++) outA.push([{ text: delRun[k], changed: true }])
    for (let k = pairs; k < insRun.length; k++) outB.push([{ text: insRun[k], changed: true }])
    delRun = []
    insRun = []
  }
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      flush()
      outA.push([{ text: a[i], changed: false }])
      outB.push([{ text: b[j], changed: false }])
      i++; j++
    } else if (j < m && (i === n || lcs[i][j + 1] >= lcs[i + 1][j])) {
      insRun.push(b[j++])
    } else {
      delRun.push(a[i++])
    }
  }
  flush()
  return { original: outA, corrected: outB }
}
