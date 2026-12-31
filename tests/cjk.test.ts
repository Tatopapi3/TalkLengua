import { describe, expect, it } from 'vitest'
import { HAS_CJK, pinyinMarked, pinyinNumbersToMarks, pinyinToneless, romajiKey, scriptKey, katakanaToHiragana } from '@/lib/practice/cjk'
import { gradeTyped, glossKey, normalizeText, wordsOf } from '@/lib/practice/match'
import { diffSentence } from '@/lib/diff'
import { meaningOptions, tilesMatch, wordBank } from '@/lib/practice/listening'
import { parseDecks, parseDialogues, parseListening, dialogueTokens } from '@/content/practiceParser'
import { getPractice } from '@/content/practice'
import { getCourse } from '@/content/courses'
import { LANG_META, viaLabel } from '@/lib/lang'
import { ASIAN_PROMPTS, promptFacts } from '@/lib/prompts'

describe('Japanese typed answers', () => {
  const target = '学生'
  const romaji = 'gakusei'
  const reading = 'がくせい'
  it('accepts the kanji, the kana reading and romaji', () => {
    expect(gradeTyped('学生', target, romaji, 'ja', { reading })).toEqual({ correct: true })
    expect(gradeTyped('がくせい', target, romaji, 'ja', { reading })).toMatchObject({ correct: true, viaRespelling: true })
    expect(gradeTyped('ガクセイ', target, romaji, 'ja', { reading })).toMatchObject({ correct: true, viaRespelling: true })
    expect(gradeTyped('gakusei', target, romaji, 'ja', { reading })).toMatchObject({ correct: true, viaRespelling: true })
    expect(gradeTyped('Gakusei', target, romaji, 'ja', { reading })).toMatchObject({ correct: true })
  })
  it('rejects a wrong answer and an empty one', () => {
    expect(gradeTyped('せんせい', target, romaji, 'ja', { reading }).correct).toBe(false)
    expect(gradeTyped('sensei', target, romaji, 'ja', { reading }).correct).toBe(false)
    expect(gradeTyped('', target, romaji, 'ja', { reading }).correct).toBe(false)
    expect(gradeTyped('。', target, romaji, 'ja', { reading }).correct).toBe(false)
  })
  it('ignores spaces, full-width punctuation and katakana vs hiragana', () => {
    expect(gradeTyped('わたしは がくせいです。', 'わたしはがくせいです。', 'watashi wa gakusei desu', 'ja').correct).toBe(true)
    expect(gradeTyped('わたしはがくせいです', 'わたしは学生です。', 'watashi wa gakusei desu', 'ja', { reading: 'わたしは がくせいです。' }).correct).toBe(true)
    expect(scriptKey('コーヒー、 ください！')).toBe('こーひーください')
    expect(katakanaToHiragana('カタカナ')).toBe('かたかな')
  })
  it('romaji: long vowels, macrons, kunrei spellings, apostrophes and spaces all land on one key', () => {
    expect(romajiKey('Tōkyō')).toBe(romajiKey('toukyou'))
    expect(romajiKey('tōkyō')).toBe(romajiKey('tokyo'))
    expect(romajiKey('shi')).toBe(romajiKey('si'))
    expect(romajiKey('chi tsu fu')).toBe(romajiKey('ti tu hu'))
    expect(romajiKey("sen'en")).toBe(romajiKey('sen en'))
    expect(romajiKey('hon o yomu')).toBe(romajiKey('hon wo yomu'))
    expect(romajiKey('kōhī')).toBe(romajiKey('koohii'))
    expect(romajiKey('kyaku')).toBe(romajiKey('kyaku'))
    expect(romajiKey('ka')).not.toBe(romajiKey('ga'))
  })
})

