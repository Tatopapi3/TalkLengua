// Course content (sounds modules, grammar units, pronunciation quests) for the second-tier languages is authored as
// plain text and parsed here into the same typed structures Korean and Portuguese use. Plain text keeps a few hundred
// lines per language easy to read and diff, and lets a native speaker review it without reading TypeScript.
//
// SOUNDS  (parseSoundLessons)
//   # suffix | emoji | title | description          starts a module (id = `${lang}-sounds-${suffix}`)
//   intro: one paragraph shown above the entries
//   spelling | respelling | example | English | note (optional)
//   ## quiz
//   mc | topic | prompt | CORRECT | wrong | wrong | wrong
//   mca | topic | prompt | audio text | CORRECT | wrong | wrong | wrong      (speaker button reads the audio text)
//
//   Script modules (Japanese kana and kanji, Mandarin hanzi) add, after the intro:
//   chartype: kana | kanji | hanzi
//   ## characters
//   character | romaji or pinyin | example word | example reading | example meaning | note (optional)
//   (stroke-order data is attached automatically when public/strokes has the character)
//
// GRAMMAR (parseGrammarUnits)
//   # level | title | subtitle                       starts a unit (id = `${lang}-g-${nn}`)
//   ## explanation                                   (free text, one or more lines)
//   ## examples                                      (target | English [| romaji or pinyin], one per line)
//   ## lesson | title                                (free text; a unit has one or more lessons)
//   ## quiz                                          (belongs to the lesson above)
//   mc | topic | prompt | CORRECT | wrong | wrong | wrong
//   fill | topic | sentence with ___ | answer
//   reorder | topic | scrambled / words | answer sentence (lower case, no punctuation)
//
// QUESTS (parseQuests)
//   # id | emoji | title | description | xp
//   word | respelling | English | tip
//
// In a multiple-choice line the FIRST option is the correct one; the parser shuffles the options deterministically
// (by question id) so the right answer is not always first on screen. Keep respellings in the app's convention.
import type { CEFRLevel, GrammarUnit, Lesson, LanguageCode, PronunciationQuestN, QuizQuestion, SoundLesson } from '@/types'
import { hashSeed, mulberry32, shuffled } from '@/lib/practice/rng'
import { hasStrokes } from '@/lib/strokes'

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2']
const fields = (line: string) => line.split(' | ').map(f => f.trim())
const rows = (block: string) => block.split('\n').map(l => l.replace(/\s+$/, '')).filter(l => l.trim() && !l.trim().startsWith('//'))

function lvl(v: string, where: string): CEFRLevel {
  if (!LEVELS.includes(v as CEFRLevel)) throw new Error(`${where}: bad level "${v}"`)
  return v as CEFRLevel
}

const LANG_NAME: Record<string, string> = { es: 'Spanish', fr: 'French', de: 'German', it: 'Italian', pt: 'Portuguese', ko: 'Korean', ja: 'Japanese', zh: 'Chinese' }

function parseQuestion(lang: string, id: string, line: string, level: CEFRLevel): QuizQuestion {
  const f = fields(line)
  const kind = f[0]
  const where = `${id}: "${line.slice(0, 70)}"`
  if (kind === 'mc') {
    if (f.length < 6) throw new Error(`${where}: mc needs topic, prompt, correct and 2+ wrong options`)
    const [, topic, prompt, correct, ...wrong] = f
    return { id, type: 'multiple_choice', prompt, audio: '', options: shuffled([correct, ...wrong], mulberry32(hashSeed(id))), correctAnswer: correct, grammarTopic: topic, level }
  }
  if (kind === 'mca') {
    if (f.length < 7) throw new Error(`${where}: mca needs topic, prompt, audio, correct and 2+ wrong options`)
    const [, topic, prompt, audio, correct, ...wrong] = f
    return { id, type: 'multiple_choice', prompt, audio, options: shuffled([correct, ...wrong], mulberry32(hashSeed(id))), correctAnswer: correct, grammarTopic: topic, level }
  }
  if (kind === 'fill') {
    if (f.length !== 4) throw new Error(`${where}: fill needs topic, prompt, answer`)
    return { id, type: 'fill_blank', prompt: f[2], audio: '', correctAnswer: f[3], grammarTopic: f[1], level }
  }
  if (kind === 'reorder') {
    if (f.length !== 4) throw new Error(`${where}: reorder needs topic, scrambled words, answer`)
    return { id, type: 'sentence_reorder', prompt: `Arrange into a correct ${LANG_NAME[lang] ?? 'target-language'} sentence: ${f[2]}`, audio: '', correctAnswer: f[3], grammarTopic: f[1], level }
  }
  throw new Error(`${where}: unknown question kind "${kind}"`)
}

