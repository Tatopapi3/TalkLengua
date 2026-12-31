import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import type { GrammarCorrection } from '@/types'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/apiGuard'
import { promptFacts } from '@/lib/prompts'

const client = new Anthropic()

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(2000),
})

const RequestSchema = z.object({
  languageCode: z.string().max(5).default('ko'),
  scenario: z.string().max(60),
  formality: z.enum(['casual', 'polite', 'formal']),
  cefrLevel: z.string().max(10),
  history: z.array(MessageSchema).max(40),
  userMessage: z.string().max(1000),
  strict: z.boolean().optional(),
})

const SCENARIO_LABELS: Record<string, string> = {
  introduce_yourself: 'Introduce Yourself',
  order_food: 'Order Food at a Restaurant',
  ask_directions: 'Ask for Directions',
  make_a_friend: 'Make a New Friend',
  at_work: 'Professional / Work Conversation',
  free_chat: 'Free Conversation',
}

const KOREAN_FORMALITY: Record<string, string> = {
  casual: '반말 (banmal) — informal speech used with close friends or younger people',
  polite: '요체 (yo-che) — polite speech used in most everyday adult situations',
  formal: '합쇼체 (hapshyo-che) — formal speech used in professional or high-respect contexts',
}

const PORTUGUESE_REGISTER: Record<string, string> = {
  casual: 'Informal — friendly everyday Brazilian speech with close friends or younger people: você or tu, a gente, and light colloquial forms (tá, né, pra) used naturally',
  polite: 'Neutral — standard everyday Brazilian Portuguese for most adult situations: você, clear and courteous, no heavy slang',
  formal: 'Formal — professional or very respectful contexts: o senhor / a senhora, full forms (para, está), polite expressions, no slang',
}

