import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { COURSE_LIST, getCourse, courseQuestions } from '@/content/courses'
import { getPractice } from '@/content/practice'
import { LANGUAGES, MORE_LANGUAGES, PRIMARY_LANGUAGES } from '@/content/languages'
import { parseGrammarUnits, parseQuests, parseSoundLessons } from '@/content/courseParser'
import { FEATURED_LANGS, LANG_META, MORE_LANGS, PLAYABLE_LANGS, isPlayable, langAttr, langTag } from '@/lib/lang'
import { LATIN_PROMPTS } from '@/lib/prompts'
import { checkAnswer } from '@/lib/quiz/engine'
import { gradeTyped, stripAccents } from '@/lib/practice/match'

const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf8')

describe('language registry', () => {
  it('Korean and Portuguese stay first; the others are second tier', () => {
    expect(PLAYABLE_LANGS.slice(0, 2)).toEqual(['ko', 'pt'])
    expect(FEATURED_LANGS).toEqual(['ko', 'pt'])
    expect([...MORE_LANGS].sort()).toEqual(['de', 'es', 'fr', 'it', 'ja', 'zh'])
    expect(PRIMARY_LANGUAGES.map(l => l.code)).toEqual(['ko', 'pt'])
    expect(MORE_LANGUAGES.map(l => l.code).sort()).toEqual(['de', 'es', 'fr', 'it', 'ja', 'zh'])
  })
  it('every playable language has a course, practice content, a conversation partner and an accent', () => {
    for (const code of PLAYABLE_LANGS) {
      expect(getCourse(code), code).toBeTruthy()
      expect(getPractice(code), code).toBeTruthy()
      expect(LANGUAGES.find(l => l.code === code)?.hasConversationPartner, code).toBe(true)
      expect(css, code).toContain(`[data-lang="${code}"]`)
      expect(isPlayable(code)).toBe(true)
    }
    expect(COURSE_LIST.map(c => c.code)).toEqual([...PLAYABLE_LANGS])
  })
  it('regional language tags are used for lang attributes, speech and recognition', () => {
    expect(langTag('pt')).toBe('pt-BR')
    expect(langTag('es')).toBe('es-MX')
    expect(langTag('fr')).toBe('fr-FR')
    expect(langAttr('de')).toBe('de-DE')
    expect(LANG_META.it.tag).toBe('it-IT')
    expect(langTag('ru')).toBe('ru')
    expect(isPlayable('ru')).toBe(false)
  })
  it('the AI prompt facts cover es, fr, de, it and give three registers each', () => {
    for (const code of MORE_LANGS.filter(c => c !== 'ja' && c !== 'zh')) {
      const f = LATIN_PROMPTS[code]
      expect(f, code).toBeTruthy()
      expect(Object.keys(f.registers).sort()).toEqual(['casual', 'formal', 'polite'])
      expect(f.soundTips.length).toBeGreaterThan(20)
    }
  })
})

describe('second-tier courses', () => {
  for (const code of MORE_LANGS) {
    const course = getCourse(code)!
    it(`${code}: parity with Portuguese (modules, 10 units, quests) at A1`, () => {
      expect(course.soundLessons.length).toBeGreaterThanOrEqual(4)
      expect(course.grammarUnits).toHaveLength(10)
      expect(course.pronunciationQuests.length).toBeGreaterThanOrEqual(6)
      expect(new Set(course.grammarUnits.map(u => u.level))).toEqual(new Set(['A1']))
      expect(courseQuestions(course).length).toBeGreaterThanOrEqual(60)
    })
    it(`${code}: practice content meets the Phase 1 bar`, () => {
      const p = getPractice(code)!
      expect(p.decks.length).toBeGreaterThanOrEqual(12)
      expect(p.decks.flatMap(d => d.cards).length).toBeGreaterThanOrEqual(240)
      expect(p.listening).toHaveLength(38)
      expect(p.dialogues).toHaveLength(6)
    })
    it(`${code}: multiple-choice answers are not always in the first position`, () => {
      const mcs = courseQuestions(course).filter(q => q.type === 'multiple_choice')
      const firsts = mcs.filter(q => q.options![0] === q.correctAnswer).length
      expect(firsts / mcs.length).toBeLessThan(0.6)
      for (const q of mcs) expect(q.options, q.id).toContain(q.correctAnswer)
    })
    it(`${code}: question ids are namespaced to the language`, () => {
      for (const q of courseQuestions(course)) expect(q.id.startsWith(`${code}-`), q.id).toBe(true)
    })
  }
})

