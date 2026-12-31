#!/usr/bin/env node
// Structural check of ALL course content (Korean and Portuguese). Run: npm run test:content
// It loads the real TypeScript content files with the compiler API (no extra dependencies) and fails on:
// duplicate ids, quizzes whose answer is not among the options, reorder answers that do not use exactly the
// prompt's words, empty fields, and counts that disagree with the *_META objects.
const fs = require('fs')
const path = require('path')
const ts = require('typescript')

const root = path.join(__dirname, '..')
const cache = new Map()

function resolveFile(from, spec) {
  const base = spec.startsWith('@/') ? path.join(root, spec.slice(2)) : path.resolve(path.dirname(from), spec)
  for (const c of [base + '.ts', base + '.tsx', path.join(base, 'index.ts')]) if (fs.existsSync(c)) return c
  throw new Error(`Cannot resolve ${spec} from ${from}`)
}

function load(file) {
  if (cache.has(file)) return cache.get(file).exports
  const src = fs.readFileSync(file, 'utf8')
  const out = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText
  const mod = { exports: {} }
  cache.set(file, mod)
  const req = spec => (spec.startsWith('.') || spec.startsWith('@/') ? load(resolveFile(file, spec)) : require(spec))
  new Function('exports', 'require', 'module', '__filename', out)(mod.exports, req, mod, file)
  return mod.exports
}

const errors = []
const fail = (msg) => errors.push(msg)
const norm = (s) => s.toLowerCase().replace(/[.,!?¿¡]/g, '').trim().split(/\s+/).filter(Boolean)

const { COURSE_LIST } = load(path.join(root, 'content/courses.ts'))
const { KOREAN_META } = load(path.join(root, 'content/korean/index.ts'))
const { PORTUGUESE_META } = load(path.join(root, 'content/portuguese/index.ts'))
const { LANGUAGES } = load(path.join(root, 'content/languages.ts'))

const LEVELS = ['A1', 'A2', 'B1', 'B2']
const seen = new Set()
const unique = (id, where) => { if (!id) fail(`${where}: empty id`); else if (seen.has(id)) fail(`${where}: duplicate id "${id}"`); seen.add(id) }
const text = (v, where) => { if (typeof v !== 'string' || !v.trim()) fail(`${where}: empty text`) }

function checkQuestion(q, where, lang) {
  unique(q.id, where)
  text(q.prompt, `${where} prompt`)
  text(q.correctAnswer, `${where} correctAnswer`)
  text(q.grammarTopic, `${where} grammarTopic`)
  if (!['multiple_choice', 'fill_blank', 'sentence_reorder', 'script_id'].includes(q.type)) fail(`${where}: bad type ${q.type}`)
  if (q.type === 'multiple_choice' || q.type === 'script_id') {
    if (!Array.isArray(q.options) || q.options.length < 2) return fail(`${where}: needs options`)
    if (!q.options.includes(q.correctAnswer)) fail(`${where}: correctAnswer "${q.correctAnswer}" is not among the options`)
    if (new Set(q.options).size !== q.options.length) fail(`${where}: duplicate options`)
    if (q.options.some((o) => !o || !o.trim())) fail(`${where}: empty option`)
  } else if (q.options) fail(`${where}: only multiple choice has options`)
  if (q.type === 'fill_blank' && !q.prompt.includes('___')) fail(`${where}: fill_blank prompt has no ___`)
  if (q.type === 'sentence_reorder') {
    const i = q.prompt.lastIndexOf(':')
    const given = i >= 0 ? q.prompt.slice(i + 1).split('/').map((w) => w.trim().toLowerCase()).filter(Boolean).sort() : []
    const answer = norm(q.correctAnswer).sort()
    if (JSON.stringify(given) !== JSON.stringify(answer)) fail(`${where}: reorder words ${JSON.stringify(given)} do not match the answer ${JSON.stringify(answer)}`)
  }
  if (lang !== 'ko' && q.level !== 'A1' && q.level !== 'A2') fail(`${where}: unexpected level ${q.level}`)
}

