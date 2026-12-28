'use client'
import { useTTS } from '@/lib/speech/useTTS'

interface Props {
  text: string
  lang?: string
  size?: 'sm' | 'md'
  /** Accessible name, e.g. "Hear 안녕하세요". */
  label?: string
  /** Playback speed 0.5-1.1 (default 0.9). */
  speed?: number
}

export function SpeakButton({ text, lang = 'ko', size = 'md', label, speed }: Props) {
  const { speak, stop, isSpeaking } = useTTS(lang)
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  const name = isSpeaking ? 'Stop playback' : label ?? `Hear it: ${text.slice(0, 40)}`
  return (
    <button
      type="button"
      onClick={() => (isSpeaking ? stop() : speak(text, speed))}
      aria-label={name}
      title={isSpeaking ? 'Stop' : 'Listen'}
      className={`${dim} flex shrink-0 items-center justify-center rounded-full border transition ${
        isSpeaking ? 'border-accent-line bg-accent-solid text-white' : 'border-line-strong bg-surface-2 text-muted hover:border-accent-line hover:text-accent'
      }`}
    >
      {isSpeaking ? (
        <span className="flex h-4 items-end gap-0.5" aria-hidden>
          {[0, 1, 2].map(i => <span key={i} className="wave-bar h-full w-0.5 rounded-full bg-white" style={{ animationDelay: `${i * 0.15}s` }} />)}
        </span>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
        </svg>
      )}
    </button>
  )
}