describe('course text parser', () => {
  it('builds grammar units with stable ids and shuffles options deterministically', () => {
    const text = `
# A1 | Title | Subtitle
## explanation
Line one.
Line two.
## examples
Hola | Hello
## lesson | First lesson
Body text.
## quiz
mc | Topic | Pick one | right | w1 | w2 | w3
fill | Topic | Yo ___ Ana. | soy
reorder | Topic | b / a | a b
`
    const a = parseGrammarUnits('es', text)
    const b = parseGrammarUnits('es', text)
    expect(a).toEqual(b)
    expect(a[0].id).toBe('es-g-01')
    expect(a[0].lessons[0].id).toBe('es-g-01-l-01')
    expect(a[0].explanation).toBe('Line one.\nLine two.')
    expect(a[0].examples).toEqual([{ target: 'Hola', english: 'Hello' }])
    const [mc, fill, reorder] = a[0].lessons[0].quiz
    expect(mc.options).toHaveLength(4)
    expect(mc.options).toContain('right')
    expect(mc.correctAnswer).toBe('right')
    expect(fill.type).toBe('fill_blank')
    expect(reorder.prompt).toBe('Arrange into a correct Spanish sentence: b / a')
  })
  it('rejects malformed lines instead of guessing', () => {
    expect(() => parseGrammarUnits('es', '# A1 | T | S\n## quiz\nmc | t | p | a')).toThrow(/before a lesson/)
    expect(() => parseGrammarUnits('es', '# X9 | T | S')).toThrow(/bad level/)
    expect(() => parseSoundLessons('es', 'orphan | a | b | c')).toThrow(/before a header/)
    expect(() => parseSoundLessons('es', '# v | 🔤 | T | D\nonly | two')).toThrow(/4-5 fields/)
    expect(() => parseQuests('es', '# q | 🔤 | T | D | 50\nword | only')).toThrow(/3-4 fields/)
  })
  it('sound modules and quests get namespaced ids', () => {
    const s = parseSoundLessons('fr', '# vowels | 🔤 | Vowels | Desc\nintro: Hi.\né | ay-TAY | été | summer | note\n## quiz\nmca | t | p | été | right | w | x')
    expect(s[0].id).toBe('fr-sounds-vowels')
    expect(s[0].intro).toBe('Hi.')
    expect(s[0].quiz[0].id).toBe('fr-sq-vowels-1')
    expect(s[0].quiz[0].audio).toBe('été')
    expect(parseQuests('de', '# vowels | 🔤 | T | D | 50\nVater | FAH-ter | Father')[0].id).toBe('de-vowels')
  })
})

describe('typed answers in the new languages', () => {
  it('curly apostrophes count as straight ones (phone keyboards)', () => {
    expect(checkAnswer({ id: 'x', type: 'fill_blank', prompt: '', correctAnswer: "j'aime le café", grammarTopic: '', level: 'A1' }, 'J’aime le café')).toBe(true)
  })
  it('ß and œ match their spelled-out forms when accents are forgiven', () => {
    expect(stripAccents('Straße')).toBe('Strasse')
    expect(stripAccents('œuf')).toBe('oeuf')
    expect(gradeTyped('Strasse', 'Straße', 'SHTRAH-seh', 'de')).toMatchObject({ correct: true, accentOnly: true })
    expect(gradeTyped('Strasse', 'Straße', 'SHTRAH-seh', 'de', { ignoreAccents: false })).toMatchObject({ correct: false })
    expect(gradeTyped('el nino', 'el niño', 'x', 'es')).toMatchObject({ correct: true, accentOnly: true })
    expect(gradeTyped('ubung', 'Übung', 'x', 'de')).toMatchObject({ correct: true })
    expect(gradeTyped('Bruder', 'Brüder', 'x', 'de')).toMatchObject({ correct: true, accentOnly: true })
  })
  it('French and Italian contractions survive normalisation', () => {
    expect(gradeTyped("l'ami", "l'ami", 'x', 'fr').correct).toBe(true)
    expect(gradeTyped('un’amica', "un'amica", 'x', 'it').correct).toBe(true)
  })
})