for (const course of COURSE_LIST) {
  const L = course.code
  if (!LANGUAGES.find((l) => l.code === L)) fail(`${L}: missing from the language registry`)
  if (!course.soundLessons.length || !course.grammarUnits.length || course.pronunciationQuests.length < 5) fail(`${L}: course is too thin`)

  for (const s of course.soundLessons) {
    const w = `${L} sound ${s.id}`
    unique(s.id, w); text(s.title, `${w} title`); text(s.description, `${w} description`)
    if (!s.quiz.length) fail(`${w}: no quiz`)
    if (!(s.characters && s.characters.length) && !s.syllableExamples && !(s.entries && s.entries.length)) fail(`${w}: nothing to learn (no characters, syllables or entries)`)
    for (const e of s.entries || []) for (const k of ['spelling', 'respelling', 'example', 'exampleEnglish']) text(e[k], `${w} entry ${e.spelling} ${k}`)
    s.quiz.forEach((q, i) => checkQuestion(q, `${w} q${i + 1}`, L))
  }

  course.grammarUnits.forEach((u, ui) => {
    const w = `${L} unit ${u.id}`
    unique(u.id, w)
    if (u.language !== L) fail(`${w}: language is ${u.language}`)
    if (u.order !== ui + 1) fail(`${w}: order ${u.order} should be ${ui + 1}`)
    for (const k of ['title', 'subtitle', 'explanation']) text(u[k], `${w} ${k}`)
    if (u.examples.length < 3) fail(`${w}: needs 3+ examples`)
    u.examples.forEach((e, i) => { text(e.target, `${w} example ${i + 1} target`); text(e.english, `${w} example ${i + 1} english`) })
    if (!u.lessons.length) fail(`${w}: no lessons`)
    let n = 0
    for (const l of u.lessons) {
      unique(l.id, `${w} lesson`)
      if (l.unitId !== u.id) fail(`${w}: lesson ${l.id} has unitId ${l.unitId}`)
      text(l.title, `${w} lesson title`); text(l.content, `${w} lesson content`)
      l.quiz.forEach((q, i) => { n++; checkQuestion(q, `${w} ${l.id} q${i + 1}`, L) })
    }
    if (n < 2) fail(`${w}: needs 2+ quiz questions`)
    const types = new Set(u.lessons.flatMap((l) => l.quiz.map((q) => q.type)))
    // Japanese and Mandarin quizzes are multiple choice only on purpose (nobody should need a Japanese or Chinese keyboard).
    if (types.size < 2 && L !== 'ja' && L !== 'zh') fail(`${w}: quizzes should mix at least two question types`)
    if ((L === 'ja' || L === 'zh') && [...types].some((t) => t !== 'multiple_choice')) fail(`${w}: ${L} quizzes must be multiple choice only`)
    // levels must never get easier as the units go on (an honest A1 -> A2 progression)
    const prev = course.grammarUnits[ui - 1]
    if (prev && LEVELS.indexOf(u.level) < LEVELS.indexOf(prev.level)) fail(`${w}: level ${u.level} comes after ${prev.level}`)
  })

  course.pronunciationQuests.forEach((q) => {
    const w = `${L} quest ${q.id}`
    unique(`${L}:${q.id}`, w)
    for (const k of ['title', 'emoji', 'description']) text(q[k], `${w} ${k}`)
    if (!(q.xp > 0)) fail(`${w}: xp`)
    if (q.words.length < 5) fail(`${w}: needs 5+ words`)
    q.words.forEach((x, i) => { for (const k of ['target', 'respelling', 'english']) text(x[k], `${w} word ${i + 1} ${k}`) })
  })
}

