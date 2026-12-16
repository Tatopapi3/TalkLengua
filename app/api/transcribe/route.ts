import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'
import { clientIp, rateLimit, tooManyRequests } from '@/lib/apiGuard'

// A few seconds of speech is well under this; it stops someone sending huge files to Whisper.
const MAX_AUDIO_BYTES = 2 * 1024 * 1024

// Created on first use so the app builds and starts without a key.
let openai: OpenAI | null = null

export async function POST(req: NextRequest) {
  try {
    // Spends the owner's API credits with no sign-in: rate limit per IP.
    const limited = rateLimit(`transcribe:${clientIp(req)}`, 40, 10 * 60_000)
    if (!limited.ok) return tooManyRequests(limited.retryAfterSec)
    const formData = await req.formData()
    const audio = formData.get('audio') as File
    const lang = (formData.get('lang') as string) || 'ko'

    if (!audio || typeof audio === 'string') return NextResponse.json({ error: 'No audio' }, { status: 400 })
    if (audio.size > MAX_AUDIO_BYTES) return NextResponse.json({ error: 'Audio too large' }, { status: 413 })

    openai ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const transcription = await openai.audio.transcriptions.create({
      model: 'whisper-1',
      file: audio,
      language: lang,
    })

    return NextResponse.json({ transcript: transcription.text })
  } catch (err) {
    console.error('[/api/transcribe]', err)
    return NextResponse.json({ error: 'Transcription failed' }, { status: 500 })
  }
}
