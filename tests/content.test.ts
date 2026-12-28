import { describe, expect, it } from 'vitest'
import { parseDecks, parseDialogues, parseListening } from '@/content/practiceParser'

describe('practice content parser', () => {
  it('parses decks and builds stable card ids', () => {
    const decks = parseDecks('xx', `
## hello | Hello | 👋 | A1 | Say hi
olá | oh-LAH | hello | Olá! | Hello!
oi | OY | hi | Oi! | Hi!
`)
    expect(decks).toHaveLength(1)
    expect(decks[0].cards.map(c => c.id)).toEqual(['xx-v-hello-01', 'xx-v-hello-02'])
    expect(decks[0].level).toBe('A1')
  })
  it('rejects malformed lines instead of guessing', () => {
    expect(() => parseDecks('xx', '## a | A | x | A1 | d\nonly | three | fields')).toThrow(/expected 5 fields/)
    expect(() => parseDecks('xx', 'orphan | a | b | c | d')).toThrow(/before any deck/)
    expect(() => parseListening('xx', 'A1 | one | two')).toThrow()
    expect(() => parseDecks('xx', '## a | A | x | C9 | d')).toThrow(/bad level/)
  })
  it('parses dialogues with glossary and questions', () => {
    const d = parseDialogues('xx', `
@dialogue hi | Hi | 👋 | A1 | Greeting
A | Olá! | oh-LAH! | Hello!
@glossary
olá = hello
@questions
What did A say? | Hello | Bye | Thanks
`)
    expect(d[0].lines).toHaveLength(1)
    expect(d[0].glossary).toEqual({ 'olá': 'hello' })
    expect(d[0].questions[0]).toMatchObject({ id: 'hi-q1', correctAnswer: 'Hello', options: ['Hello', 'Bye', 'Thanks'] })
  })
})