// counts in the META objects must match what exists
const ko = COURSE_LIST.find((c) => c.code === 'ko')
const pt = COURSE_LIST.find((c) => c.code === 'pt')
if (KOREAN_META.hangulModuleCount !== ko.soundLessons.length) fail(`KOREAN_META.hangulModuleCount mismatch`)
if (KOREAN_META.pronunciationQuestCount !== ko.pronunciationQuests.length) fail(`KOREAN_META.pronunciationQuestCount mismatch`)
// the CEFR range advertised on the course page (languages.ts) and in each META must be EXACTLY the levels the units teach
for (const [code, course, meta] of [['ko', ko, KOREAN_META], ['pt', pt, PORTUGUESE_META]]) {
  const lang = LANGUAGES.find((l) => l.code === code)
  const taught = LEVELS.filter((l) => course.grammarUnits.some((u) => u.level === l))
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i])
  if (!same([...lang.cefr], taught)) fail(`${code}: languages.ts advertises ${lang.cefr.join('-')} but the units teach ${taught.join('-')}`)
  if (!same([...meta.cefr], taught)) fail(`${code}: META advertises ${meta.cefr.join('-')} but the units teach ${taught.join('-')}`)
}
if (KOREAN_META.grammarUnitCount !== ko.grammarUnits.length) fail(`KOREAN_META.grammarUnitCount ${KOREAN_META.grammarUnitCount} != ${ko.grammarUnits.length}`)
if (PORTUGUESE_META.grammarUnitCount !== pt.grammarUnits.length) fail(`PORTUGUESE_META.grammarUnitCount mismatch`)
if (PORTUGUESE_META.soundModuleCount !== pt.soundLessons.length) fail(`PORTUGUESE_META.soundModuleCount mismatch`)
if (PORTUGUESE_META.pronunciationQuestCount !== pt.pronunciationQuests.length) fail(`PORTUGUESE_META.pronunciationQuestCount mismatch`)

// Second-tier languages (es, fr, de, it): META counts and advertised levels must match the content exactly,
// and every playable language needs a registry entry (lib/lang.ts) and an accent colour (app/globals.css).
const { LANG_META, PLAYABLE_LANGS } = load(path.join(root, 'lib/lang.ts'))
const css = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf8')
const SECOND_TIER = [['es', 'spanish', 'SPANISH_META'], ['fr', 'french', 'FRENCH_META'], ['de', 'german', 'GERMAN_META'], ['it', 'italian', 'ITALIAN_META'], ['ja', 'japanese', 'JAPANESE_META'], ['zh', 'chinese', 'CHINESE_META']]
for (const [code, dir, name] of SECOND_TIER) {
  const course = COURSE_LIST.find((c) => c.code === code)
  if (!course) { fail(`${code}: no course registered`); continue }
  const meta = load(path.join(root, `content/${dir}/index.ts`))[name]
  const lang = LANGUAGES.find((l) => l.code === code)
  const taught = LEVELS.filter((l) => course.grammarUnits.some((u) => u.level === l))
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i])
  if (!same([...meta.cefr], taught)) fail(`${code}: META advertises ${meta.cefr.join('-')} but the units teach ${taught.join('-')}`)
  if (!same([...lang.cefr], taught)) fail(`${code}: languages.ts advertises ${lang.cefr.join('-')} but the units teach ${taught.join('-')}`)
  if (meta.grammarUnitCount !== course.grammarUnits.length) fail(`${name}.grammarUnitCount mismatch`)
  if (meta.soundModuleCount !== course.soundLessons.length) fail(`${name}.soundModuleCount mismatch`)
  if (meta.pronunciationQuestCount !== course.pronunciationQuests.length) fail(`${name}.pronunciationQuestCount mismatch`)
  if (course.grammarUnits.length < 10) fail(`${code}: needs 10+ grammar units`)
  if (course.soundLessons.length < (code === 'ja' || code === 'zh' ? 6 : 4)) fail(`${code}: needs ${code === 'ja' || code === 'zh' ? 6 : 4}+ sound modules`)
  if (course.pronunciationQuests.length < 6) fail(`${code}: needs 6+ pronunciation quests`)
  if (!lang.hasConversationPartner) fail(`${code}: hasConversationPartner should be true`)
}
for (const code of PLAYABLE_LANGS) {
  if (!LANG_META[code]) fail(`${code}: missing from lib/lang.ts`)
  if (!COURSE_LIST.find((c) => c.code === code)) fail(`${code}: playable but has no course`)
  for (const token of ['--' + code + ':', '--' + code + '-2:', '--' + code + '-solid:', '--' + code + '-soft:', '--' + code + '-line:']) {
    if (!css.includes(token)) fail(`${code}: accent token ${token} missing from app/globals.css`)
  }
  if (!css.includes(`[data-lang="${code}"]`)) fail(`${code}: no [data-lang="${code}"] accent rule in app/globals.css`)
}

