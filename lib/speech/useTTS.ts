'use client'

import { useState, useCallback, useRef, useEffect } from 'react'

const BROWSER_LANG: Record<string, string> = { ko: 'ko-KR', pt: 'pt-BR' }

/** Last-resort voice when the server TTS is unavailable (no API key, rate limit, offline): the browser's own speech synthesis. */
function browserSpeak(text: string, langCode: string, speed: number): Promise<void> {
  return new Promise(resolve => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = BROWSER_LANG[langCode] ?? langCode
    u.rate = speed
    u.onend = () => resolve()
    u.onerror = () => resolve()
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
  })
}

/**
 * Text to speech through /api/tts. `speak` resolves when playback has finished (or failed), so callers can play
 * several lines in a row. `speed` is 0.5 to 1.1 (default 0.9; the slow-listening toggle uses 0.65).
 */
export function useTTS(langCode = 'ko') {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const runRef = useRef(0)

  const stop = useCallback(() => {
    runRef.current++
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  // stop talking when the component goes away
  useEffect(() => () => { runRef.current++; audioRef.current?.pause(); if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel() }, [])

  const speak = useCallback(async (text: string, speed?: number): Promise<void> => {
    stop()
    const run = ++runRef.current
    setIsSpeaking(true)
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, ...(speed ? { speed } : {}) }),
      })
      if (!res.ok) throw new Error('TTS failed')
      const blob = await res.blob()
      if (run !== runRef.current) return
      const url = URL.createObjectURL(blob)
      const audio = new Audio(url)
      audioRef.current = audio
      await new Promise<void>((resolve, reject) => {
        audio.onended = () => { URL.revokeObjectURL(url); resolve() }
        audio.onerror = () => { URL.revokeObjectURL(url); reject(new Error('audio error')) }
        audio.play().catch(reject)
      })
    } catch {
      if (run === runRef.current) await browserSpeak(text, langCode, speed ?? 0.9)
    } finally {
      if (run === runRef.current) setIsSpeaking(false)
    }
  }, [stop, langCode])

  return { speak, stop, isSpeaking }
}
