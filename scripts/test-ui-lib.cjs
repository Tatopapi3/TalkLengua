#!/usr/bin/env node
// Checks the small UI helpers that have real logic (the correction diff). Run: npm run test:ui
const fs = require('fs'), path = require('path'), ts = require('typescript')
// Loads a TypeScript file with the compiler API; relative and "@/" imports are resolved the same way (lib/diff.ts imports
// the CJK helpers), anything else comes from node_modules.
const cache = new Map()
const resolve = (from, spec) => {
  const base = spec.startsWith('@/') ? path.join(__dirname, '..', spec.slice(2)) : path.resolve(path.dirname(from), spec)
  for (const c of [base + '.ts', base + '.tsx', path.join(base, 'index.ts')]) if (fs.existsSync(c)) return c
  throw new Error(`Cannot resolve ${spec} from ${from}`)
}
const loadFile = file => {
  if (cache.has(file)) return cache.get(file).exports
  const out = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
  const mod = { exports: {} }
  cache.set(file, mod)
  const req = spec => (spec.startsWith('.') || spec.startsWith('@/') ? loadFile(resolve(file, spec)) : require(spec))
  new Function('exports', 'module', 'require', out)(mod.exports, mod, req)
  return mod.exports
}
const loadTs = rel => loadFile(path.join(__dirname, '..', rel))
const { diffSentence } = loadTs('lib/diff.ts')
const { getDayStreak, getLast7Days } = loadTs('lib/progress/stats.ts')
let failed = 0
const eq = (name, got, want) => { const g = JSON.stringify(got), w = JSON.stringify(want); if (g !== w) { failed++; console.error(`FAIL ${name}\n  got  ${g}\n  want ${w}`) } }
const flat = segs => segs.map(w => w.map(s => (s.changed ? `[${s.text}]` : s.text)).join('')).join(' ')

// an added particle inside a word is highlighted as just the added letter
let d = diffSentence('저는 비빔밥 먹고 싶어요', '저는 비빔밥을 먹고 싶어요')
eq('particle original', flat(d.original), '저는 비빔밥 먹고 싶어요')
eq('particle corrected', flat(d.corrected), '저는 비빔밥[을] 먹고 싶어요')
// an inserted word
d = diffSentence('물 주세요', '물 좀 주세요')
eq('insert original', flat(d.original), '물 주세요')
eq('insert corrected', flat(d.corrected), '물 [좀] 주세요')
// a replaced word keeps the shared prefix and marks the changed tail
d = diffSentence('Eu sou cansado ontem', 'Eu estava cansado ontem')
eq('replace original', flat(d.original), 'Eu [sou] cansado ontem')
eq('replace corrected', flat(d.corrected), 'Eu [estava] cansado ontem')
// accent fix only: one letter highlighted
d = diffSentence('Eu nao sei', 'Eu não sei')
eq('accent original', flat(d.original), 'Eu n[a]o sei')
eq('accent corrected', flat(d.corrected), 'Eu n[ã]o sei')
// identical and empty inputs never throw
eq('same', flat(diffSentence('a b', 'a b').corrected), 'a b')
eq('empty', diffSentence('', '').corrected, [])
// deletion
d = diffSentence('Eu eu quero', 'Eu quero')
eq('delete original', flat(d.original), 'Eu [eu] quero')

// day streak: counts back from today; survives until midnight; a gap resets it
const NOON = new Date(2026, 5, 15, 12).getTime(), D = 86400000
const at = n => ({ timestamp: NOON - n * D })
eq('streak none', getDayStreak([], NOON), 0)
eq('streak today only', getDayStreak([at(0)], NOON), 1)
eq('streak three days', getDayStreak([at(0), at(1), at(2), at(2)], NOON), 3)
eq('streak alive until midnight', getDayStreak([at(1), at(2)], NOON), 2)
eq('streak broken by a gap', getDayStreak([at(0), at(2), at(3)], NOON), 1)
eq('streak lapsed', getDayStreak([at(2), at(3)], NOON), 0)
const week = getLast7Days([at(0), at(0), at(1), at(6), at(9)], NOON)
eq('week counts', week.map(w => w.count), [1, 0, 0, 0, 0, 1, 2])
eq('week today flag', week.map(w => w.today), [false, false, false, false, false, false, true])
if (failed) { console.error(`${failed} UI helper check(s) failed`); process.exit(1) }
console.log('UI helpers OK: correction diff, day streak, weekly activity')
