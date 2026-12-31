'use client'

import { isPlayable, langAttr } from '@/lib/lang'
import { use, useState, useEffect, useRef } from 'react'
import { notFound } from 'next/navigation'
import { getCourse } from '@/content/courses'
import { LANGUAGES, targetFontClass } from '@/content/languages'
import { useTTS } from '@/lib/speech/useTTS'
import { useSTT } from '@/lib/speech/useSTT'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import { ProgressBar, ProgressRing } from '@/components/ui/bits'
import { StrictToggle } from '@/components/practice/StrictToggle'
import { useSettings } from '@/lib/practice/settings'
import { normalizeText } from '@/lib/practice/match'
import { scriptKey } from '@/lib/practice/cjk'
import type { PronunciationQuestN as PronunciationQuest } from '@/types'

// ── helpers ──────────────────────────────────────────────────────────────────

const stripAccents = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

async function gradePronunciation(
  languageCode: string,
  heard: string,
  target: string,
  respelling: string,
  english: string,
  strict = false
): Promise<{ correct: boolean; score: number; feedback: string }> {
  /** Strict mode needs a clearly good score, not just the grader's yes. */
  const STRICT_PASS = 80
  try {
    const res = await fetch('/api/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ languageCode, heard, target, respelling, english, strict }),
    })
    if (!res.ok) throw new Error('grade failed')
    const r = await res.json()
    if (strict && typeof r.score === 'number' && r.score < STRICT_PASS) return { ...r, correct: false }
    return r
  } catch {
    // fallback to simple match if API fails
    let correct: boolean
    if (languageCode === 'ko') {
      const h = heard.trim().toLowerCase().replace(/[^a-z가-힣]/g, '')
      const r = respelling.toLowerCase().replace(/[^a-z]/g, '')
      const t = target.replace(/[^가-힣]/g, '')
      // strict: the recognizer must have written the Korean word itself
      correct = strict ? h === t.toLowerCase() || h === r : h === r || h.includes(r) || r.includes(h)
    } else if (languageCode === 'ja' || languageCode === 'zh') {
      // Japanese / Chinese: the recognizer returns the written text. Compare scripts with spaces and punctuation removed
      // (kana folded for Japanese); for Mandarin also accept the toneless pinyin, never an empty string.
      const h = languageCode === 'ja' ? scriptKey(heard) : normalizeText(heard)
      const t = languageCode === 'ja' ? scriptKey(target) : normalizeText(target)
      correct = !!h && !!t && (strict ? h === t : h === t || h.includes(t) || t.includes(h))
    } else {
      // Latin-script languages: the recognizer returns the written word, so compare spellings without accents
      const h = stripAccents(heard.trim().toLowerCase()).replace(/[^a-z ]/g, '')
      const t = stripAccents(target.toLowerCase()).replace(/[^a-z ]/g, '')
      correct = strict ? h === t : h === t || h.includes(t)
    }
    return { correct, score: correct ? 80 : 20, feedback: correct ? 'Good job!' : 'Keep practicing!' }
  }
}

// ── QuestCard (lobby) ─────────────────────────────────────────────────────────

