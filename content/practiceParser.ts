// Practice content is authored as plain text (one entry per line, fields separated by " | ") and parsed here into
// typed data. That keeps hundreds of vocabulary cards and dialogue lines easy to review and diff, and lets a native
// speaker check them without reading TypeScript. The validator (scripts/validate-content.cjs) checks the parsed result.
import type { CEFRLevel, Dialogue, DialogueLine, DialogueQuestion, ListeningItem, VocabCard, VocabDeck } from '@/types'
import { glossKey, wordsOf } from '@/lib/practice/match'

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2']
const fields = (line: string) => line.split(' | ').map(f => f.trim())
const lines = (block: string) => block.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'))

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
    const [target, respelling, english, example, exampleEnglish] = f
    const card: VocabCard = { id: `${lang}-v-${current.id}-${String(current.cards.length + 1).padStart(2, '0')}`, target, respelling, english, example, exampleEnglish }
    current.cards.push(card)
  }
  return decks
}

/** Listening items: "level | target | respelling | english". Ids are `${lang}-l-${nn}`. */
export function parseListening(lang: string, text: string): ListeningItem[] {
  return lines(text).map((line, i) => {
    const f = fields(line)
    if (f.length !== 4) throw new Error(`${lang} listening line ${i + 1}: expected 4 fields in "${line}"`)
    return { id: `${lang}-l-${String(i + 1).padStart(2, '0')}`, level: level(f[0], `listening ${i + 1}`), target: f[1], respelling: f[2], english: f[3] }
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
      const dl: DialogueLine = { speaker: f[0], target: f[1], respelling: f[2], english: f[3] }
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
  return [...new Set(d.lines.flatMap(l => wordsOf(l.target).map(glossKey)))]
}
