'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getReviewQuestions } from '@/lib/progress/store'
import { allQuestionsByLanguage } from '@/content/courses'
import { checkAnswer } from '@/lib/quiz/engine'
import { AppNav } from '@/components/ui/AppNav'
import { PageSkeleton } from '@/components/ui/bits'
import { ChoiceGrid, FeedbackSheet, QuestionHeading, QuizSummary, QuizTopBar, TextAnswer } from '@/components/quiz/parts'
import type { QuizQuestion } from '@/types'

export default function ReviewPage() {
  const [reviewItems, setReviewItems] = useState<(QuizQuestion & { languageCode: string })[]>([])
  const [loaded, setLoaded] = useState(false)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [fillInput, setFillInput] = useState('')
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const toReview = getReviewQuestions()
    const allQuestions = allQuestionsByLanguage()
    const matched = toReview
      .map(r => allQuestions.find(x => x.question.id === r.questionId))
      .filter((x): x is NonNullable<typeof x> => x !== undefined)
      .map(x => ({ ...x.question, languageCode: x.languageCode }))
    setReviewItems(matched)
    setLoaded(true)
  }, [])

  const currentQ = reviewItems[index]

  function submitAnswer(answer: string) {
    if (isCorrect !== null) return
    const correct = checkAnswer(currentQ, answer)
    setIsCorrect(correct)
    if (correct) setScore(s => s + 1)
  }

  function handleNext() {
    if (index + 1 >= reviewItems.length) {
      setDone(true)
    } else {
      setIndex(i => i + 1)
      setSelected(null)
      setFillInput('')
      setIsCorrect(null)
    }
  }

  if (!loaded) {
    return (
      <div>
        <AppNav />
        <PageSkeleton />
      </div>
    )
  }

  if (reviewItems.length === 0) {
    return (
      <div>
        <AppNav />
        <main id="main" className="mx-auto flex min-h-[60vh] max-w-md items-center px-4 py-12">
          <div className="card anim-rise w-full p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-ok-line bg-ok-soft text-3xl" aria-hidden>🎉</div>
            <h1 className="text-2xl font-bold">Nothing to review yet</h1>
            <p className="mt-2 text-sm text-muted">Questions you get wrong two or more times collect here so you can practise them again. Complete a few lessons first.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/learn/ko" className="btn-primary">🇰🇷 Korean lessons</Link>
              <Link href="/learn/pt" className="btn-secondary">🇧🇷 Portuguese lessons</Link>
              <Link href="/learn/es" className="btn-secondary">🇪🇸 More languages</Link>
            </div>
          </div>
        </main>
        <div className="h-16 md:hidden" aria-hidden />
      </div>
    )
  }

  if (done) {
    return (
      <div>
        <QuizTopBar backHref="/progress" backLabel="Progress" title="Review queue" />
        <QuizSummary score={score} total={reviewItems.length} title="Review complete" backHref="/learn/ko" backLabel="Back to lessons" secondary={{ href: '/progress', label: 'View progress' }} />
      </div>
    )
  }

  const lang = currentQ.languageCode
  const choices = currentQ.type === 'multiple_choice' || currentQ.type === 'script_id'

  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar
        backHref="/progress"
        backLabel="Progress"
        title="Review queue"
        position={index + 1}
        total={reviewItems.length}
        progress={((index + (isCorrect !== null ? 1 : 0)) / reviewItems.length) * 100}
        tone="amber"
      />
      <main id="main" className="mx-auto max-w-2xl px-4 pb-72 pt-6 sm:px-6 sm:pt-8">
        <div className="mb-6 flex justify-center">
          <span className="chip border-warn-line bg-warn-soft px-3 py-1 text-warn">📋 Questions you&apos;ve missed 2+ times</span>
        </div>

        <QuestionHeading key={currentQ.id} topic={currentQ.grammarTopic} prompt={currentQ.prompt} audio={currentQ.audio} lang={lang} />

        {choices && (
          <ChoiceGrid
            options={currentQ.options ?? []}
            correct={currentQ.correctAnswer}
            selected={selected}
            onSelect={option => {
              if (selected) return
              setSelected(option)
              submitAnswer(option)
            }}
            lang={lang}
            wide
          />
        )}

        {(currentQ.type === 'fill_blank' || currentQ.type === 'sentence_reorder') && (
          <TextAnswer
            key={`${currentQ.id}-answer`}
            value={fillInput}
            onChange={setFillInput}
            onSubmit={() => submitAnswer(fillInput)}
            disabled={isCorrect !== null}
            placeholder="Type your answer…"
            lang={lang}
            label="Your answer"
          />
        )}
      </main>

      {isCorrect !== null && (
        <FeedbackSheet
          correct={isCorrect}
          answer={currentQ.correctAnswer}
          lang={lang}
          explanation={null}
          loading={false}
          unavailable={false}
          onContinue={handleNext}
          continueLabel={index + 1 >= reviewItems.length ? 'See results' : 'Next'}
        />
      )}
    </div>
  )
}
