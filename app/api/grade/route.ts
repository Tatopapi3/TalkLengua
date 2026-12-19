import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/apiGuard'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

function buildPrompt(opts: { languageCode: string; heard: string; target: string; respelling: string; english: string }): string {
  const { languageCode, heard, target, respelling, english } = opts
  const reply = 'Reply with ONLY valid JSON: {"correct": true/false, "score": 0-100, "feedback": "one short encouraging sentence"}'

  if (languageCode === 'pt') {
    return `You are grading a Brazilian Portuguese (pt-BR) pronunciation attempt from a beginner learner.

Target word or phrase: ${target} (respelled for English speakers as "${respelling}", where CAPITALS mark the stressed syllable and ~ marks a nasal vowel) — meaning: "${english}"
What the speech recognizer (set to pt-BR) heard: "${heard}"

The recognizer returns written Portuguese, so if it wrote the target word (accents and capitalization do not matter), the pronunciation was close enough: mark it correct. A different but similar-sounding word or a clearly close attempt is also fine for a beginner. If the learner said an English word or something unrelated, mark it incorrect.
In the feedback, if the attempt was not right, give one concrete tip about the Portuguese sound (for example the nasal vowel, the lh/nh sounds, open vs closed e/o, or the stressed syllable).

${reply}`
  }

  return `You are grading a Korean pronunciation attempt from a beginner learner.

Target word: ${target} (${respelling}) — meaning: "${english}"
What the speech recognition heard: "${heard}"

The learner may have said the Korean word, the English romanization, or something close to it.
Be generous — this is for beginners. If what was heard sounds phonetically similar or is a reasonable approximation, mark it correct.

${reply}`
}

export async function POST(req: NextRequest) {
  try {
    // Spends the owner's API credits with no sign-in: rate limit per IP.
    const limited = rateLimit(`grade:${clientIp(req)}`, 60, 10 * 60_000)
    if (!limited.ok) return tooManyRequests(limited.retryAfterSec)
    const body = await req.json()
    // `korean` / `romanization` are the original (Korean-only) field names, still accepted.
    const languageCode = typeof body?.languageCode === 'string' ? body.languageCode : 'ko'
    const heard = body?.heard
    const target = body?.target ?? body?.korean
    const respelling = body?.respelling ?? body?.romanization
    const english = body?.english
    const fields = [heard, target, respelling, english]
    if (languageCode.length > 5 || fields.some((f) => typeof f !== 'string' || f.length > 200)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const msg = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 150,
      messages: [{ role: 'user', content: buildPrompt({ languageCode, heard, target, respelling, english }) }],
    })

    const block = msg.content[0]
    const text = (block.type === 'text' ? block.text : '').trim()
    const result = JSON.parse(text)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[/api/grade]', err)
    return NextResponse.json({ correct: false, score: 0, feedback: 'Could not grade — try again.' }, { status: 500 })
  }
}
