'use client'
import { useSettings } from '@/lib/practice/settings'

/** Switch for strict grading in pronunciation quests and conversation. Off by default. */
export function StrictToggle({ context }: { context: 'pronunciation' | 'conversation' | 'both' }) {
  const { settings, update, ready } = useSettings()
  const on = ready && settings.strictMode
  return (
    <div className="card flex items-start gap-4 p-4">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-labelledby="strict-label"
        aria-describedby="strict-desc"
        onClick={() => update({ strictMode: !on })}
        className={`relative mt-0.5 h-7 w-12 shrink-0 rounded-full border-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${on ? 'border-accent bg-accent-solid' : 'border-line-strong bg-surface-2'}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[1.4rem]' : 'left-0.5'}`} aria-hidden />
      </button>
      <div className="min-w-0">
        <p id="strict-label" className="font-semibold">Strict mode {on && <span className="chip ml-1 border-accent-line bg-accent-soft text-accent">On</span>}</p>
        <p id="strict-desc" className="mt-0.5 text-sm leading-relaxed text-muted">
          {context === 'pronunciation'
            ? 'Stricter scoring: near misses are marked wrong, you need 80+ to pass a word, and feedback is more specific. Off by default, which is more forgiving for beginners.'
            : context === 'conversation'
              ? 'The partner corrects every slip, including small ones like particles, politeness level, missing accents and unnatural word choice. Off by default.'
              : 'Pronunciation quests mark near misses wrong and need 80+ to pass; the conversation partner corrects every small slip. Off by default, which is kinder for beginners.'}
        </p>
      </div>
    </div>
  )
}
