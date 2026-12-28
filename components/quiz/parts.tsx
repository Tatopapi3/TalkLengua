'use client'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { MicButton } from '@/components/ui/MicButton'
import { ProgressBar, ProgressRing } from '@/components/ui/bits'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
const langAttr = (lang: string) => (lang === 'ko' ? 'ko' : 'pt-BR')

/** Top bar for lesson / quiz / review screens: back link, title, position, and a thin progress bar. */
export function QuizTopBar({ backHref, backLabel = 'Back', title, position, total, progress, tone }: {
  backHref: string; backLabel?: string; title: string; position?: number; total?: number; progress?: number; tone?: 'amber'
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href={backHref} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg pr-2 text-sm font-medium text-muted transition hover:text-fg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
          {backLabel}
        </Link>
        {position !== undefined ? <h1 className="min-w-0 truncate text-sm font-semibold">{title}</h1> : <p className="min-w-0 truncate text-sm font-semibold">{title}</p>}
        <div className="flex items-center gap-2">
          {position !== undefined && total !== undefined && <span className="text-sm font-medium tabular-nums text-muted" aria-label={`Question ${position} of ${total}`}>{position}/{total}</span>}
          <ThemeToggle />
        </div>
      </div>
      {progress !== undefined && (
        <div className="mx-auto max-w-3xl px-4 pb-2.5 sm:px-6">
          <ProgressBar value={progress} label="Quiz progress" tone={tone} />
        </div>
      )}
    </header>
  )
}

export function StreakChip({ streak }: { streak: number }) {
  if (streak < 3) return null
  return (
    <div className="mb-3 flex justify-center">
      <span className="chip anim-pop border-warn-line bg-warn-soft px-3.5 py-1.5 text-sm text-warn" role="status">🔥 {streak} in a row</span>
    </div>
  )
}

/** The question itself: topic eyebrow, prompt in the target language (with the right lang + font) and a speak button. */
export function QuestionHeading({ topic, prompt, translation, audio, lang, size = 'lg', hint }: {
  topic: string; prompt: string; translation?: string; audio?: string; lang: string; size?: 'lg' | 'xl'; hint?: string
}) {
  const fontCls = lang === 'ko' ? 'font-korean' : ''
  const speakText = audio ?? prompt
  const lenCls = size === 'xl' ? (prompt.length <= 4 ? 'text-6xl' : prompt.length <= 16 ? 'text-4xl' : 'text-2xl') : 'text-2xl sm:text-[1.7rem]'
  return (
    <div className="mb-8">
      <p className="eyebrow mb-2">{topic}</p>
      {hint && <p className="mb-2 text-base font-medium text-muted">{hint}</p>}
      <div className="flex items-start gap-3">
        <h2 lang={langAttr(lang)} className={`${fontCls} ${lenCls} flex-1 font-bold leading-snug`}>{prompt}</h2>
        {speakText !== '' && <SpeakButton text={speakText} lang={lang} size="sm" label="Hear the question" />}
      </div>
      {translation && <p className="mt-2 text-sm italic text-muted">{translation}</p>}
    </div>
  )
}

/**
 * Answer tiles with big tap targets. Keys 1-4 pick an answer. After answering, the right tile pops, a wrong pick shakes,
 * and the rest dim. State is owned by the caller so quiz logic stays where it was.
 */