describe('Mandarin typed answers', () => {
  const target = '你好'
  const pinyin = 'nǐ hǎo'
  it('accepts hanzi, tone marks, tone numbers and (leniently) no tones', () => {
    expect(gradeTyped('你好', target, pinyin, 'zh')).toEqual({ correct: true })
    expect(gradeTyped('你好！', target, pinyin, 'zh').correct).toBe(true)
    expect(gradeTyped('nǐ hǎo', target, pinyin, 'zh')).toMatchObject({ correct: true, viaRespelling: true })
    expect(gradeTyped('ni3 hao3', target, pinyin, 'zh')).toMatchObject({ correct: true, viaRespelling: true })
    expect(gradeTyped('nihao', target, pinyin, 'zh')).toMatchObject({ correct: true, accentOnly: true })
  })
  it('wrong tones are flagged, and strict mode (no forgiveness) rejects them', () => {
    expect(gradeTyped('ni2 hao3', target, pinyin, 'zh')).toMatchObject({ correct: true, accentOnly: true })
    expect(gradeTyped('nihao', target, pinyin, 'zh', { ignoreAccents: false })).toMatchObject({ correct: false, accentOnly: true })
    expect(gradeTyped('ni hen', target, pinyin, 'zh').correct).toBe(false)
    expect(gradeTyped('我们', target, pinyin, 'zh').correct).toBe(false)
  })
  it('converts tone numbers to marks with the right placement rule', () => {
    expect(pinyinNumbersToMarks('ni3 hao3')).toBe('nǐ hǎo')
    expect(pinyinNumbersToMarks('liu4')).toBe('liù')
    expect(pinyinNumbersToMarks('dou1')).toBe('dōu')
    expect(pinyinNumbersToMarks('xue2')).toBe('xué')
    expect(pinyinNumbersToMarks('lv4')).toBe('lǜ')
    expect(pinyinNumbersToMarks('ma5')).toBe('ma')
    expect(pinyinMarked('Xiè xie')).toBe('xièxie')
    expect(pinyinToneless('nǚ')).toBe('nu')
    expect(pinyinToneless("wǎn'ān")).toBe('wanan')
  })
})

describe('Japanese and Chinese text handling', () => {
  it('detects CJK text and ignores spaces in it when comparing', () => {
    expect(HAS_CJK.test('hello')).toBe(false)
    expect(HAS_CJK.test('あ')).toBe(true)
    expect(normalizeText('我 是 学生。')).toBe('我是学生')
    expect(normalizeText('Hello, World!')).toBe('hello world')
  })
  it('wordsOf / glossKey strip CJK punctuation from the edges', () => {
    expect(wordsOf('はじめまして。 たなか です。')).toEqual(['はじめまして', 'たなか', 'です'])
    expect(glossKey('学生。')).toBe('学生')
    expect(glossKey('「はい」')).toBe('はい')
    expect(glossKey('は？')).toBe('は')
  })
  it('diffs unspaced sentences per character, ignoring punctuation and spaces', () => {
    const d = diffSentence('わたしは学生です', 'わたしは先生です。')
    expect(d.spaced).toBe(false)
    const changedOrig = d.original.flat().filter(s => s.changed).map(s => s.text).join('')
    const changedFix = d.corrected.flat().filter(s => s.changed).map(s => s.text).join('')
    expect(changedOrig).toBe('学')
    expect(changedFix).toBe('先')
    expect(diffSentence('我 是 学生', '我是学生').original.flat().some(s => s.changed)).toBe(false)
    expect(diffSentence('hello world', 'hello there').spaced).toBe(true)
  })
})

