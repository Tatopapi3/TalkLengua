'use client'
import type { PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import type { QuizQuestion } from '@/types'
import { ChoiceGrid, FeedbackSheet, QuestionHeading, QuizTopBar, TextAnswer } from '@/components/quiz/parts'
import { LevelChip, ProgressRing } from '@/components/ui/bits'
import { checkAnswer } from '@/lib/quiz/engine'
import { pickNext, PLACEMENT_LENGTH, placementAccuracy, recommendedBand, recordAnswer, startPlacement, type PlacementState } from '@/lib/practice/placement'
import { clearPlacement, savePlacement, usePlacement } from '@/lib/practice/settings'
import { shuffled, mulberry32, hashSeed } from '@/lib/practice/rng'
import { playCorrect, playWrong } from '@/lib/sounds'

export interface PlacementQuestion { id: string; band: number; kind: 'quiz' | 'vocab'; question: QuizQuestion }
export interface PlacementUnit { id: string; title: string; level: string }

interface Props { lang: PlayableLang; name: string; units: PlacementUnit[]; questions: PlacementQuestion[] }

export default function PlacementTest({ lang, name, units, questions }: Props) {
  const router = useRouter()
  const previous = usePlacement(lang)
  const bands = units.length
  const [phase, setPhase] = useState<'intro' | 'test' | 'result'>('intro')
  const [state, setState] = useState<PlacementState>(() => startPlacement(bands))
  const [current, setCurrent] = useState<PlacementQuestion | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [fill, setFill] = useState('')
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  function begin() {
    const s = startPlacement(bands)
    setState(s)
    setCurrent(pickNext(questions, s) ?? null)
    setSelected(null); setFill(''); setIsCorrect(null)
    setPhase('test')
  }

  function submit(answer: string) {
    if (!current || isCorrect !== null) return
    const ok = checkAnswer(current.question, answer)
    setIsCorrect(ok)
    setState(recordAnswer(state, bands, current.id, current.band, ok))
    if (ok) playCorrect(); else playWrong()
  }

  function next() {
    if (state.history.length >= PLACEMENT_LENGTH) { setPhase('result'); return }
    const q = pickNext(questions, state)
    if (!q) { setPhase('result'); return }
    setCurrent(q); setSelected(null); setFill(''); setIsCorrect(null)
  }

  const options = useMemo(() => (current?.question.options ? shuffled(current.question.options, mulberry32(hashSeed(current.id))) : []), [current])

  // ── intro ────────────────────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div data-lang={lang} className="min-h-screen">
        <QuizTopBar backHref={`/learn/${lang}/practice`} backLabel="Practice" title="Placement test" />
        <main id="main" className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
          <p className="eyebrow">Placement test</p>
          <h1 className="mt-2 text-3xl font-bold">Where should you start in {name}?</h1>
          <p className="mt-3 text-muted">
            {PLACEMENT_LENGTH} questions that get harder when you answer right and easier when you answer wrong, drawn from the grammar units and vocabulary.
            It takes about 3 minutes. At the end you get a recommended starting unit, and you choose whether to skip the earlier ones.
          </p>
          <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-muted">
            <li>Guessing is fine; a lucky guess only moves you one step.</li>
            <li>It is a quick estimate, not an exam. You can always go back to any unit.</li>
            {lang === 'ko' && <li>You need to be able to read Hangul. If you cannot yet, start with the Hangul modules instead.</li>}
          </ul>
          {previous && <p className="mt-5 rounded-xl border border-line bg-surface-2 p-3 text-sm">Last result: start at <strong>{units.find(u => u.id === previous.unitId)?.title ?? 'Unit 1'}</strong> ({previous.accuracy}% correct).</p>}
          <button onClick={begin} className="btn-primary mt-8 min-w-48">Start the test →</button>
        </main>
      </div>
    )
  }

  // ── result ───────────────────────────────────────────────────────────────
  if (phase === 'result') {
    const band = recommendedBand(state, bands)
    const unit = units[band]
    const acc = placementAccuracy(state)
    const skipIds = units.slice(0, band).map(u => u.id)
    const save = (skip: boolean) => {
      savePlacement(lang, { unitId: unit.id, skipped: skip ? skipIds : [], accuracy: acc, takenAt: Date.now() })
      router.push(skip ? `/learn/${lang}/unit/${unit.id}` : `/learn/${lang}`)
    }
    return (
      <div data-lang={lang} className="min-h-screen">
        <QuizTopBar backHref={`/learn/${lang}/practice`} backLabel="Practice" title="Placement test" />
        <main id="main" className="mx-auto max-w-lg px-4 py-10">
          <div className="card anim-rise p-8 text-center">
            <div className="mb-5 flex justify-center">
              <ProgressRing value={acc} size={112} stroke={10} tone={acc >= 60 ? 'ok' : 'warn'} label={`${acc} percent correct`}><span className="text-2xl font-bold">{acc}%</span></ProgressRing>
            </div>
            <p className="eyebrow">Recommended start</p>
            <h1 className="mt-1 text-2xl font-bold">{band === 0 ? 'Start from the beginning' : unit.title}</h1>
            <p className="mt-1 flex items-center justify-center gap-2 text-sm text-muted"><LevelChip level={unit.level} /> Unit {band + 1} of {bands}</p>
            <p className="mt-4 text-sm text-muted">
              {band === 0
                ? 'The first unit is the right place for you. Nothing to skip.'
                : `You answered the earlier material well, so units 1 to ${band} can be skipped. They stay open if you want to review them later.`}
            </p>
            {lang === 'ko' && band > 0 && <p className="mt-2 text-xs text-subtle">The Hangul modules are never skipped automatically. Do them if you cannot read Korean yet.</p>}
            <div className="mt-7 flex flex-col gap-3">
              {band > 0 ? (
                <>
                  <button onClick={() => save(true)} className="btn-primary">Start at unit {band + 1} and skip {band === 1 ? 'unit 1' : `units 1-${band}`}</button>
                  <button onClick={() => save(false)} className="btn-secondary">Keep the full path (just mark the recommended unit)</button>
                </>
              ) : (
                <button onClick={() => save(false)} className="btn-primary">Begin unit 1</button>
              )}
              <button onClick={() => { clearPlacement(lang); begin() }} className="btn-ghost">Retake the test</button>
              <Link href={`/learn/${lang}`} className="text-sm font-medium text-muted hover:text-fg">Not now, back to the course</Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // ── test ─────────────────────────────────────────────────────────────────
  if (!current) return null
  const q = current.question
  const done = state.history.length
  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar backHref={`/learn/${lang}/practice`} backLabel="Quit" title="Placement test" position={Math.min(done + (isCorrect === null ? 1 : 0), PLACEMENT_LENGTH)} total={PLACEMENT_LENGTH} progress={(done / PLACEMENT_LENGTH) * 100} />
      <main id="main" className="mx-auto max-w-2xl px-4 pb-72 pt-6 sm:px-6 sm:pt-8">
        <QuestionHeading key={current.id} topic={current.kind === 'vocab' ? 'Vocabulary' : q.grammarTopic} prompt={q.prompt} translation={q.promptTranslation} audio={q.audio} lang={lang} />
        {q.type === 'multiple_choice' && (
          <ChoiceGrid options={options} correct={q.correctAnswer} selected={selected} onSelect={o => { if (selected === null) { setSelected(o); submit(o) } }} lang={lang} optionsAreEnglish={current.kind === 'vocab'} wide={options.some(o => o.length > 18) || undefined} />
        )}
        {(q.type === 'fill_blank' || q.type === 'sentence_reorder') && (
          <TextAnswer key={`${current.id}-a`} value={fill} onChange={setFill} onSubmit={() => submit(fill)} disabled={isCorrect !== null} placeholder={q.type === 'fill_blank' ? 'Type your answer…' : 'Type the correct sentence…'} lang={lang} label="Your answer" />
        )}
      </main>
      {isCorrect !== null && (
        <FeedbackSheet correct={isCorrect} answer={q.correctAnswer} lang={lang} explanation={null} loading={false} unavailable={false} onContinue={next} continueLabel={done >= PLACEMENT_LENGTH ? 'See my result' : 'Continue'} />
      )}
    </div>
  )
}
