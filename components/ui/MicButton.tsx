'use client'
import { useEffect } from 'react'
import { useSTT } from '@/lib/speech/useSTT'

interface Props {
  lang?: string
  onResult: (text: string) => void
  disabled?: boolean
}

export function MicButton({ lang = 'ko', onResult, disabled = false }: Props) {
  const { isListening, transcript, error, startListening, stopListening } = useSTT(lang)

  useEffect(() => {
    if (transcript && !isListening) {
      onResult(transcript)
    }
  }, [transcript, isListening, onResult])

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={() => (isListening ? stopListening() : startListening())}
        disabled={disabled}
        aria-label={isListening ? 'Stop recording' : 'Speak your answer'}
        aria-pressed={isListening}
        title={isListening ? 'Stop recording' : 'Speak your answer'}
        className={`flex h-12 w-12 items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-45 ${
          isListening ? 'mic-live border-transparent bg-red-700 text-white' : 'border-line-strong bg-surface-2 text-muted hover:border-accent-line hover:text-accent'
        }`}
      >
        {isListening ? (
          <span className="block h-3.5 w-3.5 rounded-sm bg-white" aria-hidden />
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="9" y="3" width="6" height="12" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        )}
      </button>
      {isListening && <span className="text-xs font-medium text-bad" aria-live="polite">Listening…</span>}
      {error && <span role="alert" className="max-w-36 text-center text-xs text-bad">{error}</span>}
    </div>
  )
}
