'use client'
import { LANG_META, viaLabel, langAttr, langFont, type PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { VocabCard } from '@/types'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { ChoiceGrid, QuizTopBar } from '@/components/quiz/parts'
import { ProgressRing } from '@/components/ui/bits'
import { DailyGoal } from './DailyGoal'
import { useTTS } from '@/lib/speech/useTTS'
import { awardXp } from '@/lib/progress/store'
import { useSrs, updateSrs } from '@/lib/srs/store'
import { buildQueue, dueCount, GRADES, previewInterval, type Grade } from '@/lib/srs/scheduler'
import { applyReview, newLeftToday } from '@/lib/srs/state'
import { gradeTyped } from '@/lib/practice/match'
import { cardMeaningOptions, formatInterval } from '@/lib/practice/vocab'
import { hashSeed, mulberry32, shuffled } from '@/lib/practice/rng'
import { playCorrect, playWrong } from '@/lib/sounds'

type Mode = 'flashcard' | 'type' | 'listen'
const MODES: { id: Mode; label: string; blurb: string }[] = [
  { id: 'flashcard', label: 'Flashcards', blurb: 'See the word, flip, and rate how well you knew it' },
  { id: 'type', label: 'Type it', blurb: 'See the meaning, type the word' },
  { id: 'listen', label: 'Listen & choose', blurb: 'Hear the word, pick its meaning' },
]
const GRADE_LABEL: Record<Grade, { label: string; tone: string }> = {
  again: { label: 'Again', tone: 'border-bad-line bg-bad-soft text-bad' },
  hard: { label: 'Hard', tone: 'border-warn-line bg-warn-soft text-warn' },
  good: { label: 'Good', tone: 'border-ok-line bg-ok-soft text-ok' },
  easy: { label: 'Easy', tone: 'border-accent-line bg-accent-soft text-accent' },
}
const SESSION_MAX = 40

interface Props { lang: PlayableLang; deckId: string; title: string; cards: VocabCard[]; backHref: string }

export default function ReviewSession({ lang, deckId, title, cards, backHref }: Props) {
  const { srs, today, ready } = useSrs()
  const byId = useMemo(() => new Map(cards.map(c => [c.id, c])), [cards])
  const ids = useMemo(() => cards.map(c => c.id), [cards])
  const fontCls = langFont(lang)
  const langTag = langAttr(lang)

  const [mode, setMode] = useState<Mode>('flashcard')
  const [phase, setPhase] = useState<'intro' | 'study' | 'done'>('intro')
  const [practiceOnly, setPracticeOnly] = useState(false)
  const [queue, setQueue] = useState<string[]>([])
  const [pos, setPos] = useState(0)
  const [initial, setInitial] = useState(0)
  const [passed, setPassed] = useState(0)
  const [tally, setTally] = useState({ again: 0, hard: 0, good: 0, easy: 0 })
  // per-card UI state
  const [flipped, setFlipped] = useState(false)
  const [typed, setTyped] = useState('')
  const [typedResult, setTypedResult] = useState<ReturnType<typeof gradeTyped> | null>(null)
  const [picked, setPicked] = useState<string | null>(null)
  const continueRef = useRef<HTMLButtonElement>(null)
  const { speak } = useTTS(lang)

  const dueNow = ready ? dueCount(ids, srs.cards, today) : 0
  const newAvail = ready ? Math.min(ids.filter(id => !srs.cards[id]).length, newLeftToday(srs, today)) : 0

  const resetCard = () => { setFlipped(false); setTyped(''); setTypedResult(null); setPicked(null) }

  function start(practice: boolean) {
    const q = practice
      ? shuffled(ids, mulberry32(hashSeed(`${deckId}:${Date.now()}`))).slice(0, 20)
      : buildQueue(ids, srs.cards, today, { newLimit: newLeftToday(srs, today), max: SESSION_MAX })
    if (!q.length) return
    setPracticeOnly(practice)
    setQueue(q)
    setInitial(q.length)
    setPos(0)
    setPassed(0)
    setTally({ again: 0, hard: 0, good: 0, easy: 0 })
    resetCard()
    setPhase('study')
  }

  const current = phase === 'study' ? byId.get(queue[pos]) : undefined

  const grade = useCallback((g: Grade) => {
    const id = queue[pos]
    if (!id) return
    if (!practiceOnly) updateSrs(s => applyReview(s, id, g, today))
    const nextTally = { ...tally, [g]: tally[g] + 1 }
    setTally(nextTally)
    let nextQueue = queue
    let nextPassed = passed
    if (g === 'again') nextQueue = [...queue, id]
    else nextPassed = passed + 1
    setQueue(nextQueue)
    setPassed(nextPassed)
    resetCard()
    if (pos + 1 >= nextQueue.length) {
      awardXp(nextTally.good + nextTally.easy + nextTally.hard)
      setPhase('done')
    } else setPos(pos + 1)
  }, [queue, pos, practiceOnly, today, tally, passed])

  // keyboard: space/enter flips, 1-4 grade a flipped flashcard
  useEffect(() => {
    if (phase !== 'study' || mode !== 'flashcard') return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if ((t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) || e.metaKey || e.ctrlKey || e.altKey) return
      if (!flipped && (e.key === ' ' || e.key === 'Enter') && !(t && (t.tagName === 'BUTTON' || t.tagName === 'A'))) { e.preventDefault(); setFlipped(true); return }
      const i = Number(e.key) - 1
      if (flipped && i >= 0 && i < 4) grade(GRADES[i])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, mode, flipped, grade])

  // listen mode plays each word as it appears
  useEffect(() => {
    if (phase === 'study' && mode === 'listen' && current) void speak(current.target)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, current?.id])

  const options = useMemo(() => (current && mode === 'listen' ? cardMeaningOptions(current, cards) : []), [current, mode, cards])

  function checkTyped() {
    if (!current || typedResult || !typed.trim()) return
    const r = gradeTyped(typed, current.target, current.respelling, lang, { ignoreAccents: true, reading: current.reading })
    setTypedResult(r)
    if (r.correct) playCorrect(); else playWrong()
    setTimeout(() => continueRef.current?.focus(), 150)
  }

  function pickMeaning(o: string) {
    if (picked !== null || !current) return
    setPicked(o)
    if (o === current.english) playCorrect(); else playWrong()
    setTimeout(() => continueRef.current?.focus(), 150)
  }

  // ── intro ────────────────────────────────────────────────────────────────
  if (phase === 'intro') {
    const total = dueNow + newAvail
    return (
      <div data-lang={lang} className="min-h-screen">
        <QuizTopBar backHref={backHref} backLabel="Decks" title={title} />
        <main id="main" className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
          <p className="eyebrow">Vocabulary</p>
          <h1 className="mt-2 text-3xl font-bold">{title}</h1>
          <div className="card mt-6 flex items-center gap-5 p-5">
            <ProgressRing value={ready && ids.length ? ((ids.length - ids.filter(id => !srs.cards[id]).length) / ids.length) * 100 : 0} size={72} stroke={8} label="Words you have started">
              <span className="text-sm font-bold tabular-nums">{ready ? ids.length - ids.filter(id => !srs.cards[id]).length : 0}</span>
            </ProgressRing>
            <dl className="grid flex-1 grid-cols-3 gap-2 text-center">
              <div><dt className="text-xs text-subtle">Due now</dt><dd className="text-2xl font-bold tabular-nums text-warn">{dueNow}</dd></div>
              <div><dt className="text-xs text-subtle">New today</dt><dd className="text-2xl font-bold tabular-nums text-accent">{newAvail}</dd></div>
              <div><dt className="text-xs text-subtle">In this set</dt><dd className="text-2xl font-bold tabular-nums">{ids.length}</dd></div>
            </dl>
          </div>

          <fieldset className="mt-6">
            <legend className="eyebrow mb-3">How do you want to study?</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {MODES.map(m => (
                <label key={m.id} className={`cursor-pointer rounded-2xl border-2 p-4 transition focus-within:ring-2 focus-within:ring-accent ${mode === m.id ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent-line'}`}>
                  <input type="radio" name="mode" value={m.id} checked={mode === m.id} onChange={() => setMode(m.id)} className="sr-only" />
                  <span className="block font-semibold">{m.label}</span>
                  <span className="mt-1 block text-sm text-muted">{m.blurb}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {total > 0 ? (
              <button onClick={() => start(false)} className="btn-primary min-w-48" disabled={!ready}>Start · {Math.min(total, SESSION_MAX)} cards →</button>
            ) : (
              <p className="w-full rounded-xl border border-ok-line bg-ok-soft p-4 text-sm"><span className="font-semibold text-ok">All caught up.</span> Nothing is due and today&apos;s new-word limit is reached. Come back tomorrow, or practise now without changing your schedule.</p>
            )}
            <button onClick={() => start(true)} className={total > 0 ? 'btn-ghost' : 'btn-primary'}>Practise anyway (20 random cards)</button>
          </div>
          <div className="mt-8"><DailyGoal compact /></div>
        </main>
      </div>
    )
  }

  // ── done ─────────────────────────────────────────────────────────────────
  if (phase === 'done') {
    const knew = tally.good + tally.easy
    const attempts = tally.again + tally.hard + tally.good + tally.easy
    const pct = attempts ? Math.round((knew / attempts) * 100) : 0
    return (
      <div data-lang={lang} className="min-h-screen">
        <QuizTopBar backHref={backHref} backLabel="Decks" title={title} />
        <main id="main" className="mx-auto max-w-md px-4 py-10">
          <div className="card anim-rise p-8 text-center">
            <div className="mb-5 flex justify-center">
              <ProgressRing value={pct} size={120} stroke={10} tone={pct >= 70 ? 'ok' : 'warn'} label={`${pct} percent remembered`}><span className="text-2xl font-bold">{pct}%</span></ProgressRing>
            </div>
            <h1 className="text-2xl font-bold">Session complete</h1>
            <p className="mt-1 text-muted">{initial} cards · {attempts} answers</p>
            <ul className="mt-5 grid grid-cols-4 gap-2 text-center text-sm" aria-label="Answers by rating">
              {GRADES.map(g => (
                <li key={g} className={`rounded-xl border p-2 ${GRADE_LABEL[g].tone}`}><span className="block text-lg font-bold tabular-nums">{tally[g]}</span>{GRADE_LABEL[g].label}</li>
              ))}
            </ul>
            {practiceOnly && <p className="mt-4 text-xs text-subtle">Practice only: your review schedule was not changed.</p>}
            <div className="mt-7 flex flex-col gap-3">
              <button onClick={() => { setPhase('intro'); resetCard() }} className="btn-primary">Study more</button>
              <Link href={backHref} className="btn-secondary">Back to decks</Link>
            </div>
          </div>
          <div className="mt-6"><DailyGoal compact /></div>
        </main>
      </div>
    )
  }

  // ── study ────────────────────────────────────────────────────────────────
  if (!current) return null
  const answered = mode === 'flashcard' ? flipped : mode === 'type' ? typedResult !== null : picked !== null
  const wasCorrect = mode === 'type' ? !!typedResult?.correct : mode === 'listen' ? picked === current.english : false

  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar backHref={backHref} backLabel="Quit" title={title} position={Math.min(passed + 1, initial)} total={initial} progress={(passed / initial) * 100} />
      <main id="main" className="mx-auto max-w-2xl px-4 pb-44 pt-6 sm:px-6 sm:pt-8">
        {practiceOnly && <p className="mb-3 text-center text-xs font-semibold text-subtle">Practice only · schedule unchanged</p>}

        <div className="card anim-rise min-h-72 p-6 text-center sm:p-8" key={`${current.id}-${pos}`}>
          {mode === 'flashcard' && (
            <>
              <p className="eyebrow">{flipped ? 'Meaning' : 'What does this mean?'}</p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <p lang={langTag} className={`${fontCls} text-4xl font-bold leading-tight sm:text-5xl`}>{current.target}</p>
                <SpeakButton text={current.target} lang={lang} label={`Hear ${current.target}`} />
              </div>
              {flipped ? (
                <div className="anim-rise mt-6 space-y-3">
                  <p className="text-lg text-subtle">{current.respelling}</p>
                  <p className="text-2xl font-semibold">{current.english}</p>
                  <div className="mx-auto mt-4 max-w-md rounded-xl border border-line bg-surface-2 p-4 text-left">
                    <div className="flex items-start gap-2">
                      <p lang={langTag} className={`${fontCls} flex-1 text-lg font-medium`}>{current.example}</p>
                      <SpeakButton text={current.example} lang={lang} size="sm" label="Hear the example sentence" />
                    </div>
                    <p className="mt-1 text-sm text-muted">{current.exampleEnglish}</p>
                  </div>
                </div>
              ) : (
                <button onClick={() => setFlipped(true)} className="btn-secondary mt-10">Show answer <kbd className="ml-2 rounded border border-line-strong px-1.5 text-xs text-subtle">space</kbd></button>
              )}
            </>
          )}

          {mode === 'type' && (
            <>
              <p className="eyebrow">Type the {LANG_META[lang].name} for</p>
              <p className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{current.english}</p>
              {!typedResult ? (
                <form className="mx-auto mt-8 flex max-w-md flex-col gap-3" onSubmit={e => { e.preventDefault(); checkTyped() }}>
                  <label htmlFor="typed" className="sr-only">Your answer</label>
                  <input id="typed" autoFocus value={typed} onChange={e => setTyped(e.target.value)} lang={langTag} autoComplete="off" autoCapitalize="off" spellCheck={false}
                    placeholder={LANG_META[lang].typePlaceholder}
                    className={`${fontCls} min-h-14 rounded-2xl border-2 border-line-strong bg-sunken px-4 text-center text-lg text-fg placeholder:text-subtle focus:border-accent focus:outline-none`} />
                  <button type="submit" disabled={!typed.trim()} className="btn-primary min-h-12">Check</button>
                  <p className="text-xs text-subtle">{lang === 'ko' ? 'No Korean keyboard? The romanization (e.g. annyeonghaseyo) counts too.' : lang === 'ja' ? 'No Japanese keyboard? Romaji (e.g. arigatou) or hiragana counts too.' : lang === 'zh' ? 'No Chinese keyboard? Pinyin counts too: ni hao, nǐ hǎo or ni3 hao3.' : 'Missing accents are forgiven here, but you will be shown them.'}</p>
                </form>
              ) : (
                <div className="anim-rise mt-6 space-y-2" role="status">
                  <p className={`text-xl font-bold ${typedResult.correct ? 'text-ok' : 'text-bad'}`}>{typedResult.correct ? 'Correct!' : 'Not quite'}</p>
                  <div className="flex items-center justify-center gap-3">
                    <p lang={langTag} className={`${fontCls} text-3xl font-bold`}>{current.target}</p>
                    <SpeakButton text={current.target} lang={lang} label={`Hear ${current.target}`} />
                  </div>
                  <p className="text-subtle">{current.respelling}</p>
                  {typedResult.accentOnly && <p className="text-sm text-warn">{lang === 'zh' ? 'Watch the tones' : 'Watch the accents'}: it is written {current.target}.</p>}
                  {typedResult.viaRespelling && <p className="text-sm text-muted">{viaLabel(lang)} accepted. As written: {current.target}</p>}
                  {!typedResult.correct && <p className="text-sm text-muted">You typed: <span lang={langTag} className={fontCls}>{typed}</span></p>}
                  <p lang={langTag} className={`${fontCls} pt-2 text-sm text-muted`}>{current.example} · {current.exampleEnglish}</p>
                </div>
              )}
            </>
          )}

          {mode === 'listen' && (
            <>
              <p className="eyebrow">Listen, then choose the meaning</p>
              <div className="mt-5 flex justify-center">
                <SpeakButton text={current.target} lang={lang} label="Play the word again" />
              </div>
              {picked !== null && (
                <div className="anim-rise mt-5 space-y-1" role="status">
                  <p lang={langTag} className={`${fontCls} text-3xl font-bold`}>{current.target}</p>
                  <p className="text-subtle">{current.respelling}</p>
                  <p lang={langTag} className={`${fontCls} pt-2 text-sm text-muted`}>{current.example} · {current.exampleEnglish}</p>
                </div>
              )}
            </>
          )}
        </div>

        {mode === 'listen' && <div className="mt-5"><ChoiceGrid options={options} correct={current.english} selected={picked} onSelect={pickMeaning} lang={lang} optionsAreEnglish /></div>}
      </main>

      {/* bottom bar: grade buttons */}
      {answered && (
        <section aria-label={mode === 'flashcard' ? 'Rate your answer' : 'Next card'} className="anim-sheet fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur-xl" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6">
            {mode === 'flashcard' ? (
              <div className="grid grid-cols-4 gap-2" role="group" aria-label="How well did you know it?">
                {GRADES.map((g, i) => (
                  <button key={g} onClick={() => grade(g)} className={`flex min-h-16 flex-col items-center justify-center rounded-xl border-2 px-1 py-2 font-semibold transition hover:-translate-y-0.5 ${GRADE_LABEL[g].tone}`}>
                    <span>{GRADE_LABEL[g].label}</span>
                    <span className="text-xs font-normal opacity-80">{practiceOnly ? '' : formatInterval(previewInterval(srs.cards[current.id], g, today))}</span>
                    <span className="sr-only">, press {i + 1}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2 sm:flex-row">
                <button ref={continueRef} onClick={() => grade(wasCorrect ? 'good' : 'again')} className={`${wasCorrect ? 'btn-primary' : 'btn-danger'} flex-1`}>Continue</button>
                {wasCorrect && <button onClick={() => grade('easy')} className="btn-secondary sm:w-48">That was easy</button>}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
