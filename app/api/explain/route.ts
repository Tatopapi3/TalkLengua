import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient } from '@/lib/supabase/server'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/apiGuard'

const client = new Anthropic()

const RequestSchema = z.object({
  questionId: z.string().max(100),
  questionText: z.string().max(500),
  correctAnswer: z.string().max(300),
  userAnswer: z.string().max(300),
  grammarTopic: z.string().max(100),
  languageCode: z.string().max(5),
  cefrLevel: z.string().max(10),
})

const LANGUAGE_NAMES: Record<string, string> = {
  ko: 'Korean',
  pt: 'Portuguese',
  ru: 'Russian',
  es: 'Spanish',
  en: 'English',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  ja: 'Japanese',
  zh: 'Mandarin Chinese',
}

export async function POST(req: NextRequest) {
  try {
    // Spends the owner's API credits with no sign-in: rate limit per IP.
    const limited = rateLimit(`explain:${clientIp(req)}`, 30, 10 * 60_000)
    if (!limited.ok) return tooManyRequests(limited.retryAfterSec)
    const body = await req.json()
    const parsed = RequestSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const { questionId, questionText, correctAnswer, userAnswer, grammarTopic, languageCode, cefrLevel } = parsed.data
    const supabase = await createServiceClient()

    // Check cache first
    const { data: cached } = await supabase
      .from('explainer_cache')
      .select('explanation')
      .eq('language_code', languageCode)
      .eq('question_id', questionId)
      .eq('user_answer', userAnswer)
      .eq('cefr_level', cefrLevel)
      .single()

    if (cached) {
      return NextResponse.json({ explanation: cached.explanation, cached: true })
    }

    const languageName = LANGUAGE_NAMES[languageCode] ?? languageCode

    const systemPrompt = languageCode === 'ko'
      ? `You are an expert Korean language tutor. The learner is at CEFR level ${cefrLevel}.
Explain in 2–4 plain English sentences exactly why their answer was wrong and what the correct rule is.
Be specific to the grammar topic: ${grammarTopic}.
For Korean, address particles, speech levels, verb conjugation, and Hangul as relevant.
Do not be generic. Reference the exact words in the question.`
      : languageCode === 'pt'
      ? `You are an expert Brazilian Portuguese (pt-BR) tutor. The learner is at CEFR level ${cefrLevel}.
Explain in 2–4 plain English sentences exactly why their answer was wrong and what the correct rule is.
Be specific to the grammar topic: ${grammarTopic}.
For Portuguese, address noun gender and article agreement, plural and adjective agreement, ser vs estar, verb endings, contractions (em/de/a/por + article), nasal vowels, open vs closed vowels, and consonant sounds as relevant.
Use Brazilian forms (você, a gente, "vou + infinitive") and do not mention European Portuguese unless the learner asks.
Do not be generic. Reference the exact words in the question.`
      : `You are an expert ${languageName} language tutor. The learner is at CEFR level ${cefrLevel}.
Explain in 2–4 plain English sentences exactly why their answer was wrong and what the correct rule is.
Be specific to the grammar topic: ${grammarTopic}.
Do not be generic. Reference the exact words in the question.`

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 150,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `Question: "${questionText}"
Correct answer: "${correctAnswer}"
Learner answered: "${userAnswer}"

Why was the learner's answer wrong? What is the rule they missed?`,
        },
      ],
    })

    const explanation = message.content[0].type === 'text' ? message.content[0].text : ''

    // Cache the response
    await supabase.from('explainer_cache').insert({
      language_code: languageCode,
      question_id: questionId,
      user_answer: userAnswer,
      cefr_level: cefrLevel,
      explanation,
    }).select()

    return NextResponse.json({ explanation, cached: false })
  } catch (err) {
    console.error('[/api/explain]', err)
    return NextResponse.json({ error: 'Failed to generate explanation' }, { status: 500 })
  }
}
