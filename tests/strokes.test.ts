import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { STROKE_CHARS } from '@/lib/strokes/chars'
import { clearStrokeCache, hasStrokes, hexOf, isStrokeLang, loadStrokes, parseStrokeData, strokeChars, strokeUrl } from '@/lib/strokes'
import { checkNextStroke, checkStroke, meanDistance, pathLength, resample, toPathData, unpack, type Pt } from '@/lib/strokes/geometry'

const root = join(process.cwd(), 'public/strokes')
const read = (lang: string, ch: string) => JSON.parse(readFileSync(join(root, lang, hexOf(ch) + '.json'), 'utf8'))

describe('stroke data on disk', () => {
  it('has a valid file for every listed character and no unlisted files', () => {
    for (const lang of ['ja', 'zh'] as const) {
      const files = readdirSync(join(root, lang)).filter(f => f.endsWith('.json')).sort()
      expect(files).toEqual(strokeChars(lang).map(c => hexOf(c) + '.json').sort())
      for (const ch of strokeChars(lang)) {
        const d = parseStrokeData(read(lang, ch), ch)
        expect(d.strokes.length, ch).toBeGreaterThan(0)
        for (const s of d.strokes) for (const [x, y] of s) { expect(x).toBeGreaterThan(-10); expect(x).toBeLessThan(120); expect(y).toBeGreaterThan(-10); expect(y).toBeLessThan(120) }
      }
    }
  })
  it('known stroke counts (a sanity check on the converted data)', () => {
    const count = (lang: string, ch: string) => read(lang, ch).s.length
    expect(count('ja', 'あ')).toBe(3)
    expect(count('ja', 'が')).toBe(5)
    expect(count('ja', 'ア')).toBe(2)
    expect(count('ja', '私')).toBe(7)
    expect(count('ja', '一')).toBe(1)
    expect(count('ja', '日')).toBe(4)
    expect(count('zh', '我')).toBe(7)
    expect(count('zh', '学')).toBe(8)
    expect(count('zh', '一')).toBe(1)
    expect(count('zh', '好')).toBe(6)
  })
  it('the licence and credit files ship with the data', () => {
    const arphic = readFileSync(join(root, 'licenses/ARPHICPL.TXT'), 'utf8')
    expect(arphic).toContain('ARPHIC PUBLIC LICENSE')
    expect(readFileSync(join(root, 'licenses/KANJIVG-COPYING.txt'), 'utf8')).toMatch(/Creative Commons/i)
    const credits = readFileSync(join(root, 'CREDITS.md'), 'utf8')
    expect(credits).toMatch(/CC BY-SA 3\.0|Share-Alike/i)
    expect(credits).toMatch(/modified/i)
  })
})

describe('loader', () => {
  beforeEach(() => clearStrokeCache())
  it('knows which characters have data', () => {
    expect(hasStrokes('ja', 'あ')).toBe(true)
    expect(hasStrokes('ja', '猫')).toBe(false)
    expect(hasStrokes('zh', '我')).toBe(true)
    expect(hasStrokes('ko', '가')).toBe(false)
    expect(isStrokeLang('ja')).toBe(true)
    expect(isStrokeLang('es')).toBe(false)
    expect(STROKE_CHARS.ja.length).toBeGreaterThan(190)
    expect(strokeUrl('ja', 'あ')).toBe('/strokes/ja/03042.json')
  })
  it('fetches one file per character, once, and validates it', async () => {
    const fetchImpl = vi.fn(async (url: RequestInfo | URL) => ({ ok: true, status: 200, json: async () => read('ja', decodeURIComponent(String(url)).includes('03042') ? 'あ' : 'い') })) as unknown as typeof fetch
    const a = await loadStrokes('ja', 'あ', fetchImpl)
    const b = await loadStrokes('ja', 'あ', fetchImpl)
    expect(a.strokes).toHaveLength(3)
    expect(b).toBe(a)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    expect(fetchImpl).toHaveBeenCalledWith('/strokes/ja/03042.json')
  })
  it('rejects unknown characters, HTTP errors and malformed or mismatched data, and retries after a failure', async () => {
    await expect(loadStrokes('ja', '猫')).rejects.toThrow(/no stroke data/)
    const bad = vi.fn(async () => ({ ok: false, status: 404, json: async () => ({}) })) as unknown as typeof fetch
    await expect(loadStrokes('ja', 'あ', bad)).rejects.toThrow(/404/)
    const good = vi.fn(async () => ({ ok: true, status: 200, json: async () => read('ja', 'あ') })) as unknown as typeof fetch
    await expect(loadStrokes('ja', 'あ', good)).resolves.toBeTruthy()
    expect(() => parseStrokeData({ c: 'あ', s: [] })).toThrow()
    expect(() => parseStrokeData({ c: 'あ', s: [[1, 2, 3]] })).toThrow(/bad stroke/)
    expect(() => parseStrokeData({ c: 'い', s: [[1, 2, 3, 4]] }, 'あ')).toThrow(/not/)
    expect(() => parseStrokeData(null)).toThrow()
  })
})