function QuestCard({
  quest,
  completed,
  onStart,
  index,
}: {
  quest: PronunciationQuest
  completed: boolean
  onStart: () => void
  index: number
}) {
  return (
    <li className="anim-rise" style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
      <div className={`card flex h-full flex-col gap-4 p-5 transition ${completed ? 'border-ok-line' : 'hover:border-accent-line'}`}>
        <div className="flex items-start gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface-2 text-2xl" aria-hidden>{quest.emoji}</span>
          <div className="min-w-0 flex-1">
            <h2 className="font-bold leading-snug">{quest.title}</h2>
            <p className="mt-0.5 text-sm text-muted">{quest.description}</p>
          </div>
          {completed && <span className="chip border-ok-line bg-ok-soft text-ok">✓ Done</span>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-accent">+{quest.xp} XP · {quest.words.length} words</span>
          <button onClick={onStart} className={completed ? 'btn-secondary min-h-10 px-4 py-2 text-xs' : 'btn-primary min-h-10 px-5 py-2 text-xs'}>
            {completed ? 'Retry' : 'Start quest'}
          </button>
        </div>
      </div>
    </li>
  )
}

// ── ActiveQuest ───────────────────────────────────────────────────────────────

function Waveform({ live }: { live: boolean }) {
  return (
    <div className="flex h-10 items-center justify-center gap-1" aria-hidden>
      {Array.from({ length: 17 }, (_, i) => (
        <span
          key={i}
          className={`w-1 rounded-full ${live ? 'wave-bar bg-red-500' : 'bg-line-strong'}`}
          style={{ height: live ? `${14 + ((i * 7) % 22)}px` : '6px', animationDelay: `${(i % 6) * 0.11}s` }}
        />
      ))}
    </div>
  )
}

function ActiveQuest({
  quest,
  lang,
  strict,
  onFinish,
}: {
  quest: PronunciationQuest
  lang: string
  strict: boolean
  onFinish: (score: number) => void
}) {
  const [idx, setIdx] = useState(0)
  const [result, setResult] = useState<'idle' | 'listening' | 'correct' | 'wrong' | 'error'>('idle')
  const [heard, setHeard] = useState('')
  const [feedback, setFeedback] = useState('')
  const [pct, setPct] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [supported, setSupported] = useState(true)
  const { speak, isSpeaking } = useTTS(lang)
  const { isListening, transcript, error, startListening, stopListening, clearTranscript } = useSTT(lang)
  const fontCls = targetFontClass(lang)
  const langTag = langAttr(lang)
  const wasListeningRef = useRef(false)

  const word = quest.words[idx]
  const total = quest.words.length
  const isLast = idx === total - 1

  useEffect(() => {
    setSupported('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
  }, [])

  // When recording stops, grade whatever was heard
  useEffect(() => {
    if (isListening) { wasListeningRef.current = true; return }
    if (!wasListeningRef.current) return
    wasListeningRef.current = false

    if (!transcript) { setResult('error'); return }

    const captured = transcript
    setHeard(captured)
    setResult('listening')

    gradePronunciation(lang, captured, word.target, word.respelling, word.english, strict).then(({ correct, feedback, score: graded }) => {
      setResult(correct ? 'correct' : 'wrong')
      setFeedback(feedback)
      setPct(typeof graded === 'number' ? Math.max(0, Math.min(100, Math.round(graded))) : correct ? 80 : 20)
      if (correct) setScore(s => s + 1)
      setStreak(s => correct ? s + 1 : 0)
    })
  }, [isListening, transcript, lang, word.target, word.respelling, word.english, strict])

  useEffect(() => {
    if (error) setResult('error')
  }, [error])

  function reset(next: 'idle') {
    clearTranscript()
    setHeard('')
    setFeedback('')
    setPct(null)
    setResult(next)
  }

  function handleListen() {
    wasListeningRef.current = false
    clearTranscript()
    setHeard('')
    setFeedback('')
    setPct(null)
    setResult('listening')
    startListening()
  }

  function handleNext() {
    reset('idle')
    if (isLast) {
      onFinish(score + (result === 'correct' ? 1 : 0))
    } else {
      setIdx(i => i + 1)
    }
  }

  const grading = result === 'listening' && !isListening && !!heard
  const micBlocked = !!error && /blocked/i.test(error)
  const verdictTone = result === 'correct' ? 'ok' : result === 'wrong' ? 'bad' : 'accent'

  return (
    <div className="mx-auto max-w-lg">
      {/* header */}
      <div className="mb-3 flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-sm font-medium text-muted">
          <span aria-hidden>{quest.emoji}</span>
          <span>{quest.title}</span>
          {strict && <span className="chip border-accent-line bg-accent-soft text-accent">Strict</span>}
        </h1>
        <span className="text-xs font-semibold tabular-nums text-subtle" aria-label={`Word ${idx + 1} of ${total}`}>{idx + 1} / {total}</span>
      </div>
      <ProgressBar value={(idx / total) * 100} label="Quest progress" className="mb-6" />

      {streak >= 2 && (
        <div className="mb-3 flex justify-center">
          <span className="chip anim-pop border-warn-line bg-warn-soft px-3 py-1 text-warn" role="status">🔥 {streak} in a row</span>
        </div>
      )}

      {!supported && (
        <div role="alert" className="mb-4 rounded-xl border border-warn-line bg-warn-soft p-3.5 text-sm">
          <p className="font-semibold">Speech recognition isn&apos;t available in this browser</p>
          <p className="mt-0.5 text-muted">Use Chrome or Edge on desktop or Android to be scored. You can still hear each word and practise it.</p>
        </div>
      )}

      {/* word card */}
      <section
        aria-label="Word to say"
        className={`card relative overflow-hidden p-5 text-center transition sm:p-7 ${
          result === 'correct' ? 'border-ok bg-ok-soft' : result === 'wrong' ? 'border-bad bg-bad-soft' : ''
        }`}
      >
        <p lang={langTag} className={`${word.target.length <= 5 ? 'text-7xl sm:text-8xl' : word.target.length <= 9 ? 'text-5xl sm:text-6xl' : 'text-3xl sm:text-4xl'} ${fontCls} font-bold leading-tight`}>{word.target}</p>
        <p className={`mt-3 text-base text-muted ${lang === 'ko' || lang === 'zh' ? '' : 'font-mono'}`}>{word.respelling}</p>
        <p className="text-sm text-subtle">{word.english}</p>
        {word.tip && (
          <p className="mx-auto mt-4 max-w-xs rounded-xl border border-accent-line bg-accent-soft px-3.5 py-2.5 text-sm leading-snug text-fg">
            <span aria-hidden>💡 </span>{word.tip}
          </p>
        )}
        <button
          onClick={() => speak(word.target)}
          disabled={isSpeaking}
          className="btn-secondary mt-5 min-h-10 px-4 py-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
          {isSpeaking ? 'Playing…' : 'Hear it'}
        </button>
      </section>

      {/* recording + result */}
      <section aria-label="Your attempt" className="mt-6">
        <div aria-live="polite" className="min-h-[6.5rem] sm:min-h-[8.5rem]">
          {(result === 'idle' || (result === 'listening' && isListening)) && (
            <div className="text-center">
              <Waveform live={isListening} />
              <p className={`mt-2 text-sm ${isListening ? 'font-semibold text-bad' : 'text-muted'}`}>
                {isListening ? 'Listening… say the word, then press Stop' : lang === 'ko' ? <>Press the mic and say <b lang="ko" className="font-korean text-fg">{word.respelling.replace(/-/g, '')}</b></> : 'Press the mic and say the word out loud'}
              </p>
              {isListening && transcript && (
                <p className="mx-auto mt-3 max-w-xs rounded-xl bg-surface-2 px-3 py-2 text-sm">
                  Heard: <span lang={langTag} className={`${fontCls} font-semibold`}>{transcript}</span>
                </p>
              )}
            </div>
          )}

          {grading && (
            <div className="flex flex-col items-center gap-3 py-3" aria-busy="true">
              <div className="skeleton h-14 w-14 rounded-full" />
              <p className="text-sm text-muted">Grading… <span lang={langTag} className={`${fontCls} text-fg`}>{heard}</span></p>
            </div>
          )}

          {(result === 'correct' || result === 'wrong') && pct !== null && (
            <div className="anim-pop flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 text-left">
              <ProgressRing value={pct} size={72} stroke={7} tone={verdictTone as 'ok' | 'bad'} label={`Score ${pct} out of 100`}>
                <span className="text-xl font-bold tabular-nums">{pct}</span>
              </ProgressRing>
              <div className="min-w-0 flex-1">
                <p className={`text-lg font-bold ${result === 'correct' ? 'text-ok' : 'text-bad'}`}>{result === 'correct' ? 'Correct!' : 'Not quite'}</p>
                {feedback && <p className="text-sm leading-snug text-muted">{feedback}</p>}
                <p className="mt-1 text-xs text-subtle">Heard: <span lang={langTag} className={`${fontCls} font-semibold text-fg`}>{heard}</span></p>
                {result === 'wrong' && <p className="mt-0.5 text-xs text-subtle">Target: <span lang={langTag} className={`${fontCls} font-semibold text-accent`}>{word.target}</span> · {word.respelling}</p>}
              </div>
            </div>
          )}

          {result === 'error' && (
            <div role="alert" className="rounded-2xl border border-warn-line bg-warn-soft p-4 text-sm">
              <p className="font-bold text-warn">{micBlocked ? 'Microphone is blocked' : error && /Chrome/i.test(error) ? 'No speech recognition here' : 'Nothing heard, try again'}</p>
              <p className="mt-1 leading-snug text-muted">
                {micBlocked
                  ? 'Click the lock icon in the address bar, allow the microphone, then try again.'
                  : error && /Chrome/i.test(error)
                    ? 'Use Chrome or Edge to be scored.'
                    : <>Say it out loud: <b lang={langTag} className={`${fontCls} text-fg`}>{lang === 'ko' ? word.respelling.replace(/-/g, '') : word.target}</b>. Speak clearly and close to your mic.</>}
              </p>
            </div>
          )}
        </div>

        {/* actions */}
        <div className="sticky bottom-[4.75rem] z-10 -mx-4 mt-4 flex flex-wrap items-center justify-center gap-3 bg-gradient-to-t from-bg via-bg/90 to-transparent px-4 pb-2 pt-4 md:static md:mx-0 md:mt-5 md:bg-none md:p-0">
          {(result === 'idle' || result === 'listening') && (
            !isListening ? (
              <button onClick={handleListen} disabled={grading || !supported} className="btn-primary h-16 min-w-44 rounded-full px-8 text-base">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
                Speak
              </button>
            ) : (
              <button onClick={stopListening} className="mic-live inline-flex h-16 min-w-44 items-center justify-center gap-2 rounded-full bg-red-700 px-8 text-base font-semibold text-white transition hover:bg-red-800">
                <span className="block h-4 w-4 rounded-sm bg-white" aria-hidden /> Stop &amp; grade
              </button>
            )
          )}
          {result === 'wrong' && (
            <>
              <button onClick={() => reset('idle')} className="btn-secondary">Try again</button>
              <button onClick={handleNext} className="btn-ghost">Skip →</button>
            </>
          )}
          {result === 'correct' && (
            <button onClick={handleNext} className="btn-primary min-w-44">{isLast ? 'Finish quest 🎉' : 'Next →'}</button>
          )}
          {result === 'error' && (
            <button onClick={() => reset('idle')} className="btn-primary">Try again</button>
          )}
        </div>
      </section>
    </div>
  )
}

// ── Results screen ────────────────────────────────────────────────────────────

function QuestResults({
  quest,
  score,
  onBack,
}: {
  quest: PronunciationQuest
  score: number
  onBack: () => void
}) {
  const total = quest.words.length
  const pct = Math.round((score / total) * 100)
  const passed = pct >= 60

  return (
    <div className="card anim-rise mx-auto max-w-sm p-8 text-center">
      <div className="mb-5 flex justify-center">
        <ProgressRing value={pct} size={128} stroke={10} tone={passed ? 'ok' : 'warn'} label={`${score} of ${total} words correct`}>
          <span className="text-2xl font-bold tabular-nums">{score}/{total}</span>
        </ProgressRing>
      </div>
      <h1 className="text-2xl font-bold">{passed ? 'Quest complete!' : 'Keep practicing!'}</h1>
      <p className="mt-1 text-sm text-muted">{quest.title} · {pct}% correct</p>
      {passed && <p className="mt-3 font-semibold text-accent">+{quest.xp} XP earned</p>}
      <div className="mt-7 flex justify-center gap-3">
        <button onClick={onBack} className="btn-secondary">← All quests</button>
        <button onClick={onBack} className="btn-primary">Retry</button>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PronunciationPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = use(params)
  const course = getCourse(lang)
  if (!course) notFound()

  const pronunciationQuests = course.pronunciationQuests
  const languageName = LANGUAGES.find(l => l.code === lang)?.name ?? 'the language'
  const accent = isPlayable(lang) ? lang : undefined

  const { settings } = useSettings()
  const [activeQuest, setActiveQuest] = useState<PronunciationQuest | null>(null)
  const [lastScore, setLastScore] = useState<number | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  function startQuest(quest: PronunciationQuest) {
    setActiveQuest(quest)
    setLastScore(null)
    setShowResults(false)
  }

  function finishQuest(score: number) {
    if (!activeQuest) return
    setLastScore(score)
    setShowResults(true)
    if (score / activeQuest.words.length >= 0.6) {
      setCompleted(prev => new Set([...prev, activeQuest.id]))
    }
  }

  function backToLobby() {
    setActiveQuest(null)
    setShowResults(false)
    setLastScore(null)
  }

  const xpEarned = [...completed].reduce((xp, id) => xp + (pronunciationQuests.find(q => q.id === id)?.xp ?? 0), 0)

  return (
    <div data-lang={accent} className="min-h-screen">
      <AppNav lang={accent} />
      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        {!activeQuest ? (
          <>
            <div className="mb-8">
              <p className="eyebrow">Pronunciation Quests</p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Speak {languageName}</h1>
              <p className="mt-2 max-w-xl text-muted">
                Each quest gives you {languageName} words to say out loud. The app listens and scores your pronunciation. Use Chrome for best results.
              </p>
            </div>

            <div className="mb-6"><StrictToggle context="pronunciation" /></div>

            {/* overall progress */}
            <div className="card mb-8 flex items-center gap-5 p-5">
              <ProgressRing value={(completed.size / pronunciationQuests.length) * 100} size={64} stroke={7} label={`${completed.size} of ${pronunciationQuests.length} quests done`}>
                <span className="text-sm font-bold tabular-nums">{completed.size}/{pronunciationQuests.length}</span>
              </ProgressRing>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">Overall progress</p>
                <p className="text-sm text-muted">{completed.size} of {pronunciationQuests.length} quests this session</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold tabular-nums text-accent">{xpEarned}</p>
                <p className="text-xs text-subtle">XP earned</p>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {pronunciationQuests.map((quest, i) => (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  index={i}
                  completed={completed.has(quest.id)}
                  onStart={() => startQuest(quest)}
                />
              ))}
            </ul>
          </>
        ) : showResults && lastScore !== null ? (
          <QuestResults quest={activeQuest} score={lastScore} onBack={backToLobby} />
        ) : (
          <>
            <button onClick={backToLobby} className="btn-ghost mb-4 min-h-10 px-3 py-2 text-xs">← All quests</button>
            <ActiveQuest key={activeQuest.id} quest={activeQuest} lang={lang} strict={settings.strictMode} onFinish={finishQuest} />
          </>
        )}
      </main>
      <TabBarSpacer />
    </div>
  )
}
