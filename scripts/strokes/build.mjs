#!/usr/bin/env node
// Builds the stroke-order data that ships in public/strokes/. Run once (needs network): node scripts/strokes/build.mjs
//
// Sources (see public/strokes/CREDITS.md and /credits in the app):
//  - Japanese kana and kanji: KanjiVG (https://kanjivg.tagaini.net), © Ulrich Apel, CC BY-SA 3.0. We keep the stroke
//    centre lines (the `d` attribute of each stroke path, in stroke order) and flatten the curves to short polylines.
//  - Chinese hanzi: hanzi-writer-data 2.0.1 (https://github.com/chanind/hanzi-writer-data), derived from Make Me a Hanzi
//    and the Arphic fonts, Arphic Public License. We keep the stroke `medians` (centre lines) and convert the coordinates.
// Both are converted to the same compact shape: { c: char, s: [[x1,y1,x2,y2,...], ...] } in a 0-109 box, y down,
// one array per stroke in writing order. This is a modified (format-converted) copy: the notices in public/strokes say so.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

const HIRAGANA = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゃゅょっ'
const KATAKANA = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポャュョッー'
const KANJI = '一二三四五六七八九十百千万円日月火水木金土人大小中山川田口目耳手足年学生先私本語食飲見行来何今時分上下名曜'
const HANZI = '我你他她好是不了的有在人这那中大小一二三四五六七八九十日月水火木山口本学生年天来去吃喝看说爱谢请再见家国们什么吗呢很都会能想要'

const hex = (ch) => ch.codePointAt(0).toString(16).padStart(5, '0')
const r1 = (n) => Math.round(n * 10) / 10

// ── SVG path -> polyline ──────────────────────────────────────────────────
function flatten(d) {
  const toks = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
  const pts = []
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, cx2 = 0, cy2 = 0, prevCubic = false
  const num = () => parseFloat(toks[i++])
  const cubic = (x1, y1, x2, y2, x3, y3) => {
    for (let t = 1; t <= 8; t++) {
      const u = t / 8, v = 1 - u
      pts.push([v * v * v * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3])
    }
    x = x3; y = y3; cx2 = x2; cy2 = y2
  }
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) cmd = toks[i++]
    const rel = cmd === cmd.toLowerCase()
    const C = cmd.toUpperCase()
    if (C === 'M') { const nx = num(), ny = num(); x = rel ? x + nx : nx; y = rel ? y + ny : ny; sx = x; sy = y; pts.push([x, y]); cmd = rel ? 'l' : 'L'; prevCubic = false }
    else if (C === 'L') { const nx = num(), ny = num(); x = rel ? x + nx : nx; y = rel ? y + ny : ny; pts.push([x, y]); prevCubic = false }
    else if (C === 'H') { const nx = num(); x = rel ? x + nx : nx; pts.push([x, y]); prevCubic = false }
    else if (C === 'V') { const ny = num(); y = rel ? y + ny : ny; pts.push([x, y]); prevCubic = false }
    else if (C === 'C') { const a = [num(), num(), num(), num(), num(), num()]; const o = rel ? [x, y] : [0, 0]; cubic(a[0] + o[0], a[1] + o[1], a[2] + o[0], a[3] + o[1], a[4] + o[0], a[5] + o[1]); prevCubic = true }
    else if (C === 'S') {
      const a = [num(), num(), num(), num()]; const o = rel ? [x, y] : [0, 0]
      const x1 = prevCubic ? 2 * x - cx2 : x, y1 = prevCubic ? 2 * y - cy2 : y
      cubic(x1, y1, a[0] + o[0], a[1] + o[1], a[2] + o[0], a[3] + o[1]); prevCubic = true
    }
    else if (C === 'Q') { const a = [num(), num(), num(), num()]; const o = rel ? [x, y] : [0, 0]; const qx = a[0] + o[0], qy = a[1] + o[1]; const ex = a[2] + o[0], ey = a[3] + o[1]; cubic(x + (2 / 3) * (qx - x), y + (2 / 3) * (qy - y), ex + (2 / 3) * (qx - ex), ey + (2 / 3) * (qy - ey), ex, ey); prevCubic = false }
    else if (C === 'Z') { x = sx; y = sy; prevCubic = false }
    else throw new Error(`unsupported path command ${cmd} in ${d}`)
  }
  return pts
}

// remove consecutive points closer than 0.6 units, keep the last
function thin(pts) {
  const out = [pts[0]]
  for (let k = 1; k < pts.length; k++) {
    const [px, py] = out[out.length - 1]
    if (Math.hypot(pts[k][0] - px, pts[k][1] - py) >= 0.6 || k === pts.length - 1) out.push(pts[k])
  }
  return out
}
const pack = (pts) => thin(pts).flatMap(([x, y]) => [r1(x), r1(y)])

async function get(url) {
  for (let a = 0; a < 3; a++) {
    const res = await fetch(url)
    if (res.ok) return res
    if (res.status === 404) throw new Error(`404 ${url}`)
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error(`failed ${url}`)
}

async function japanese(chars) {
  for (const ch of chars) {
    const svg = await (await get(`https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex(ch)}.svg`)).text()
    const strokes = [...svg.matchAll(/<path id="kvg:[0-9a-f]+-s(\d+)"[^>]*\sd="([^"]+)"/g)]
      .sort((a, b) => Number(a[1]) - Number(b[1]))
      .map((m) => pack(flatten(m[2])))
    if (!strokes.length) throw new Error(`no strokes for ${ch}`)
    writeFileSync(join(root, 'public/strokes/ja', `${hex(ch)}.json`), JSON.stringify({ c: ch, s: strokes }))
  }
}

async function chinese(chars) {
  const k = 109 / 1024
  for (const ch of chars) {
    const data = await (await get(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(ch)}.json`)).json()
    // hanzi-writer draws with scale(1,-1) translate(0,-900): screen y = 900 - y
    const strokes = data.medians.map((m) => pack(m.map(([x, y]) => [x * k, (900 - y) * k])))
    writeFileSync(join(root, 'public/strokes/zh', `${hex(ch)}.json`), JSON.stringify({ c: ch, s: strokes }))
  }
}

mkdirSync(join(root, 'public/strokes/ja'), { recursive: true })
mkdirSync(join(root, 'public/strokes/zh'), { recursive: true })
const ja = [...new Set([...HIRAGANA, ...KATAKANA, ...KANJI])]
const zh = [...new Set([...HANZI])]
for (let i = 0; i < ja.length; i += 8) await Promise.all(ja.slice(i, i + 8).map((c) => japanese([c])))
for (let i = 0; i < zh.length; i += 8) await Promise.all(zh.slice(i, i + 8).map((c) => chinese([c])))

// The list of characters that have data, as a tiny module the UI can import synchronously.
const mod = `// GENERATED by scripts/strokes/build.mjs. Characters that have stroke-order data in public/strokes/<lang>/.
export const STROKE_CHARS = {
  ja: ${JSON.stringify(ja.join(''))},
  zh: ${JSON.stringify(zh.join(''))},
} as const
`
writeFileSync(join(root, 'lib/strokes/chars.ts'), mod)
console.log(`ja: ${ja.length} characters, zh: ${zh.length} characters`)
