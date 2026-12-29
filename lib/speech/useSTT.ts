'use client'

import { useState, useRef, useCallback } from 'react'
import { isPlayable, langTag } from '@/lib/lang'

const LANG_CODES: Record<string, string> = { ru: 'ru-RU', en: 'en-US' }

export function useSTT(langCode = 'ko') {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const transcriptRef = useRef('')

  const startListening = useCallback(() => {
    if (typeof window === 'undefined') return
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRecognition; webkitSpeechRecognition?: new () => SpeechRecognition }
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition
    if (!SR) { setError('Use Chrome for speech recognition.'); return }

    const recognition = new SR()
    recognition.lang = isPlayable(langCode) ? langTag(langCode) : (LANG_CODES[langCode] ?? langCode)
    recognition.continuous = true
    recognition.interimResults = true
    transcriptRef.current = ''

    recognition.onstart = () => { setIsListening(true); setError(null); setTranscript('') }
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const result = Array.from(event.results).map(r => r[0].transcript).join('')
      transcriptRef.current = result
      setTranscript(result)
    }
    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === 'not-allowed')
        setError('Mic blocked — click the 🔒 in the address bar and allow microphone.')
      else if (event.error !== 'aborted')
        setError('Could not hear you. Try again.')
      setIsListening(false)
    }
    recognition.onend = () => { setTranscript(transcriptRef.current); setIsListening(false) }

    recognitionRef.current = recognition
    recognition.start()
  }, [langCode])

  const stopListening = useCallback(() => { recognitionRef.current?.stop() }, [])
  const clearTranscript = useCallback(() => { transcriptRef.current = ''; setTranscript('') }, [])

  return { isListening, transcript, error, startListening, stopListening, clearTranscript }
}