describe('segmented practice content', () => {
  const listening = parseListening('ja', 'A1 | わたし は 学生 です。 | わたしは がくせいです。 ; watashi wa gakusei desu | I am a student.')
  it('authors with spaces, stores the sentence unspaced with tokens and the reading apart from romaji', () => {
    expect(listening[0]).toMatchObject({ target: 'わたしは学生です。', tokens: ['わたし', 'は', '学生', 'です。'], reading: 'わたしは がくせいです。', respelling: 'watashi wa gakusei desu' })
    const zh = parseListening('zh', 'A1 | 你 是 学生 吗？ | nǐ shì xuésheng ma | Are you a student?')
    expect(zh[0]).toMatchObject({ target: '你是学生吗？', tokens: ['你', '是', '学生', '吗？'] })
    expect(zh[0].reading).toBeUndefined()
    expect(parseListening('es', 'A1 | Hola amigo | OH-lah | Hello')[0].tokens).toBeUndefined()
  })
  it('tiles for the tap-the-words drill come from the tokens and match with no spaces', () => {
    const items = [listening[0], ...parseListening('ja', 'A1 | ねこ が います。 | neko ga imasu | There is a cat.')]
    const bank = wordBank(items[0], items)
    for (const t of ['わたし', 'は', '学生', 'です']) expect(bank).toContain(t)
    expect(tilesMatch(['わたし', 'は', '学生', 'です'], items[0].target)).toBe(true)
    expect(tilesMatch(['わたし', 'は', 'です', '学生'], items[0].target)).toBe(false)
    expect(meaningOptions(items[0], items, 2)).toContain('I am a student.')
  })
  it('card readings are split from the romaji', () => {
    const decks = parseDecks('ja', '## d | D | 🎴 | A1 | desc\n学生 | がくせい ; gakusei | student | 学生です。 | I am a student.\nねこ | neko | cat | ねこが いる。 | There is a cat.')
    expect(decks[0].cards[0]).toMatchObject({ target: '学生', reading: 'がくせい', respelling: 'gakusei' })
    expect(decks[0].cards[1].reading).toBeUndefined()
  })
  it('dialogue tokens come from the explicit segmentation, so every token needs a gloss', () => {
    const d = parseDialogues('zh', '@dialogue t | T | 🤝 | A1 | s\nA | 你好！ 我 是 学生。 | nǐ hǎo! | Hi\n@glossary\n你好 = hello\n我 = I\n是 = to be\n学生 = student\n@questions\nq | a | b | c')
    expect(dialogueTokens(d[0]).sort()).toEqual(['你好', '学生', '我', '是'].sort())
    expect(d[0].lines[0].target).toBe('你好！我是学生。')
  })
})

describe('Japanese and Mandarin courses', () => {
  for (const code of ['ja', 'zh'] as const) {
    it(`${code}: registry, tutor prompts and content line up`, () => {
      expect(LANG_META[code].cjk).toBe(true)
      expect(LANG_META[code].tag).toBe(code === 'ja' ? 'ja-JP' : 'zh-CN')
      expect(ASIAN_PROMPTS[code]).toBeTruthy()
      expect(promptFacts(code)?.extra).toMatch(/script|characters/i)
      expect(Object.keys(ASIAN_PROMPTS[code].registers).sort()).toEqual(['casual', 'formal', 'polite'])
      const course = getCourse(code)!
      expect(course.grammarUnits).toHaveLength(10)
      expect(course.pronunciationQuests).toHaveLength(6)
      const p = getPractice(code)!
      expect(p.decks.flatMap(d => d.cards).length).toBeGreaterThanOrEqual(240)
      expect(p.listening).toHaveLength(38)
      expect(p.dialogues).toHaveLength(6)
      for (const q of course.grammarUnits.flatMap(u => u.lessons.flatMap(l => l.quiz))) expect(q.type).toBe('multiple_choice')
    })
  }
  it('the label for a respelling-matched answer is language specific', () => {
    expect(viaLabel('ja')).toBe('Romaji or kana')
    expect(viaLabel('zh')).toBe('Pinyin')
    expect(viaLabel('ko')).toBe('Romanization')
  })
  it('every kanji row carries a meaning and stroke data is attached to script characters', () => {
    const ja = getCourse('ja')!
    const chars = ja.soundLessons.flatMap(m => m.characters ?? [])
    expect(chars.length).toBeGreaterThan(190)
    for (const c of chars.filter(c => c.type === 'kanji')) expect(c.note, c.character).toBeTruthy()
    expect(chars.filter(c => c.strokes).length).toBeGreaterThan(190)
    const zh = getCourse('zh')!.soundLessons.flatMap(m => m.characters ?? [])
    expect(zh).toHaveLength(63)
    expect(zh.every(c => c.strokes)).toBe(true)
  })
})
