import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/apiGuard'

// Created on first use so the app still builds and starts (and the route answers with a clean error) without a key.
let openai: OpenAI | null = null

// nova = warm female voice. The model reads the language from the text itself, so it works for Korean and
// Brazilian Portuguese without a language setting.
const VOICE = 'nova'

export async function POST(req: NextRequest) {
  try {
    // Spends the owner's API credits with no sign-in: rate limit per IP.
    const limited = rateLimit(`tts:${clientIp(req)}`, 60, 10 * 60_000)
    if (!limited.ok) return tooManyRequests(limited.retryAfterSec)
    const { text, speed } = await req.json()
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'text is required' }, { status: 400 })
    }
    if (text.length > 500) {
      return NextResponse.json({ error: 'text is too long' }, { status: 413 })
    }

    // Optional playback speed (the slow-listening toggle sends 0.65); anything else falls back to the default.
    const rate = typeof speed === 'number' && Number.isFinite(speed) ? Math.min(1.1, Math.max(0.5, speed)) : 0.9

    openai ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const response = await openai.audio.speech.create({
      model: 'tts-1-hd',
      voice: VOICE,
      input: text,
      speed: rate,
    })

    const buffer = Buffer.from(await response.arrayBuffer())
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400', // cache audio for 24h
      },
    })
  } catch (err) {
    console.error('[/api/tts]', err)
    return NextResponse.json({ error: 'TTS failed' }, { status: 500 })
  }
}