describe('stroke geometry', () => {
  const line: Pt[] = [[10, 50], [100, 50]]
  it('measures and resamples paths', () => {
    expect(pathLength(line)).toBe(90)
    const r = resample(line, 4)
    expect(r.map(p => Math.round(p[0]))).toEqual([10, 40, 70, 100])
    expect(resample([[5, 5]], 3)).toEqual([[5, 5], [5, 5], [5, 5]])
    expect(unpack([1, 2, 3, 4])).toEqual([[1, 2], [3, 4]])
    expect(toPathData([[1, 2], [3.14159, 4]])).toBe('M1.0 2.0 L3.1 4.0')
    expect(meanDistance(line, line)).toBe(0)
  })
  it('accepts a stroke that follows the expected one, with some wobble', () => {
    const drawn: Pt[] = [[12, 53], [40, 47], [70, 54], [98, 49]]
    expect(checkStroke(drawn, line).ok).toBe(true)
  })
  it('rejects wrong direction, wrong shape, wrong length and taps', () => {
    expect(checkStroke([...line].reverse(), line)).toMatchObject({ ok: false, reason: 'direction' })
    expect(checkStroke([[10, 10], [100, 10]], line)).toMatchObject({ ok: false, reason: 'shape' })
    expect(checkStroke([[10, 50], [30, 50]], line)).toMatchObject({ ok: false, reason: 'length' })
    expect(checkStroke([[10, 50], [11, 50]], line)).toMatchObject({ ok: false, reason: 'short' })
    expect(checkStroke([[10, 50]], line)).toMatchObject({ ok: false, reason: 'short' })
  })
  it('notices a real stroke drawn out of order', () => {
    const strokes: Pt[][] = [[[10, 20], [100, 20]], [[10, 80], [100, 80]]]
    expect(checkNextStroke([[10, 20], [100, 20]], strokes, 0).ok).toBe(true)
    expect(checkNextStroke([[10, 80], [100, 80]], strokes, 0)).toMatchObject({ ok: false, outOfOrder: true })
    expect(checkNextStroke([[10, 50], [100, 90]], strokes, 0).outOfOrder).toBeUndefined()
  })
  it('every real character accepts its own strokes in order (and a rotated copy of the first stroke fails)', () => {
    for (const [lang, ch] of [['ja', 'あ'], ['ja', '私'], ['ja', 'ン'], ['zh', '我'], ['zh', '学']] as const) {
      const { strokes } = parseStrokeData(read(lang, ch), ch)
      strokes.forEach((s, i) => expect(checkNextStroke(s, strokes, i).ok, `${ch} stroke ${i + 1}`).toBe(true))
    }
    const { strokes } = parseStrokeData(read('ja', '日'), '日')
    const flipped = strokes[0].map(([x, y]) => [109 - x, 109 - y] as Pt)
    expect(checkStroke(flipped, strokes[0]).ok).toBe(false)
  })
})
