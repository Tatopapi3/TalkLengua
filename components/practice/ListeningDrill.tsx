'use client'
import { LANG_META, viaLabel, langAttr, langFont, type PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { useMemo, useRef, useState } from 'react'
import type { CEFRLevel, ListeningItem } from '@/types'
import { ChoiceGrid, QuizTopBar } from '@/components/quiz/parts'
import { ProgressRing } from '@/components/ui/bits'
import { useTTS } from '@/lib/speech/useTTS'
import { recordListening } from '@/lib/progress/store'
import { useSettings } from '@/lib/practice/settings'
import { gradeTyped, wordsOf } from '@/lib/practice/match'
import { meaningOptions, tilesMatch, wordBank } from '@/lib/practice/listening'
import { shuffled } from '@/lib/practice/rng'
import { diffSentence, type Seg } from '@/lib/diff'
import { playCorrect, playWrong } from '@/lib/sounds'

type DrillMode = 'dictation' | 'meaning'
type Level = 'all' | CEFRLevel
const ROUND = 10
const SLOW = 0.65

function DiffLine({ words, tone, lang, spaced = true }: { words: Seg[][]; tone: 'bad' | 'ok'; lang: string; spaced?: boolean }) {
  return (
    <p lang={langAttr(lang)} className={`${langFont(lang)} text-lg leading-relaxed`}>
      {words.map((w, i) => (
        <span key={i}>
          {i > 0 && spaced ? ' ' : ''}
          {w.map((s, j) => s.changed
            ? <span key={j} className={tone === 'bad' ? 'rounded bg-bad-soft px-0.5 text-bad line-through' : 'rounded bg-ok-soft px-0.5 font-semibold text-ok'}>{s.text}</span>
            : <span key={j}>{s.text}</span>)}
        </span>
      ))}
    </p>
  )
}

export default function ListeningDrill({ lang, items, backHref }: { lang: PlayableLang; items: ListeningItem[]; backHref: string }) {
  const fontCls = langFont(lang)
  const langTag = langAttr(lang)
  const { settings, update } = useSettings()
  const { speak, isSpeaking } = useTTS(lang)

  const [phase, setPhase] = useState<'intro' | 'play' | 'done'>('intro')
  const [mode, setMode] = useState<DrillMode>('dictation')
  const [level, setLevel] = useState<Level>('all')
  const [input, setInput] = useState<'tiles' | 'type'>(LANG_META[lang].script ? 'tiles' : 'type')
  const [round, setRound] = useState<ListeningItem[]>([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [tiles, setTiles] = useState<number[]>([])
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<{ correct: boolean; answer: string; accentOnly?: boolean; viaRespelling?: boolean } | null>(null)
  const [picked, setPicked] = useState<string | null>(null)
  const continueRef = useRef<HTMLButtonElement>(null)

  const pool = useMemo(() => items.filter(i => level === 'all' || i.level === level), [items, level])
  const item = phase === 'play' ? round[idx] : undefined
  const bank = useMemo(() => (item ? wordBank(item, items) : []), [item, items])
  const options = useMemo(() => (item && mode === 'meaning' ? meaningOptions(item, items) : []), [item, mode, items])
  const levels: Level[] = ['all', ...(['A1', 'A2'] as CEFRLevel[]).filter(l => items.some(i => i.level === l))]

  function start() {
    const r = shuffled(pool, Math.random).slice(0, ROUND)
    setRound(r); setIdx(0); setScore(0); resetItem(); setPhase('play')
  }
  function resetItem() { setTiles([]); setTyped(''); setResult(null); setPicked(null) }
  const focusContinue = () => setTimeout(() => continueRef.current?.focus(), 150)

  function finish(correct: boolean) {
    if (!item) return
    recordListening(lang, correct)
    if (correct) { setScore(s => s + 1); playCorrect() } else playWrong()
    focusContinue()
  }

  function checkDictation() {
    if (!item || result) return
    if (input === 'tiles') {
      const chosen = tiles.map(i => bank[i])
      if (!chosen.length) return
      const ok = tilesMatch(chosen, item.target)
      setResult({ correct: ok, answer: chosen.join(LANG_META[lang].cjk ? '' : ' ') })
      finish(ok)
    } else {
      if (!typed.trim()) return
      const r = gradeTyped(typed, item.target, item.respelling, lang, { ignoreAccents: settings.ignoreAccents, reading: item.reading })
      setResult({ correct: r.correct, answer: typed.trim(), accentOnly: r.accentOnly, viaRespelling: r.viaRespelling })
      finish(r.correct)
    }
  }

  function pickMeaning(o: string) {
    if (!item || picked !== null) return
    setPicked(o)
    finish(o === item.english)
  }

  function next() {
    if (idx + 1 >= round.length) setPhase('done')
    else { setIdx(idx + 1); resetItem() }
  }

  // ── intro ────────────────────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div data-lang={lang} className="min-h-screen">
        <QuizTopBar backHref={backHref} backLabel="Practice" title="Listening" />
        <main id="main" className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
          <p className="eyebrow">Listening practice</p>
          <h1 className="mt-2 text-3xl font-bold">Train your ear</h1>
          <p className="mt-2 text-muted">Each round has {ROUND} sentences. Press play as many times as you like, and use the slow button when it goes by too fast.</p>

          <fieldset className="mt-6">
            <legend className="eyebrow mb-3">What do you want to do?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {([['dictation', 'Dictation', 'Hear a sentence and write it down'], ['meaning', 'Pick the meaning', 'Hear a sentence and choose what it means']] as const).map(([id, label, blurb]) => (
                <label key={id} className={`cursor-pointer rounded-2xl border-2 p-4 transition focus-within:ring-2 focus-within:ring-accent ${mode === id ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent-line'}`}>
                  <input type="radio" name="drill" value={id} checked={mode === id} onChange={() => setMode(id)} className="sr-only" />
                  <span className="block font-semibold">{label}</span><span className="mt-1 block text-sm text-muted">{blurb}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="eyebrow mb-3">Level</legend>
            <div className="flex flex-wrap gap-2">
              {levels.map(l => (
                <label key={l} className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition focus-within:ring-2 focus-within:ring-accent ${level === l ? 'border-accent bg-accent-soft text-accent' : 'border-line-strong bg-surface text-muted hover:border-accent-line'}`}>
                  <input type="radio" name="level" value={l} checked={level === l} onChange={() => setLevel(l)} className="sr-only" />
                  {l === 'all' ? 'All levels' : l}
                </label>
              ))}
            </div>
          </fieldset>

          {mode === 'dictation' && (
            <fieldset className="mt-6">
              <legend className="eyebrow mb-3">How do you want to answer?</legend>
              <div className="flex flex-wrap gap-2">
                {([['tiles', 'Tap the words'], ['type', LANG_META[lang].script ? `Type it (${LANG_META[lang].typePlaceholder})` : 'Type it']] as const).map(([id, label]) => (
                  <label key={id} className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition focus-within:ring-2 focus-within:ring-accent ${input === id ? 'border-accent bg-accent-soft text-accent' : 'border-line-strong bg-surface text-muted hover:border-accent-line'}`}>
                    <input type="radio" name="input" value={id} checked={input === id} onChange={() => setInput(id)} className="sr-only" />
                    {label}
                  </label>
                ))}
              </div>
              {LANG_META[lang].accentForgiving && input === 'type' && (
                <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" checked={settings.ignoreAccents} onChange={e => update({ ignoreAccents: e.target.checked })} className="h-5 w-5 accent-[var(--accent)]" />
                  <span>Forgive missing accents and umlauts (for example é / e). You will still be shown them.</span>
                </label>
              )}
            </fieldset>
          )}

          <button onClick={start} disabled={pool.length === 0} className="btn-primary mt-8 min-w-48">Start round →</button>
        </main>
      </div>
    )
  }

  if (phase === 'done') {
    const pct = round.length ? Math.round((score / round.length) * 100) : 0
    return (
      <div data-lang={lang}>
        <QuizTopBar backHref={backHref} backLabel="Practice" title="Listening" />
        <main id="main" className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center px-4 py-10">
          <div className="card anim-rise w-full max-w-md p-8 text-center">
            <div className="mb-5 flex justify-center">
              <ProgressRing value={pct} size={132} stroke={10} tone={pct >= 60 ? 'ok' : 'warn'} label={`${pct} percent correct`}><span className="text-3xl font-bold">{pct}%</span></ProgressRing>
            </div>
            <h1 className="text-2xl font-bold">{score === round.length ? 'Perfect ear!' : 'Round complete'}</h1>
            <p className="mt-1 text-muted">{score} of {round.length} correct</p>
            <div className="mt-7 flex flex-col gap-3">
              <button onClick={() => setPhase('intro')} className="btn-primary">Another round</button>
              <Link href={backHref} className="btn-secondary">Back to practice</Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!item) return null
  const answered = mode === 'dictation' ? result !== null : picked !== null
  const correct = mode === 'dictation' ? !!result?.correct : picked === item.english
  const diff = result && !result.correct ? diffSentence(result.answer, item.target) : null
  const targetWords = (item.tokens ?? wordsOf(item.target)).length

  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar backHref={backHref} backLabel="Quit" title={mode === 'dictation' ? 'Dictation' : 'Pick the meaning'} position={idx + 1} total={round.length} progress={((idx + (answered ? 1 : 0)) / round.length) * 100} />
      <main id="main" className="mx-auto max-w-2xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <div className="card p-6 text-center">
          <p className="eyebrow">Listen</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <button type="button" onClick={() => void speak(item.target)} className="btn-primary h-16 min-w-40 rounded-full px-7 text-base" aria-pressed={isSpeaking}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg> Play<span className="sr-only"> the sentence</span>
            </button>
            <button type="button" onClick={() => void speak(item.target, SLOW)} className="btn-secondary h-16 rounded-full px-6">
              <span aria-hidden>🐢</span> Slow<span className="sr-only"> playback</span>
            </button>
          </div>
          {mode === 'dictation' && <p className="mt-4 text-sm text-muted">{targetWords} {targetWords === 1 ? 'word' : 'words'} · {input === 'tiles' ? 'tap the words in the order you hear them' : 'type what you hear'}</p>}
        </div>

        {mode === 'dictation' && (
          <div className="mt-5">
            {input === 'tiles' ? (
              <>
                <div className="min-h-16 rounded-2xl border-2 border-dashed border-line-strong bg-sunken p-3" aria-label="Your sentence" role="group">
                  {tiles.length === 0 && <p className="px-1 py-2 text-sm text-subtle">Your sentence will appear here</p>}
                  <div className="flex flex-wrap gap-2">
                    {tiles.map((bi, pos) => (
                      <button key={`${bi}-${pos}`} type="button" disabled={!!result} onClick={() => setTiles(tiles.filter((_, p) => p !== pos))} lang={langTag}
                        className={`${fontCls} rounded-xl border-2 border-accent bg-accent-soft px-3.5 py-2 text-lg font-semibold`} aria-label={`Remove ${bank[bi]}`}>{bank[bi]}</button>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Word bank">
                  {bank.map((w, bi) => (
                    <button key={bi} type="button" disabled={tiles.includes(bi) || !!result} onClick={() => setTiles([...tiles, bi])} lang={langTag}
                      className={`${fontCls} rounded-xl border-2 border-line-strong bg-surface px-3.5 py-2 text-lg font-semibold transition hover:border-accent disabled:opacity-30`}>{w}</button>
                  ))}
                </div>
              </>
            ) : (
              <form onSubmit={e => { e.preventDefault(); checkDictation() }} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="dict" className="sr-only">What you heard</label>
                <input id="dict" autoFocus value={typed} onChange={e => setTyped(e.target.value)} disabled={!!result} lang={langTag} autoComplete="off" autoCapitalize="off" spellCheck={false}
                  placeholder={LANG_META[lang].script ? LANG_META[lang].typePlaceholder : 'Type what you hear'}
                  className={`${fontCls} min-h-14 flex-1 rounded-2xl border-2 border-line-strong bg-sunken px-4 text-lg text-fg placeholder:text-subtle focus:border-accent focus:outline-none disabled:opacity-60`} />
              </form>
            )}
            {!result && <button type="button" onClick={checkDictation} disabled={input === 'tiles' ? tiles.length === 0 : !typed.trim()} className="btn-primary mt-4 w-full">Check</button>}
          </div>
        )}

        {mode === 'meaning' && <div className="mt-5"><ChoiceGrid options={options} correct={item.english} selected={picked} onSelect={pickMeaning} lang={lang} optionsAreEnglish wide /></div>}

        {answered && (
          <section className={`anim-rise mt-6 rounded-2xl border-2 p-5 ${correct ? 'border-ok bg-ok-soft' : 'border-bad bg-bad-soft'}`} role="status" aria-live="polite">
            <p className={`text-lg font-bold ${correct ? 'text-ok' : 'text-bad'}`}>{correct ? 'Correct!' : 'Not quite'}</p>
            {diff && (
              <div className="mt-3 space-y-2">
                <div><p className="eyebrow mb-0.5">You wrote</p><DiffLine words={diff.original} tone="bad" lang={lang} spaced={diff.spaced} /></div>
                <div><p className="eyebrow mb-0.5">It was</p><DiffLine words={diff.corrected} tone="ok" lang={lang} spaced={diff.spaced} /></div>
              </div>
            )}
            {(!diff || mode === 'meaning') && <p lang={langTag} className={`${fontCls} mt-2 text-lg font-semibold`}>{item.target}</p>}
            <p className="mt-1 text-sm text-subtle">{item.respelling}</p>
            <p className="text-sm text-muted">{item.english}</p>
            {result?.accentOnly && <p className="mt-2 text-sm font-medium text-warn">{lang === 'zh' ? (result.correct ? 'Right sounds. Watch the tones: ' : 'Tones matter here: ') : (result.correct ? 'Right words. Watch the accents: ' : 'Accents matter here: ')}{item.target}</p>}
            {result?.viaRespelling && <p className="mt-2 text-sm text-muted">{viaLabel(lang)} accepted. As written: {item.target}</p>}
            <button ref={continueRef} onClick={next} className={`${correct ? 'btn-primary' : 'btn-danger'} mt-4 w-full sm:w-auto sm:min-w-40`}>{idx + 1 >= round.length ? 'See results' : 'Continue'}</button>
          </section>
        )}
      </main>
    </div>
  )
}