/** Split a block into sections starting at lines that begin with `prefix`. */
export function parseSoundLessons(lang: string, text: string): SoundLesson[] {
  const out: SoundLesson[] = []
  let cur: SoundLesson | null = null
  let inQuiz = false
  let inChars = false
  let charType: 'kana' | 'kanji' | 'hanzi' = 'kana'
  for (const line of rows(text)) {
    if (line.startsWith('# ')) {
      inChars = false
      const [suffix, emoji, title, description] = fields(line.slice(2))
      if (!suffix || !emoji || !title || !description) throw new Error(`${lang}: bad sounds header "${line}"`)
      cur = { id: `${lang}-sounds-${suffix}`, title, description, emoji, entries: [], quiz: [] }
      out.push(cur)
      inQuiz = false
      continue
    }
    if (!cur) throw new Error(`${lang}: sounds line before a header: "${line}"`)
    if (line.startsWith('intro:')) { cur.intro = line.slice(6).trim(); continue }
    if (line.startsWith('chartype:')) {
      const t = line.slice(9).trim()
      if (t !== 'kana' && t !== 'kanji' && t !== 'hanzi') throw new Error(`${cur.id}: bad chartype "${t}"`)
      charType = t
      continue
    }
    if (line.trim() === '## characters') { inChars = true; cur.characters = []; continue }
    if (line.trim() === '## quiz') { inQuiz = true; inChars = false; continue }
    if (inChars && !inQuiz) {
      const f = fields(line)
      if (f.length < 5 || f.length > 6) throw new Error(`${lang} ${cur.id}: character needs 5-6 fields: "${line}"`)
      cur.characters!.push({
        character: f[0], romanization: f[1], type: charType, example: f[2], exampleReading: f[3], exampleEnglish: f[4],
        ...(f[5] ? { note: f[5] } : {}), ...(hasStrokes(lang, f[0]) ? { strokes: true } : {}),
      })
      continue
    }
    if (inQuiz) {
      const n = cur.quiz.length + 1
      cur.quiz.push(parseQuestion(lang, `${cur.id.replace('-sounds-', '-sq-')}-${n}`, line.trim(), 'A1'))
    } else {
      const f = fields(line)
      if (f.length < 4 || f.length > 5) throw new Error(`${lang} ${cur.id}: entry needs 4-5 fields: "${line}"`)
      cur.entries!.push({ spelling: f[0], respelling: f[1], example: f[2], exampleEnglish: f[3], ...(f[4] ? { note: f[4] } : {}) })
    }
  }
  return out
}

export function parseGrammarUnits(lang: string, text: string): GrammarUnit[] {
  const units: GrammarUnit[] = []
  let u: GrammarUnit | null = null
  let lesson: Lesson | null = null
  let section: 'explanation' | 'examples' | 'lesson' | 'quiz' | null = null
  const expl: string[] = []
  const content: string[] = []
  const flushLesson = () => { if (lesson) lesson.content = content.splice(0).join('\n').trim() }
  const flushUnit = () => { if (u) u.explanation = expl.splice(0).join('\n').trim() }
  for (const raw of rows(text)) {
    const line = raw.trimEnd()
    if (line.startsWith('# ')) {
      flushLesson(); flushUnit()
      const [level, title, subtitle] = fields(line.slice(2))
      if (!level || !title || !subtitle) throw new Error(`${lang}: bad unit header "${line}"`)
      const n = units.length + 1
      u = { id: `${lang}-g-${String(n).padStart(2, '0')}`, language: lang as LanguageCode, level: lvl(level, `unit ${n}`), order: n, title, subtitle, explanation: '', examples: [], lessons: [] }
      units.push(u); lesson = null; section = null
      continue
    }
    if (!u) throw new Error(`${lang}: line before a unit header: "${line}"`)
    if (line === '## explanation') { section = 'explanation'; continue }
    if (line === '## examples') { section = 'examples'; continue }
    if (line.startsWith('## lesson')) {
      flushLesson()
      const title = fields(line.slice(3))[1]
      if (!title) throw new Error(`${lang} ${u.id}: lesson needs a title`)
      const m = u.lessons.length + 1
      lesson = { id: `${u.id}-l-${String(m).padStart(2, '0')}`, unitId: u.id, order: m, title, content: '', quiz: [] }
      u.lessons.push(lesson); section = 'lesson'
      continue
    }
    if (line === '## quiz') { if (!lesson) throw new Error(`${lang} ${u.id}: quiz before a lesson`); section = 'quiz'; continue }
    if (section === 'explanation') expl.push(line)
    else if (section === 'examples') {
      const f = fields(line)
      if (f.length < 2 || f.length > 3) throw new Error(`${lang} ${u.id}: example needs "target | English" (optionally "| reading"): "${line}"`)
      u.examples.push({ target: f[0], english: f[1], ...(f[2] ? { reading: f[2] } : {}) })
    } else if (section === 'lesson') content.push(line)
    else if (section === 'quiz' && lesson) {
      const unitNo = u.id.split('-').pop()
      const q = parseQuestion(lang, `${lang}-q-${unitNo}-${u.lessons.reduce((a, l) => a + l.quiz.length, 0) + 1}`, line.trim(), u.level)
      lesson.quiz.push(q)
    } else throw new Error(`${lang} ${u.id}: stray line "${line}"`)
  }
  flushLesson(); flushUnit()
  return units
}

export function parseQuests(lang: string, text: string): PronunciationQuestN[] {
  const out: PronunciationQuestN[] = []
  let cur: PronunciationQuestN | null = null
  for (const line of rows(text)) {
    if (line.startsWith('# ')) {
      const [id, emoji, title, description, xp] = fields(line.slice(2))
      if (!id || !emoji || !title || !description || !xp) throw new Error(`${lang}: bad quest header "${line}"`)
      cur = { id: `${lang}-${id}`, title, emoji, description, xp: Number(xp), words: [] }
      out.push(cur)
      continue
    }
    if (!cur) throw new Error(`${lang}: quest word before a header: "${line}"`)
    const f = fields(line)
    if (f.length < 3 || f.length > 4) throw new Error(`${lang} ${cur.id}: word needs 3-4 fields: "${line}"`)
    cur.words.push({ target: f[0], respelling: f[1], english: f[2], ...(f[3] ? { tip: f[3] } : {}) })
  }
  return out
}