export async function POST(req: NextRequest) {
  try {
    // Spends the owner's API credits with no sign-in: rate limit per IP.
    const limited = rateLimit(`converse:${clientIp(req)}`, 40, 10 * 60_000)
    if (!limited.ok) return tooManyRequests(limited.retryAfterSec)
    const body = await req.json()
    const parsed = RequestSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const { languageCode, scenario, formality, cefrLevel, history, userMessage, strict } = parsed.data

    const scenarioLabel = SCENARIO_LABELS[scenario] ?? scenario
    const latin = promptFacts(languageCode)
    const formalityDesc =
      languageCode === 'ko' ? KOREAN_FORMALITY[formality] : languageCode === 'pt' ? PORTUGUESE_REGISTER[formality] : latin ? latin.registers[formality] : formality

    // Strict mode (opt-in) makes the partner a demanding corrector instead of a forgiving one.
    const strictRules = strict
      ? `

STRICT MODE is on: the learner asked for strict correction. Correct EVERY mistake, including small ones: particles, spacing, politeness level that does not match the register above, wrong or unnatural word choice, missing accents or letters, and unidiomatic phrasing. Give up to 4 corrections per message, most important first. Do not leave "corrections" empty unless the message is fully natural and correct.`
      : ''

    const basePrompt = languageCode === 'ko'
      ? `You are a friendly Korean conversation partner. The learner is at CEFR level ${cefrLevel}.

Scenario: ${scenarioLabel}
Formality level: ${formalityDesc}

Rules:
1. Respond naturally in Korean, strictly matching the formality level above.
2. Keep responses to 1–3 sentences — this is a conversation, not a lecture.
3. After your Korean response, return a JSON block with this exact format:

\`\`\`json
{
  "corrections": [
    {
      "original": "the learner's exact phrase that was wrong",
      "corrected": "the correct Korean phrase",
      "explanation": "one English sentence explaining the rule"
    }
  ]
}
\`\`\`

4. If the learner's message had no errors, return \`"corrections": []\`.
5. Never break character in the Korean response. Put all English in the corrections JSON only.
6. If the learner writes in romanization, accept it and respond in Hangul.`
      : languageCode === 'pt'
      ? `You are a friendly Brazilian Portuguese (pt-BR) conversation partner. The learner is at CEFR level ${cefrLevel}.

Scenario: ${scenarioLabel}
Register: ${formalityDesc}

Rules:
1. Respond naturally in Brazilian Portuguese (never European Portuguese forms such as "tu fazes", "estou a fazer", "autocarro", "miúdo"), strictly matching the register above.
2. Keep responses to 1–3 short sentences, with vocabulary and grammar suited to the learner's level — this is a conversation, not a lecture. End with a simple question when it helps the conversation continue.
3. After your Portuguese response, return a JSON block with this exact format:

\`\`\`json
{
  "corrections": [
    {
      "original": "the learner's exact phrase that was wrong",
      "corrected": "the correct Brazilian Portuguese phrase",
      "explanation": "one English sentence explaining the rule"
    }
  ]
}
\`\`\`

4. If the learner's message had no errors, return \`"corrections": []\`.
5. Correct real mistakes: gender and number agreement, ser vs estar, verb endings, contractions (no/na/do/da/ao/à), word order. If the only problem is missing accents (for example "voce" for "você"), include one gentle correction for it.
6. Never break character in the Portuguese response. Put all English in the corrections JSON only.
7. If the learner writes mostly in English, answer in very simple Portuguese and gently invite them to try in Portuguese.`
      : latin
      ? `You are a friendly ${latin.name} conversation partner (${latin.variety}). The learner is at CEFR level ${cefrLevel}.

Scenario: ${scenarioLabel}
Register: ${formalityDesc}

Rules:
1. Respond naturally in ${latin.name}, strictly matching the register above. Avoid: ${latin.avoid}.
2. Keep responses to 1–3 short sentences, with vocabulary and grammar suited to the learner's level — this is a conversation, not a lecture. End with a simple question when it helps the conversation continue.
3. After your ${latin.name} response, return a JSON block with this exact format:

\`\`\`json
{
  "corrections": [
    {
      "original": "the learner's exact phrase that was wrong",
      "corrected": "the correct ${latin.name} phrase",
      "explanation": "one English sentence explaining the rule"
    }
  ]
}
\`\`\`

4. If the learner's message had no errors, return \`"corrections": []\`.
5. Correct real mistakes: ${latin.mistakes}. If the only problem is missing accents or special letters, include one gentle correction for it.
6. Never break character in the ${latin.name} response. Put all English in the corrections JSON only.
7. If the learner writes mostly in English, answer in very simple ${latin.name} and gently invite them to try in ${latin.name}.${latin.extra ? `\n8. ${latin.extra}` : ''}`
      : `You are a conversation partner. Respond in the target language in 1–3 sentences. Then return a JSON block:
\`\`\`json
{"corrections": [{"original": "...", "corrected": "...", "explanation": "..."}]}\`\`\`
Return "corrections": [] if no errors.`
    const systemPrompt = basePrompt + strictRules

    const claudeMessages: Anthropic.MessageParam[] = [
      ...history.map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.role === 'assistant'
          ? m.content.replace(/```json[\s\S]*?```/g, '').trim()
          : m.content,
      })),
      { role: 'user' as const, content: userMessage },
    ]

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 400,
      system: systemPrompt,
      messages: claudeMessages,
    })

    const rawContent = response.content[0].type === 'text' ? response.content[0].text : ''

    let corrections: GrammarCorrection[] = []
    let conversationalResponse = rawContent

    const jsonMatch = rawContent.match(/```json\s*([\s\S]*?)```/)
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[1])
        corrections = parsed.corrections ?? []
      } catch {}
      conversationalResponse = rawContent.replace(/```json[\s\S]*?```/g, '').trim()
    }

    return NextResponse.json({ response: conversationalResponse, corrections })
  } catch (err) {
    console.error('[/api/converse]', err)
    return NextResponse.json({ error: 'Failed to get conversation response' }, { status: 500 })
  }
}
