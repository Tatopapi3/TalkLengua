'use client'

import { LANG_META, langAttr, type PlayableLang } from '@/lib/lang'
import { hasStrokes, isStrokeLang } from '@/lib/strokes'
import StrokeOrder from '@/components/strokes/StrokeOrder'
import { notFound } from 'next/navigation'
import { useState } from 'react'
import { getCourse } from '@/content/courses'
import { targetFontClass } from '@/content/languages'
import { checkAnswer } from '@/lib/quiz/engine'
import { recordAttempt, completeLesson } from '@/lib/progress/store'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { ChoiceGrid, FeedbackSheet, QuestionHeading, QuizSummary, QuizTopBar, StreakChip } from '@/components/quiz/parts'
import { playCorrect, playWrong } from '@/lib/sounds'
import type { QuizQuestion } from '@/types'

export default function SoundLessonView({ lang, lessonId }: { lang: string; lessonId: string }) {
  const course = getCourse(lang)
  const lesson = course?.soundLessons.find(l => l.id === lessonId)
  if (!course || !lesson) notFound()
  const fontCls = targetFontClass(lang)

  const [stroke, setStroke] = useState<string | null>(null)
  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [explanation, setExplanation] = useState<string | null>(null)
  const [loadingExplanation, setLoadingExplanation] = useState(false)
  const [explainFailed, setExplainFailed] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState(false)

  const questions: QuizQuestion[] = lesson.quiz
  const currentQ = questions[questionIndex]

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

  function handleSelect(option: string) {
    if (selected !== null) return
    setSelected(option)
    const correct = checkAnswer(currentQ, option)
    setIsCorrect(correct)
    if (correct) {
      setScore(s => s + 1)
      setStreak(s => s + 1)
      playCorrect()
    } else {
      setStreak(0)
      playWrong()
      fetchExplanation(currentQ, option)
    }
    recordAttempt({
      questionId: currentQ.id,
      lessonId: lessonId,
      languageCode: lang,
      grammarTopic: currentQ.grammarTopic,
      isCorrect: correct,
      timestamp: Date.now(),
    })
  }

  function handleNext() {
    if (questionIndex + 1 >= questions.length) {
      completeLesson(lessonId)
      setDone(true)
    } else {
      setQuestionIndex(i => i + 1)
      setSelected(null)
      setIsCorrect(null)
      setExplanation(null)
      setExplainFailed(false)
    }
  }

  const langTag = langAttr(lang)

  if (done) {
    return (
      <div data-lang={lang}>
        <QuizTopBar backHref={`/learn/${lang}`} backLabel="Lessons" title={lesson.title} />
        <QuizSummary score={score} total={questions.length} title="Lesson complete" perfectTitle="Perfect!" backHref={`/learn/${lang}`} backLabel="Back to lessons" />
      </div>
    )
  }

  return (
    <div data-lang={lang} className="min-h-screen">
      <QuizTopBar
        backHref={`/learn/${lang}`}
        backLabel="Lessons"
        title={lesson.title}
        position={phase === 'quiz' ? questionIndex + 1 : undefined}
        total={phase === 'quiz' ? questions.length : undefined}
        progress={phase === 'quiz' ? ((questionIndex + (selected !== null ? 1 : 0)) / questions.length) * 100 : undefined}
      />

      {phase === 'learn' ? (
        <main id="main" className="mx-auto max-w-3xl px-4 pb-32 pt-8 sm:px-6 sm:pt-12">
          <p className="eyebrow">{LANG_META[lang as PlayableLang]?.moduleLabel ?? 'Sounds & spelling'}</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{lesson.title}</h1>
          <p className="mt-2 text-muted">{lesson.description}</p>

          {lesson.intro && (
            <div className="card anim-rise mt-6 overflow-hidden">
              <div className="flex">
                <div className="w-1.5 shrink-0 bg-gradient-to-b from-accent to-accent-2" aria-hidden />
                <p className="p-5 text-[15px] leading-relaxed text-fg">{lesson.intro}</p>
              </div>
            </div>
          )}

          {stroke && isStrokeLang(lang) && (() => {
            const c = lesson.characters?.find(x => x.character === stroke)
            return (
              <div className="mt-8" id="stroke-panel">
                <StrokeOrder key={stroke} lang={lang} char={stroke} reading={c?.romanization} meaning={c?.type === 'kana' ? undefined : c?.note} onClose={() => setStroke(null)} />
              </div>
            )
          })()}

          {lesson.characters && lesson.characters.length > 0 && (
            <ul className={`mt-8 grid gap-3 ${LANG_META[lang as PlayableLang]?.cjk ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-5' : 'grid-cols-3 sm:grid-cols-5'}`} aria-label="Characters">
              {lesson.characters.map((char, i) => (
                <li key={char.character} className="card anim-rise flex flex-col items-center gap-1 p-3.5 text-center" style={{ animationDelay: `${Math.min(i, 12) * 25}ms` }}>
                  <span lang={langTag} className={`${fontCls} text-4xl font-bold leading-none text-fg`}>{char.character}</span>
                  <span className="text-xs font-medium text-muted">{char.romanization}</span>
                  {char.example && (
                    <span className="mt-1 text-xs leading-snug text-muted">
                      <span lang={langTag} className={`${fontCls} font-semibold text-fg`}>{char.example}</span>
                      {char.exampleReading && <span> · {char.exampleReading}</span>}
                      {char.exampleEnglish && <span className="block italic">{char.exampleEnglish}</span>}
                    </span>
                  )}
                  {char.note && <span className="text-[11px] leading-snug text-subtle">{char.note}</span>}
                  <span className="mt-1 flex items-center gap-1.5">
                    <SpeakButton text={char.character} lang={lang} size="sm" label={`Hear ${char.character}`} />
                    {isStrokeLang(lang) && hasStrokes(lang, char.character) && (
                      <button type="button" onClick={() => { setStroke(char.character); requestAnimationFrame(() => document.getElementById('stroke-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' })) }}
                        className="flex h-9 items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-3 text-xs font-semibold text-muted transition hover:border-accent-line hover:text-accent" aria-label={`Stroke order for ${char.character}`}>
                        <span aria-hidden>✍️</span> Strokes
                      </button>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {lesson.syllableExamples && (
            <ul className="mt-8 space-y-3" aria-label="Syllable examples">
              {lesson.syllableExamples.map(ex => (
                <li key={ex.result} className="card flex items-center gap-4 p-4">
                  <span lang={langTag} className={`${fontCls} min-w-14 text-center text-4xl font-bold text-accent`}>{ex.result}</span>
                  <div className="min-w-0 flex-1 text-sm text-muted">
                    <span className="font-semibold text-fg">{ex.components.join(' + ')}</span>
                    {' = '}
                    <span lang={langTag} className={fontCls}>{ex.result}</span>
                    {' · '}
                    {ex.romanization}
                    {' · '}
                    <span className="italic">{ex.meaning}</span>
                  </div>
                  <SpeakButton text={ex.result} lang={lang} size="sm" label={`Hear ${ex.result}`} />
                </li>
              ))}
            </ul>
          )}

          {lesson.entries && lesson.entries.length > 0 && (
            <section className="mt-8" aria-label="Sound guide">
              <p className="mb-4 rounded-xl border border-line bg-surface-2 px-4 py-3 text-xs leading-relaxed text-muted">
                {lang === 'zh'
                  ? <>Pinyin guide: the mark over the vowel is the tone: <b className="text-fg">ā</b> high and flat, <b className="text-fg">á</b> rising, <b className="text-fg">ǎ</b> dipping, <b className="text-fg">à</b> falling. No mark = neutral.</>
                  : <>Respelling guide: <b className="text-fg">CAPITALS</b> = stressed syllable · <b className="text-fg">~</b> = nasal vowel (let the air through your nose)</>}
              </p>
              <ul className="space-y-3">
                {lesson.entries.map((e, i) => (
                  <li key={e.spelling + e.example} className="card anim-rise flex items-start gap-4 p-4" style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}>
                    <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl border border-accent-line bg-accent-soft">
                      <span lang={langTag} className="text-2xl font-bold leading-none text-accent">{e.spelling}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p lang={langTag} className="text-lg font-semibold leading-snug">{e.example} <span className="text-sm font-normal text-muted" lang="en">· {e.exampleEnglish}</span></p>
                      <p className="mt-0.5 font-mono text-sm text-accent">{e.respelling}</p>
                      {e.note && <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.note}</p>}
                    </div>
                    <SpeakButton text={e.example} lang={lang} size="sm" label={`Hear ${e.example}`} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-xl" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
            <div className="mx-auto max-w-3xl sm:px-6">
              <button onClick={() => setPhase('quiz')} className="btn-primary w-full py-3.5 text-base">
                Start quiz · {questions.length} questions →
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
            hint="Choose the correct answer"
            prompt={currentQ.prompt}
            translation={currentQ.promptTranslation}
            audio={currentQ.audio}
            lang={lang}
            size="xl"
          />
          <ChoiceGrid options={currentQ.options ?? []} correct={currentQ.correctAnswer} selected={selected} onSelect={handleSelect} lang={lang} wide={(currentQ.options ?? []).some(o => o.length > 14) || undefined} />
        </main>
      )}

      {phase === 'quiz' && selected !== null && (
        <FeedbackSheet
          correct={!!isCorrect}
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
