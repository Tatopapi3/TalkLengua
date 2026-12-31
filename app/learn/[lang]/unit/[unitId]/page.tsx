'use client'

import { langAttr } from '@/lib/lang'
import { notFound } from 'next/navigation'
import { useState, use } from 'react'
import { getCourse } from '@/content/courses'
import { targetFontClass } from '@/content/languages'
import { checkAnswer } from '@/lib/quiz/engine'
import { recordAttempt, completeLesson } from '@/lib/progress/store'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { LevelChip } from '@/components/ui/bits'
import { ChoiceGrid, FeedbackSheet, QuestionHeading, QuizSummary, QuizTopBar, StreakChip, TextAnswer } from '@/components/quiz/parts'
import { playCorrect, playWrong } from '@/lib/sounds'
import type { QuizQuestion } from '@/types'

export default function UnitPage({ params }: { params: Promise<{ lang: string; unitId: string }> }) {
  const { lang, unitId } = use(params)
  const unit = getCourse(lang)?.grammarUnits.find(u => u.id === unitId)
  if (!unit) notFound()
  const fontCls = targetFontClass(lang)

  const allQuestions: QuizQuestion[] = unit.lessons.flatMap(l => l.quiz as QuizQuestion[])

  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [fillInput, setFillInput] = useState('')
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [explanation, setExplanation] = useState<string | null>(null)
  const [loadingExplanation, setLoadingExplanation] = useState(false)
  const [explainFailed, setExplainFailed] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState(false)

  const currentQ = allQuestions[questionIndex]

  async function fetchExplanation(q: QuizQuestion, userAnswer: string) {
    setLoadingExplanation(true)
    setExplainFailed(false)
    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: q.id,
          questionText: q.prompt,
          correctAnswer: q.correctAnswer,
          userAnswer,
          grammarTopic: q.grammarTopic,
          languageCode: lang,
          cefrLevel: q.level,
        }),
      })
      const data = await res.json()
      setExplanation(data.explanation ?? null)
      if (!data.explanation) setExplainFailed(true)
    } catch {
      setExplanation(null)
      setExplainFailed(true)
    } finally {
      setLoadingExplanation(false)
    }
  }

  function submitAnswer(answer: string) {
    if (isCorrect !== null) return
    const correct = checkAnswer(currentQ, answer)
    setIsCorrect(correct)
    if (correct) {
      setScore(s => s + 1)
      setStreak(s => s + 1)
      playCorrect()
    } else {
      setStreak(0)
      playWrong()
      fetchExplanation(currentQ, answer)
    }
    recordAttempt({
      questionId: currentQ.id,
      lessonId: unit!.lessons.find(l => l.quiz.some(q => q.id === currentQ.id))?.id ?? unitId,
      languageCode: lang,
      grammarTopic: currentQ.grammarTopic,
      isCorrect: correct,
      timestamp: Date.now(),
    })
  }

  function handleSelect(option: string) {
    if (selected !== null) return
    setSelected(option)
    submitAnswer(option)
  }

  function handleFillSubmit() {
    if (isCorrect !== null) return
    submitAnswer(fillInput)
  }

  function handleNext() {
    if (questionIndex + 1 >= allQuestions.length) {
      unit!.lessons.forEach(l => completeLesson(l.id))
      setDone(true)
    } else {
      setQuestionIndex(i => i + 1)
      setSelected(null)
      setFillInput('')
      setIsCorrect(null)
      setExplanation(null)
      setExplainFailed(false)
    }
  }

  const langTag = langAttr(lang)

  if (done) {
    return (
      <div data-lang={lang}>
        <QuizTopBar backHref={`/learn/${lang}`} backLabel="Lessons" title={unit.title} />
        <QuizSummary score={score} total={allQuestions.length} title="Unit complete" backHref={`/learn/${lang}`} backLabel="Back to lessons" />
      </div>
    )
  }

  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar
        backHref={`/learn/${lang}`}
        backLabel="Lessons"
        title={unit.title}
        position={phase === 'quiz' ? questionIndex + 1 : undefined}
        total={phase === 'quiz' ? allQuestions.length : undefined}
        progress={phase === 'quiz' ? ((questionIndex + (isCorrect !== null ? 1 : 0)) / allQuestions.length) * 100 : undefined}
      />

      {phase === 'learn' ? (
        <main id="main" className="mx-auto max-w-3xl px-4 pb-32 pt-8 sm:px-6 sm:pt-12">
          <div className="flex items-center gap-2.5">
            <LevelChip level={unit.level} />
            <span className="eyebrow">Unit {unit.order}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{unit.title}</h1>
          <p lang={langTag} className={`${fontCls} mt-1.5 text-lg font-semibold text-accent`}>{unit.subtitle}</p>

          {/* Grammar explanation */}
          <section className="card anim-rise mt-8 overflow-hidden" aria-labelledby="rule-h">
            <div className="flex">
              <div className="w-1.5 shrink-0 bg-gradient-to-b from-accent to-accent-2" aria-hidden />
              <div className="min-w-0 p-6">
                <h2 id="rule-h" className="eyebrow mb-3">Grammar rule</h2>
                <div className="whitespace-pre-line text-[15.5px] leading-relaxed text-fg">{unit.explanation}</div>
              </div>
            </div>
          </section>

          {/* Examples */}
          <section className="mt-10" aria-labelledby="ex-h">
            <h2 id="ex-h" className="eyebrow mb-4">Examples</h2>
            <ul className="space-y-3">
              {unit.examples.map((ex, i) => (
                <li key={i} className="card anim-rise flex items-start gap-3 p-4" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="min-w-0 flex-1">
                    <p lang={langTag} className={`${fontCls} text-xl font-semibold leading-snug`}>{ex.target}</p>
                    {ex.reading && <p className="mt-0.5 text-sm font-medium text-accent">{ex.reading}</p>}
                    <p className="mt-1 text-sm text-muted">{ex.english}</p>
                  </div>
                  <SpeakButton text={ex.target} lang={lang} size="sm" label={`Hear: ${ex.target}`} />
                </li>
              ))}
            </ul>
          </section>

          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-xl" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
            <div className="mx-auto max-w-3xl sm:px-6">
              <button onClick={() => setPhase('quiz')} className="btn-primary w-full py-3.5 text-base">
                Start quiz · {allQuestions.length} questions →
              </button>
            </div>
          </div>
        </main>
      ) : (
        <main id="main" className="mx-auto max-w-2xl px-4 pb-72 pt-6 sm:px-6 sm:pt-8">
          <StreakChip streak={streak} />
          <QuestionHeading
            key={currentQ.id}
            topic={currentQ.grammarTopic}
            prompt={currentQ.prompt}
            translation={currentQ.promptTranslation}
            audio={currentQ.audio}
            lang={lang}
          />

          {currentQ.type === 'multiple_choice' && (
            <ChoiceGrid options={currentQ.options ?? []} correct={currentQ.correctAnswer} selected={selected} onSelect={handleSelect} lang={lang} wide={(currentQ.options ?? []).some(o => o.length > 18) || undefined} />
          )}

          {(currentQ.type === 'fill_blank' || currentQ.type === 'sentence_reorder') && (
            <TextAnswer
              key={`${currentQ.id}-answer`}
              value={fillInput}
              onChange={setFillInput}
              onSubmit={handleFillSubmit}
              disabled={isCorrect !== null}
              placeholder={currentQ.type === 'fill_blank' ? 'Type your answer…' : 'Type the correct sentence…'}
              lang={lang}
              label={currentQ.type === 'fill_blank' ? 'Your answer' : 'The correct sentence'}
            />
          )}
        </main>
      )}

      {phase === 'quiz' && isCorrect !== null && (
        <FeedbackSheet
          correct={isCorrect}
          answer={currentQ.correctAnswer}
          lang={lang}
          explanation={explanation}
          loading={loadingExplanation}
          unavailable={explainFailed}
          onContinue={handleNext}
        />
      )}
    </div>
  )
}
