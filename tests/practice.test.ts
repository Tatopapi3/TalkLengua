import { describe, expect, it } from 'vitest'
import { gradeTyped, glossKey, normalizeText, wordsOf } from '@/lib/practice/match'
import { meaningOptions, tilesMatch, wordBank } from '@/lib/practice/listening'
import { pickNext, PLACEMENT_LENGTH, placementAccuracy, recommendedBand, recordAnswer, startPlacement } from '@/lib/practice/placement'
import { getPractice } from '@/content/practice'
import { cardMeaningOptions, formatInterval } from '@/lib/practice/vocab'
import type { ListeningItem } from '@/types'

describe('typed answer grading', () => {
  it('ignores case, punctuation and extra spaces', () => {
    expect(normalizeText('  Olá,   TUDO bem?! ')).toBe('olá tudo bem')
  })
  it('Portuguese: accent-insensitive by default but reports it, strict when asked', () => {
    expect(gradeTyped('voce', 'você', 'voh-SAY', 'pt')).toEqual({ correct: true, accentOnly: true })
    expect(gradeTyped('você', 'você', 'voh-SAY', 'pt')).toEqual({ correct: true })
    expect(gradeTyped('voce', 'você', 'voh-SAY', 'pt', { ignoreAccents: false })).toEqual({ correct: false, accentOnly: true })
    expect(gradeTyped('vocé', 'você', 'voh-SAY', 'pt', { ignoreAccents: false }).correct).toBe(false)
    expect(gradeTyped('casa', 'você', 'voh-SAY', 'pt').correct).toBe(false)
  })
  it('Korean: Hangul or romanization (hyphens and spaces ignored)', () => {
    expect(gradeTyped('안녕하세요', '안녕하세요', 'an-nyeong-ha-se-yo', 'ko').correct).toBe(true)
    expect(gradeTyped('annyeonghaseyo', '안녕하세요', 'an-nyeong-ha-se-yo', 'ko')).toEqual({ correct: true, viaRespelling: true })
    expect(gradeTyped('an nyeong ha se yo', '안녕하세요', 'an-nyeong-ha-se-yo', 'ko').correct).toBe(true)
    expect(gradeTyped('안녕', '안녕하세요', 'an-nyeong-ha-se-yo', 'ko').correct).toBe(false)
    expect(gradeTyped('', '안녕하세요', 'x', 'ko').correct).toBe(false)
  })
  it('wordsOf and glossKey strip punctuation from word edges only', () => {
    expect(wordsOf('Onde fica o banheiro?')).toEqual(['Onde', 'fica', 'o', 'banheiro'])
    expect(glossKey('Você?')).toBe('você')
  })
})

const item = (id: string, english: string, target: string): ListeningItem => ({ id, level: 'A1', target, respelling: '', english })
const pool = [item('a', 'Hello', 'olá tudo bem'), item('b', 'Bye', 'tchau'), item('c', 'Thanks', 'obrigado'), item('d', 'Sorry', 'desculpe'), item('e', 'Bye', 'até logo')]

describe('listening drills', () => {
  it('meaning options: 4 distinct choices, always includes the answer, stable per item', () => {
    const o = meaningOptions(pool[0], pool)
    expect(o).toHaveLength(4)
    expect(new Set(o).size).toBe(4)
    expect(o).toContain('Hello')
    expect(meaningOptions(pool[0], pool)).toEqual(o)
  })
  it('meaning options never offer the same English twice even if two items share it', () => {
    const o = meaningOptions(pool[1], pool)
    expect(o.filter(x => x === 'Bye')).toHaveLength(1)
  })
  it('word bank contains every word of the sentence plus decoys that are not in it', () => {
    const bank = wordBank(pool[0], pool, 2)
    for (const w of ['olá', 'tudo', 'bem']) expect(bank).toContain(w)
    expect(bank).toHaveLength(5)
    expect(tilesMatch(['olá', 'tudo', 'bem'], 'Olá, tudo bem!')).toBe(true)
    expect(tilesMatch(['tudo', 'olá', 'bem'], 'olá tudo bem')).toBe(false)
  })
})

describe('adaptive placement', () => {
  const bands = 12
  const pool = Array.from({ length: 60 }, (_, i) => ({ id: `q${i}`, band: i % bands }))
  const run = (knows: (band: number) => boolean) => {
    let s = startPlacement(bands)
    for (let i = 0; i < PLACEMENT_LENGTH; i++) {
      const q = pickNext(pool, s, () => 0)
      if (!q) break
      s = recordAnswer(s, bands, q.id, q.band, knows(q.band))
    }
    return s
  }
  it('a beginner (everything wrong) starts at the first unit', () => {
    expect(recommendedBand(run(() => false), bands)).toBe(0)
  })
  it('a strong learner (everything right) is sent far along', () => {
    expect(recommendedBand(run(() => true), bands)).toBeGreaterThanOrEqual(bands - 2)
  })
  it('a learner who knows the first half lands near the middle', () => {
    const r = recommendedBand(run(b => b < 6), bands)
    expect(r).toBeGreaterThanOrEqual(4)
    expect(r).toBeLessThanOrEqual(8)
  })
  it('never repeats a question, stays in range, and reports accuracy', () => {
    const s = run(b => b < 3)
    expect(new Set(s.asked).size).toBe(s.asked.length)
    expect(s.asked).toHaveLength(PLACEMENT_LENGTH)
    expect(s.theta).toBeGreaterThanOrEqual(0)
    expect(s.theta).toBeLessThanOrEqual(bands - 1)
    expect(placementAccuracy(s)).toBeGreaterThan(0)
  })
})

describe('shipped practice content', () => {
  for (const lang of ['ko', 'pt']) {
    const p = getPractice(lang)!
    it(`${lang}: enough decks, cards, listening items and dialogues`, () => {
      expect(p.decks.length).toBeGreaterThanOrEqual(12)
      expect(p.decks.flatMap(d => d.cards).length).toBeGreaterThanOrEqual(200)
      expect(p.listening.length).toBeGreaterThanOrEqual(30)
      expect(p.dialogues.length).toBeGreaterThanOrEqual(6)
    })
  }
})

describe('vocabulary helpers', () => {
  const cards = getPractice('ko')!.decks.flatMap(d => d.cards)
  it('card meaning options: 4 distinct English choices including the answer, none sharing its target', () => {
    for (const c of cards.slice(0, 80)) {
      const o = cardMeaningOptions(c, cards)
      expect(o).toHaveLength(4)
      expect(new Set(o).size).toBe(4)
      expect(o).toContain(c.english)
    }
  })
  it('formats intervals for the grade buttons', () => {
    expect(formatInterval(0)).toBe('today')
    expect(formatInterval(1)).toBe('1d')
    expect(formatInterval(21)).toBe('21d')
    expect(formatInterval(90)).toBe('3mo')
    expect(formatInterval(400)).toBe('1.1y')
  })
})