// ── Script modules and stroke-order data (Japanese and Mandarin) ──
{
  const { STROKE_CHARS } = load(path.join(root, 'lib/strokes/chars.ts'))
  const { hexOf } = load(path.join(root, 'lib/strokes/index.ts'))
  for (const L of ['ja', 'zh']) {
    const course = COURSE_LIST.find((c) => c.code === L)
    const seenChars = new Set()
    for (const m of course.soundLessons) {
      const w = `${L} module ${m.id}`
      if (m.characters) {
        if (m.characters.length < 10) fail(`${w}: a script module needs 10+ characters`)
        for (const c of m.characters) {
          const cw = `${w} ${c.character}`
          for (const k of ['character', 'romanization', 'example', 'exampleReading', 'exampleEnglish']) text(c[k], `${cw} ${k}`)
          if (seenChars.has(c.character)) fail(`${cw}: character appears in two modules`)
          seenChars.add(c.character)
          if ((c.type === 'kanji' || c.type === 'hanzi') && !c.note) fail(`${cw}: kanji/hanzi rows need the meaning as the note`)
          if (c.strokes !== STROKE_CHARS[L].includes(c.character) && c.strokes !== undefined) fail(`${cw}: strokes flag disagrees with lib/strokes/chars.ts`)
        }
      }
      for (const q of m.quiz) {
        if (q.type !== 'multiple_choice') fail(`${w}: quiz must be multiple choice`)
        const opts = q.options ?? []
        if (opts.length < 3) fail(`${w} ${q.id}: needs 3+ options`)
        if (new Set(opts).size !== opts.length) fail(`${w} ${q.id}: duplicate options`)
        if (!opts.includes(q.correctAnswer)) fail(`${w} ${q.id}: answer is not among the options`)
      }
    }
    // every stroke file exists, parses, and is for the right character
    for (const ch of Array.from(STROKE_CHARS[L])) {
      const f = path.join(root, 'public/strokes', L, hexOf(ch) + '.json')
      if (!fs.existsSync(f)) { fail(`${L}: stroke file missing for ${ch} (${f})`); continue }
      const j = JSON.parse(fs.readFileSync(f, 'utf8'))
      if (j.c !== ch || !Array.isArray(j.s) || !j.s.length || j.s.some((st) => !Array.isArray(st) || st.length < 4 || st.length % 2)) fail(`${L}: bad stroke data for ${ch}`)
    }
    // every character the course shows with strokes has data, and the hub's characters are introduced somewhere
    for (const ch of Array.from(STROKE_CHARS[L])) if (L === 'zh' && !seenChars.has(ch)) fail(`zh: ${ch} has stroke data but is not in a hanzi module`)
  }
  for (const f of ['ARPHICPL.TXT', 'KANJIVG-COPYING.txt']) if (!fs.existsSync(path.join(root, 'public/strokes/licenses', f))) fail(`licence file public/strokes/licenses/${f} is missing`)
  if (!fs.existsSync(path.join(root, 'public/strokes/CREDITS.md'))) fail('public/strokes/CREDITS.md is missing')
}

