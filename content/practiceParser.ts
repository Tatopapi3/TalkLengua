// Practice content is authored as plain text (one entry per line, fields separated by " | ") and parsed here into
// typed data. That keeps hundreds of vocabulary cards and dialogue lines easy to review and diff, and lets a native
// speaker check them without reading TypeScript. The validator (scripts/validate-content.cjs) checks the parsed result.
import type { CEFRLevel, Dialogue, DialogueLine, DialogueQuestion, ListeningItem, VocabCard, VocabDeck } from '@/types'
import { glossKey, wordsOf } from '@/lib/practice/match'

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2']
const fields = (line: string) => line.split(' | ').map(f => f.trim())
const lines = (block: string) => block.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'))

/**
 * Japanese and Mandarin have no spaces between words, so the content source writes the sentence WITH spaces between
 * words (that is the segmentation, kept as `tokens`) and the stored `target` has them removed.
 */
const SPACED_AUTHORING = new Set(['ja', 'zh'])
function unspace(lang: string, text: string): { target: string; tokens?: string[] } {
  if (!SPACED_AUTHORING.has(lang)) return { target: text }
  const tokens = text.split(/\s+/).filter(Boolean)
  return { target: tokens.join(''), tokens }
}

/** Japanese respellings are written "kana reading ; romaji" (the reading is accepted as a typed answer). */
function splitReading(lang: string, raw: string): { respelling: string; reading?: string } {
  if (lang !== 'ja' || !raw.includes(' ; ')) return { respelling: raw }
  const i = raw.indexOf(' ; ')
  return { reading: raw.slice(0, i).trim(), respelling: raw.slice(i + 3).trim() }
}

function level(v: string, where: string): CEFRLevel {
  if (!LEVELS.includes(v as CEFRLevel)) throw new Error(`${where}: bad level "${v}"`)
  return v as CEFRLevel
}

/**
 * Decks. Each deck starts with "## id | title | emoji | level | description" and is followed by card lines:
 * "target | respelling | english | example | exampleEnglish". Card ids are `${lang}-v-${deckId}-${nn}`.
 */
export function parseDecks(lang: string, text: string): VocabDeck[] {
  const decks: VocabDeck[] = []
  let current: VocabDeck | null = null
  for (const line of lines(text)) {
    if (line.startsWith('## ')) {
      const [id, title, emoji, lvl, description] = fields(line.slice(3))
      if (!id || !title || !emoji || !lvl || !description) throw new Error(`${lang}: bad deck header "${line}"`)
      current = { id, title, emoji, level: level(lvl, `deck ${id}`), description, cards: [] }
      decks.push(current)
      continue
    }
    if (!current) throw new Error(`${lang}: card before any deck header: "${line}"`)
    const f = fields(line)
    if (f.length !== 5) throw new Error(`${lang} deck ${current.id}: expected 5 fields, got ${f.length} in "${line}"`)
    const [target, rawRespelling, english, example, exampleEnglish] = f
    const { respelling, reading } = splitReading(lang, rawRespelling)
    const card: VocabCard = { id: `${lang}-v-${current.id}-${String(current.cards.length + 1).padStart(2, '0')}`, target, respelling, ...(reading ? { reading } : {}), english, example, exampleEnglish }
    current.cards.push(card)
  }
  return decks
}

/** Listening items: "level | target | respelling | english". Ids are `${lang}-l-${nn}`. */
export function parseListening(lang: string, text: string): ListeningItem[] {
  return lines(text).map((line, i) => {
    const f = fields(line)
    if (f.length !== 4) throw new Error(`${lang} listening line ${i + 1}: expected 4 fields in "${line}"`)
    const { target, tokens } = unspace(lang, f[1])
    const { respelling, reading } = splitReading(lang, f[2])
    return { id: `${lang}-l-${String(i + 1).padStart(2, '0')}`, level: level(f[0], `listening ${i + 1}`), target, respelling, ...(reading ? { reading } : {}), ...(tokens ? { tokens } : {}), english: f[3] }
  })
}

/**
 * Dialogues. A block per dialogue:
 *   @dialogue id | title | emoji | level | setting
 *   Speaker | target | respelling | english          (one line per turn)
 *   @glossary
 *   token = short English gloss
 *   @questions
 *   prompt | correct answer | wrong | wrong | wrong
 */
export function parseDialogues(lang: string, text: string): Dialogue[] {
  const out: Dialogue[] = []
  let cur: Dialogue | null = null
  let section: 'lines' | 'glossary' | 'questions' = 'lines'
  for (const line of lines(text)) {
    if (line.startsWith('@dialogue ')) {
      const [id, title, emoji, lvl, setting] = fields(line.slice('@dialogue '.length))
      if (!id || !title || !emoji || !lvl || !setting) throw new Error(`${lang}: bad dialogue header "${line}"`)
      cur = { id, title, emoji, level: level(lvl, `dialogue ${id}`), setting, lines: [], glossary: {}, questions: [] }
      out.push(cur)
      section = 'lines'
      continue
    }
    if (!cur) throw new Error(`${lang}: line before any @dialogue: "${line}"`)
    if (line === '@glossary') { section = 'glossary'; continue }
    if (line === '@questions') { section = 'questions'; continue }
    if (section === 'lines') {
      const f = fields(line)
      if (f.length !== 4) throw new Error(`${lang} dialogue ${cur.id}: expected 4 fields in "${line}"`)
      const { target, tokens } = unspace(lang, f[1])
      const dl: DialogueLine = { speaker: f[0], target, respelling: splitReading(lang, f[2]).respelling, ...(tokens ? { tokens } : {}), english: f[3] }
      cur.lines.push(dl)
    } else if (section === 'glossary') {
      const i = line.indexOf(' = ')
      if (i < 0) throw new Error(`${lang} dialogue ${cur.id}: glossary line needs " = ": "${line}"`)
      cur.glossary[glossKey(line.slice(0, i))] = line.slice(i + 3).trim()
    } else {
      const f = fields(line)
      if (f.length < 3) throw new Error(`${lang} dialogue ${cur.id}: question needs a prompt, the answer and 1+ wrong options: "${line}"`)
      const q: DialogueQuestion = { id: `${cur.id}-q${cur.questions.length + 1}`, prompt: f[0], correctAnswer: f[1], options: f.slice(1) }
      cur.questions.push(q)
    }
  }
  return out
}

/** Every distinct token in a dialogue's lines (glossary keys). */
export function dialogueTokens(d: Dialogue): string[] {
  return [...new Set(d.lines.flatMap(l => (l.tokens ?? wordsOf(l.target)).map(glossKey)).filter(Boolean))]
}
