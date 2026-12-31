'use client'
import { LANG_META, langAttr, langFont, type PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dialogue } from '@/types'
import { ChoiceGrid, QuizTopBar } from '@/components/quiz/parts'
import { LevelChip, ProgressRing } from '@/components/ui/bits'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { useTTS } from '@/lib/speech/useTTS'
import { recordStory } from '@/lib/progress/store'
import { glossKey } from '@/lib/practice/match'
import { hashSeed, mulberry32, shuffled } from '@/lib/practice/rng'
import { playCorrect, playWrong } from '@/lib/sounds'

const EDGE = /^([.,!?¿¡;:"'“”‘’…()。、，！？：；「」『』（）・～〜]*)(.*?)([.,!?¿¡;:"'“”‘’…()。、，！？：；「」『』（）・～〜]*)$/

interface Props { lang: PlayableLang; dialogue: Dialogue; backHref: string; nextHref?: string }

export default function StoryView({ lang, dialogue, backHref, nextHref }: Props) {
  const fontCls = langFont(lang)
  const langTag = langAttr(lang)
  const { speak, stop, isSpeaking } = useTTS(lang)
  const [phase, setPhase] = useState<'read' | 'quiz' | 'done'>('read')
  const [showRespelling, setShowRespelling] = useState(LANG_META[lang].script)
  const [shown, setShown] = useState<Set<number>>(new Set())
  const [sel, setSel] = useState<{ word: string; gloss: string } | null>(null)
  const [playing, setPlaying] = useState<number | null>(null)
  const runRef = useRef(0)

  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [gained, setGained] = useState(0)
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => () => { runRef.current++ }, [])

  async function playAll() {
    const run = ++runRef.current
    for (let i = 0; i < dialogue.lines.length; i++) {
      if (run !== runRef.current) return
      setPlaying(i)
      await speak(dialogue.lines[i].target)
    }
    if (run === runRef.current) setPlaying(null)
  }
  function stopAll() { runRef.current++; stop(); setPlaying(null) }

  const speakers = useMemo(() => [...new Set(dialogue.lines.map(l => l.speaker))], [dialogue])
  const q = dialogue.questions[qi]
  const options = useMemo(() => (q ? shuffled(q.options, mulberry32(hashSeed(q.id))) : []), [q])

  function pick(o: string) {
    if (picked !== null) return
    setPicked(o)
    if (o === q.correctAnswer) { setScore(s => s + 1); playCorrect() } else playWrong()
    setTimeout(() => nextRef.current?.focus(), 150)
  }
  function nextQuestion() {
    if (qi + 1 >= dialogue.questions.length) {
      const final = score
      setGained(recordStory(`${lang}:${dialogue.id}`, final, dialogue.questions.length))
      setPhase('done')
    } else { setQi(qi + 1); setPicked(null) }
  }

  if (phase === 'done') {
    const total = dialogue.questions.length
    return (
      <div data-lang={lang}>
        <QuizTopBar backHref={backHref} backLabel="Stories" title={dialogue.title} />
        <main id="main" className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center px-4 py-10">
          <div className="card anim-rise w-full max-w-md p-8 text-center">
            <div className="mb-5 flex justify-center">
              <ProgressRing value={(score / total) * 100} size={124} stroke={10} tone={score === total ? 'ok' : 'warn'} label={`${score} of ${total} correct`}><span className="text-2xl font-bold">{score}/{total}</span></ProgressRing>
            </div>
            <h1 className="text-2xl font-bold">{score === total ? 'You understood it all' : 'Story complete'}</h1>
            <p className="mt-1 text-muted">{dialogue.title}</p>
            <p className="mt-3 font-semibold text-accent">{gained > 0 ? `+${gained} XP` : 'Already earned the XP for this story'}</p>
            <div className="mt-7 flex flex-col gap-3">
              {nextHref && <Link href={nextHref} className="btn-primary">Next story →</Link>}
              <button onClick={() => { setPhase('read'); setQi(0); setPicked(null); setScore(0) }} className={nextHref ? 'btn-secondary' : 'btn-primary'}>Read it again</button>
              <Link href={backHref} className="btn-ghost">All stories</Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (phase === 'quiz') {
    return (
      <div data-lang={lang} className="min-h-screen">
        <QuizTopBar backHref={backHref} backLabel="Quit" title={dialogue.title} position={qi + 1} total={dialogue.questions.length} progress={((qi + (picked !== null ? 1 : 0)) / dialogue.questions.length) * 100} />
        <main id="main" className="mx-auto max-w-2xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
          <p className="eyebrow mb-2">Did you understand?</p>
          <h2 className="mb-8 text-2xl font-bold leading-snug">{q.prompt}</h2>
          <ChoiceGrid options={options} correct={q.correctAnswer} selected={picked} onSelect={pick} lang={lang} optionsAreEnglish wide />
          {picked !== null && (
            <div className="anim-rise mt-6" role="status" aria-live="polite">
              <p className={`text-lg font-bold ${picked === q.correctAnswer ? 'text-ok' : 'text-bad'}`}>{picked === q.correctAnswer ? 'Correct!' : `Not quite: ${q.correctAnswer}`}</p>
              <button ref={nextRef} onClick={nextQuestion} className="btn-primary mt-3 w-full sm:w-auto sm:min-w-40">{qi + 1 >= dialogue.questions.length ? 'Finish' : 'Next question'}</button>
            </div>
          )}
          <button onClick={() => setPhase('read')} className="btn-ghost mt-8">← Read the story again</button>
        </main>
      </div>
    )
  }

  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar backHref={backHref} backLabel="Stories" title={dialogue.title} />
      <main id="main" className="mx-auto max-w-2xl px-4 pb-48 pt-6 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-center gap-2.5"><LevelChip level={dialogue.level} /><span className="eyebrow">{dialogue.setting}</span></div>
        <h1 className="mt-2 text-3xl font-bold">{dialogue.emoji} {dialogue.title}</h1>
        <p className="mt-2 text-sm text-muted">Read or listen first. Tap any word to see what it means, tap “Translate” under a line to see it in English, then check your understanding.</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {isSpeaking || playing !== null
            ? <button onClick={stopAll} className="btn-secondary min-h-11 px-4">■ Stop</button>
            : <button onClick={() => void playAll()} className="btn-primary min-h-11 px-4">▶ Play all</button>}
          <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium">
            <input type="checkbox" checked={showRespelling} onChange={e => setShowRespelling(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
            {LANG_META[lang].respellingName === 'pronunciation' ? 'Show pronunciation' : `Show ${LANG_META[lang].respellingName}`}
          </label>
        </div>

        <ol className="mt-6 space-y-4" aria-label="Conversation">
          {dialogue.lines.map((l, i) => {
            const mine = speakers.indexOf(l.speaker) % 2 === 1
            const active = playing === i
            return (
              <li key={i} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[92%] rounded-2xl border-2 p-4 transition ${active ? 'border-accent bg-accent-soft' : mine ? 'border-accent-line bg-accent-soft/50' : 'border-line bg-surface'}`}>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-subtle">{l.speaker}</p>
                  <p lang={langTag} className={`${fontCls} flex flex-wrap items-baseline ${LANG_META[lang].cjk ? 'gap-x-0' : 'gap-x-1'} text-xl font-medium leading-relaxed`}>
                    {(l.tokens ?? l.target.split(/\s+/)).map((tok, ti) => {
                      const m = tok.match(EDGE)
                      const [pre, core, post] = m ? [m[1], m[2], m[3]] : ['', tok, '']
                      const key = glossKey(core)
                      const gloss = dialogue.glossary[key]
                      return (
                        <span key={ti} className="whitespace-nowrap">
                          {pre}
                          {gloss ? (
                            <button type="button" onClick={() => setSel({ word: core, gloss })} aria-label={`${core}: tap for meaning`}
                              className={`rounded px-0.5 underline decoration-dotted decoration-2 underline-offset-4 transition hover:bg-accent-soft ${sel?.word === core ? 'bg-accent-soft text-accent' : ''}`}>{core}</button>
                          ) : core}
                          {post}
                        </span>
                      )
                    })}
                    <SpeakButton text={l.target} lang={lang} size="sm" label={`Hear: ${l.target}`} />
                  </p>
                  {showRespelling && <p className="mt-1 text-sm text-subtle">{l.respelling}</p>}
                  {shown.has(i)
                    ? <p className="mt-1.5 text-sm italic text-muted">{l.english}</p>
                    : <button type="button" onClick={() => setShown(new Set(shown).add(i))} className="mt-1.5 text-sm font-semibold text-accent hover:underline">Translate</button>}
                </div>
              </li>
            )
          })}
        </ol>
      </main>

      {/* word card + continue */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 backdrop-blur-xl" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <div className="mx-auto max-w-2xl px-4 pt-3 sm:px-6">
          <div className="min-h-12" aria-live="polite">
            {sel ? (
              <div className="flex items-center gap-3 rounded-xl border border-accent-line bg-accent-soft px-4 py-2.5">
                <span lang={langTag} className={`${fontCls} text-lg font-bold`}>{sel.word}</span>
                <span className="flex-1 text-sm text-fg">{sel.gloss}</span>
                <SpeakButton text={sel.word} lang={lang} size="sm" label={`Hear ${sel.word}`} />
              </div>
            ) : <p className="py-3 text-center text-sm text-subtle">Tap an underlined word to see its meaning</p>}
          </div>
          <button onClick={() => { stopAll(); setPhase('quiz'); setQi(0); setPicked(null); setScore(0) }} className="btn-primary mb-1 mt-2 w-full py-3.5 text-base">Check my understanding · {dialogue.questions.length} questions →</button>
        </div>
      </div>
    </div>
  )
}