// ── Practice content: vocabulary decks, listening items, dialogues (content/practice.ts) ──
const { PRACTICE } = load(path.join(root, 'content/practice.ts'))
const { dialogueTokens } = load(path.join(root, 'content/practiceParser.ts'))
const HANGUL = /[가-힣]/
const stats = {}
for (const course of COURSE_LIST) {
  const L = course.code
  const p = PRACTICE[L]
  if (!p) { fail(`${L}: no practice content registered in content/practice.ts`); continue }
  const isKo = L === 'ko'
  const isCjk = L === 'ja' || L === 'zh'
  const JA_SCRIPT = /[\u3040-\u30ff\u4e00-\u9fff]/
  const ZH_SCRIPT = /[\u4e00-\u9fff]/
  const native = (v, where) => {
    if (isKo && !HANGUL.test(v)) fail(`${where}: expected Hangul in "${v}"`)
    if (L === 'ja' && !JA_SCRIPT.test(v)) fail(`${where}: expected kana or kanji in "${v}"`)
    if (L === 'zh' && !ZH_SCRIPT.test(v)) fail(`${where}: expected hanzi in "${v}"`)
    if (isCjk && /\s/.test(v) && !/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー、。！？，：；「」\s]*$/u.test(v)) fail(`${where}: "${v}" mixes latin text and spaces`)
  }
  const romanOk = (v, where) => {
    if (isKo && !/^[a-z' ?!,.\-]+$/.test(v)) fail(`${where}: romanization "${v}" has characters outside a-z, space, hyphen`)
    if (L === 'ja' && !/^[A-Za-zāīūēō' ?!,.\-]+$/.test(v)) fail(`${where}: romaji "${v}" has characters outside a-z, macron vowels, space, apostrophe`)
    if (L === 'zh' && !/^[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ' ?!,.\-…]+$/.test(v)) fail(`${where}: pinyin "${v}" has unexpected characters`)
  }

  if (p.decks.length < 12) fail(`${L}: needs 12+ vocabulary decks, has ${p.decks.length}`)
  const deckIds = new Set()
  let cards = 0
  for (const d of p.decks) {
    const w = `${L} deck ${d.id}`
    if (deckIds.has(d.id)) fail(`${w}: duplicate deck id`)
    deckIds.add(d.id)
    if (d.id === 'due') fail(`${w}: "due" is reserved for the all-due-cards session`)
    for (const k of ['title', 'emoji', 'description']) text(d[k], `${w} ${k}`)
    if (!LEVELS.includes(d.level)) fail(`${w}: bad level`)
    if (d.cards.length < 15 || d.cards.length > 30) fail(`${w}: ${d.cards.length} cards (want 15-30)`)
    const targets = new Set()
    for (const c of d.cards) {
      const cw = `${w} ${c.id}`
      unique(c.id, cw)
      for (const k of ['target', 'respelling', 'english', 'example', 'exampleEnglish']) text(c[k], `${cw} ${k}`)
      if (!c.id.startsWith(`${L}-v-`)) fail(`${cw}: id should start with ${L}-v-`)
      if (targets.has(c.target)) fail(`${cw}: duplicate target "${c.target}" in the deck`)
      targets.add(c.target)
      if (c.example === c.target) fail(`${cw}: example is just the word itself`)
      native(c.target, `${cw} target`); native(c.example, `${cw} example`); romanOk(c.respelling, `${cw} respelling`)
      if (c.respelling.length > 80 || c.target.length > 60) fail(`${cw}: suspiciously long`)
      cards++
    }
  }
  if (cards < 200) fail(`${L}: needs 200+ flashcards, has ${cards}`)

  if (p.listening.length < 30) fail(`${L}: needs 30+ listening items, has ${p.listening.length}`)
  const lTargets = new Set()
  for (const it of p.listening) {
    const w = `${L} listening ${it.id}`
    unique(it.id, w)
    for (const k of ['target', 'respelling', 'english']) text(it[k], `${w} ${k}`)
    if (!LEVELS.includes(it.level)) fail(`${w}: bad level`)
    if (lTargets.has(it.target)) fail(`${w}: duplicate sentence`)
    lTargets.add(it.target)
    native(it.target, `${w} target`); romanOk(it.respelling, `${w} respelling`)
  }
  if (new Set(p.listening.map((i) => i.english)).size < 12) fail(`${L}: listening needs 12+ distinct English meanings so the choices make sense`)

  if (p.dialogues.length < 6) fail(`${L}: needs 6+ dialogues, has ${p.dialogues.length}`)
  for (const d of p.dialogues) {
    const w = `${L} dialogue ${d.id}`
    unique(`${L}:dialogue:${d.id}`, w)
    for (const k of ['title', 'emoji', 'setting']) text(d[k], `${w} ${k}`)
    if (!LEVELS.includes(d.level)) fail(`${w}: bad level`)
    if (d.lines.length < 5) fail(`${w}: needs 5+ lines`)
    if (new Set(d.lines.map((l) => l.speaker)).size < 2) fail(`${w}: needs two speakers`)
    d.lines.forEach((l, i) => { for (const k of ['speaker', 'target', 'respelling', 'english']) text(l[k], `${w} line ${i + 1} ${k}`); native(l.target, `${w} line ${i + 1}`) })
    const tokens = dialogueTokens(d)
    for (const t of tokens) if (!d.glossary[t]) fail(`${w}: no glossary entry for "${t}"`)
    for (const g of Object.keys(d.glossary)) { if (!tokens.includes(g)) fail(`${w}: glossary entry "${g}" is not used in the dialogue`); text(d.glossary[g], `${w} glossary ${g}`) }
    if (d.questions.length !== 3) fail(`${w}: needs exactly 3 comprehension questions, has ${d.questions.length}`)
    for (const q of d.questions) {
      const qw = `${w} ${q.id}`
      unique(`${L}:${q.id}`, qw)
      text(q.prompt, `${qw} prompt`)
      if (q.options.length < 3) fail(`${qw}: needs 3+ options`)
      if (new Set(q.options).size !== q.options.length) fail(`${qw}: duplicate options`)
      if (!q.options.includes(q.correctAnswer)) fail(`${qw}: answer is not among the options`)
      if (q.options.some((o) => !o.trim())) fail(`${qw}: empty option`)
    }
  }
  if (!isKo) {
    const all = [...p.decks.flatMap((d) => d.cards.flatMap((c) => [c.example])), ...p.listening.map((i) => i.target), ...p.dialogues.flatMap((d) => d.lines.map((l) => l.target))]
    for (const t of all) if (/\s[?!:;]/.test(t)) fail(`${L}: "${t}" has a space before punctuation (attach ? and ! to the word)`)
  }
  if (isCjk) {
    for (const it of p.listening) {
      if (!it.tokens || it.tokens.join('') !== it.target) fail(`${L} listening ${it.id}: tokens must join to the target`)
    }
    for (const d of p.dialogues) d.lines.forEach((l, i) => { if (!l.tokens || l.tokens.join('') !== l.target) fail(`${L} dialogue ${d.id} line ${i + 1}: tokens must join to the target`) })
  }
  if (L === 'ja') {
    const KANJI = /[\u4e00-\u9fff]/g
    const taught = new Set(course.soundLessons.flatMap((m) => (m.characters ?? []).filter((c) => c.type === 'kanji').map((c) => c.character)))
    const kana = /^[\u3040-\u309f\u30a0-\u30ffー、。！？\s]+$/
    const checkKanji = (t, where) => { for (const k of t.match(KANJI) ?? []) if (!taught.has(k)) fail(`${where}: kanji ${k} is not one of the ${taught.size} kanji the course teaches`) }
    for (const d of p.decks) for (const c of d.cards) {
      checkKanji(c.target, `ja ${c.id} target`); checkKanji(c.example, `ja ${c.id} example`)
      if (KANJI.test(c.target) && !c.reading) fail(`ja ${c.id}: target has kanji but no kana reading ("kana ; romaji")`)
      KANJI.lastIndex = 0
      if (c.reading && !kana.test(c.reading)) fail(`ja ${c.id}: reading "${c.reading}" must be kana only`)
    }
    for (const it of p.listening) {
      checkKanji(it.target, `ja ${it.id} target`)
      if ((it.target.match(KANJI) ?? []).length && !it.reading) fail(`ja ${it.id}: sentence has kanji but no kana reading`)
      if (it.reading && !kana.test(it.reading)) fail(`ja ${it.id}: reading must be kana only`)
    }
    for (const d of p.dialogues) d.lines.forEach((l, i) => checkKanji(l.target, `ja dialogue ${d.id} line ${i + 1}`))
    for (const u of course.grammarUnits) {
      for (const e of u.examples) checkKanji(e.target, `ja ${u.id} example`)
      for (const l of u.lessons) for (const q of l.quiz) { checkKanji(q.prompt, `ja ${q.id} prompt`); for (const o of q.options ?? []) checkKanji(o, `ja ${q.id} option`) }
    }
  }
  stats[L] = `${p.decks.length} decks / ${cards} cards / ${p.listening.length} listening / ${p.dialogues.length} dialogues`
}

const questions = COURSE_LIST.reduce((n, c) => n + c.soundLessons.reduce((a, s) => a + s.quiz.length, 0) + c.grammarUnits.reduce((a, u) => a + u.lessons.reduce((b, l) => b + l.quiz.length, 0), 0), 0)
if (errors.length) {
  console.error(`Content validation FAILED (${errors.length}):`)
  for (const e of errors) console.error(' -', e)
  process.exit(1)
}
console.log(`Content OK: ${COURSE_LIST.map((c) => `${c.code}: ${c.soundLessons.length} sound modules, ${c.grammarUnits.length} units, ${c.pronunciationQuests.length} quests`).join(' | ')} | ${questions} quiz questions, ${seen.size} unique ids | practice: ${Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(' | ')}`)