export function ChoiceGrid({ options, correct, selected, onSelect, lang, wide, optionsAreEnglish }: {
  options: string[]; correct: string; selected: string | null; onSelect: (o: string) => void; lang: string; wide?: boolean
  /** The choices are English (a meaning question), not target-language text. */
  optionsAreEnglish?: boolean
}) {
  const answered = selected !== null
  const fontCls = lang === 'ko' && !optionsAreEnglish ? 'font-korean' : ''
  useEffect(() => {
    if (answered) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if ((t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) || e.metaKey || e.ctrlKey || e.altKey) return
      const i = Number(e.key) - 1
      if (i >= 0 && i < options.length) onSelect(options[i])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answered, options, onSelect])

  const oneCol = wide ?? options.some(o => o.length > 16)
  // multi-word answers (whole Korean sentences) need the width on phones, so they stack one per row there
  const stackOnPhone = !oneCol && options.some(o => /\s/.test(o.trim()) && o.length > 6)
  return (
    <div className={`grid gap-3 ${oneCol ? 'grid-cols-1' : stackOnPhone ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'}`} role="group" aria-label="Answer choices">
      {options.map((option, i) => {
        const isRight = answered && option === correct
        const isWrongPick = answered && option === selected && option !== correct
        const dim = answered && !isRight && !isWrongPick
        const tone = isRight
          ? 'border-ok bg-ok-soft text-fg anim-pop'
          : isWrongPick
            ? 'border-bad bg-bad-soft text-fg anim-shake'
            : dim
              ? 'border-line bg-surface text-muted opacity-60'
              : 'border-line-strong bg-surface text-fg hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft active:translate-y-0'
        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            aria-pressed={selected === option}
            aria-disabled={answered}
            lang={optionsAreEnglish ? 'en' : langAttr(lang)}
            className={`group relative flex min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left shadow-card transition duration-150 ${answered ? 'cursor-default' : 'cursor-pointer'} ${tone}`}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${isRight ? 'bg-green-700 text-white' : isWrongPick ? 'bg-red-700 text-white' : 'bg-surface-2 text-muted group-hover:text-accent'}`} aria-hidden>
              {isRight ? '✓' : isWrongPick ? '✕' : LETTERS[i]}
            </span>
            <span className={`${fontCls} flex-1 text-center text-lg font-semibold ${option.length > 18 ? '!text-base' : ''}`}>{option}</span>
            <span className="hidden w-7 shrink-0 sm:block" aria-hidden />
            <span className="sr-only">{isRight ? '(correct answer)' : isWrongPick ? '(your answer, incorrect)' : ''}</span>
          </button>
        )
      })}
    </div>
  )
}

/** Type-your-answer row used by fill-in-the-blank and sentence reordering. */
export function TextAnswer({ value, onChange, onSubmit, disabled, placeholder, lang, label }: {
  value: string; onChange: (v: string) => void; onSubmit: () => void; disabled: boolean; placeholder: string; lang: string; label: string
}) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (!disabled) ref.current?.focus() }, [disabled])
  const fontCls = lang === 'ko' ? 'font-korean' : ''
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <label className="sr-only" htmlFor="answer-input">{label}</label>
      <input
        id="answer-input"
        ref={ref}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && onSubmit()}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        lang={langAttr(lang)}
        className={`${fontCls} min-h-14 flex-1 rounded-2xl border-2 border-line-strong bg-sunken px-4 text-lg text-fg placeholder:text-subtle transition focus:border-accent focus:outline-none disabled:opacity-60`}
      />
      <div className="flex items-center gap-3">
        <MicButton lang={lang} onResult={onChange} disabled={disabled} />
        <button type="button" onClick={onSubmit} disabled={disabled || !value.trim()} className="btn-primary min-h-14 flex-1 px-8 text-base sm:flex-none">Check</button>
      </div>
    </div>
  )
}

/** Bottom sheet shown after every answer: verdict, the right answer, and the AI explanation (or why there isn't one). */
export function FeedbackSheet({ correct, answer, lang, explanation, loading, unavailable, onContinue, continueLabel = 'Continue' }: {
  correct: boolean; answer: string; lang: string; explanation: string | null; loading: boolean; unavailable: boolean; onContinue: () => void; continueLabel?: string
}) {
  const btn = useRef<HTMLButtonElement>(null)
  // Move focus to Continue, but not during the keystroke that submitted the answer: pressing Enter in the answer box
  // would otherwise "press" the freshly focused Continue button and skip the feedback.
  useEffect(() => {
    const t = setTimeout(() => btn.current?.focus(), 200)
    return () => clearTimeout(t)
  }, [])
  const fontCls = lang === 'ko' ? 'font-korean' : ''
  return (
    <div
      role="status"
      aria-live="polite"
      className={`anim-sheet fixed inset-x-0 bottom-0 z-40 border-t-2 backdrop-blur-xl ${correct ? 'border-ok' : 'border-bad'}`}
      style={{ backgroundColor: `color-mix(in srgb, ${correct ? 'var(--ok)' : 'var(--bad)'} 12%, var(--bg))`, paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white ${correct ? 'bg-green-700' : 'bg-red-700'}`} aria-hidden>
            {correct ? '✓' : '✕'}
          </span>
          <div className="min-w-0">
            <p className={`text-lg font-bold ${correct ? 'text-ok' : 'text-bad'}`}>{correct ? 'Excellent!' : 'Incorrect'}</p>
            {!correct && (
              <div className="mt-0.5 flex items-center gap-2 text-sm text-muted">
                <span>Answer: <span lang={langAttr(lang)} className={`${fontCls} font-bold text-fg`}>{answer}</span></span>
                <SpeakButton text={answer} lang={lang} size="sm" label="Hear the correct answer" />
              </div>
            )}
            {!correct && loading && (
              <div className="mt-2 space-y-1.5" aria-label="Getting explanation" aria-busy="true">
                <div className="skeleton h-3 w-64 max-w-full" />
                <div className="skeleton h-3 w-48 max-w-full" />
              </div>
            )}
            {!correct && explanation && <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">{explanation}</p>}
            {!correct && unavailable && !loading && !explanation && <p className="mt-1.5 text-sm text-muted">No AI explanation right now (the tutor isn&apos;t reachable), but the answer above is right.</p>}
          </div>
        </div>
        <button ref={btn} type="button" onClick={onContinue} className={`${correct ? 'btn-primary' : 'btn-danger'} w-full sm:w-auto sm:min-w-40`}>{continueLabel}</button>
      </div>
    </div>
  )
}

export function QuizSummary({ score, total, title, backHref, backLabel, secondary, perfectTitle }: {
  score: number; total: number; title: string; backHref: string; backLabel: string; secondary?: { href: string; label: string }; perfectTitle?: string
}) {
  const pct = total ? Math.round((score / total) * 100) : 0
  const perfect = score === total
  return (
    <main id="main" className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center px-4 py-10">
      <div className="card anim-rise w-full max-w-md p-8 text-center">
        <div className="mb-5 flex justify-center">
          <ProgressRing value={pct} size={132} stroke={10} tone={pct >= 60 ? 'ok' : 'warn'} label={`${pct} percent correct`}>
            <span className="text-3xl font-bold">{pct}%</span>
          </ProgressRing>
        </div>
        <h1 className="text-2xl font-bold">{perfect ? perfectTitle ?? 'Perfect!' : title}</h1>
        <p className="mt-1 text-muted">{score} of {total} correct</p>
        <p className="mt-3 text-sm text-subtle">{perfect ? 'Every answer right. Nicely done.' : pct >= 60 ? 'Solid. Replaying it will lock it in.' : 'Worth another pass. Mistakes you repeat go to your review queue.'}</p>
        <div className="mt-7 flex flex-col gap-3">
          <Link href={backHref} className="btn-primary">{backLabel}</Link>
          {secondary && <Link href={secondary.href} className="btn-secondary">{secondary.label}</Link>}
        </div>
      </div>
    </main>
  )
}
