'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { getCourse } from '@/content/courses'
import { targetFontClass } from '@/content/languages'
import { checkAnswer } from '@/lib/quiz/engine'
import { recordAttempt, completeLesson } from '@/lib/progress/store'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { playCorrect, playWrong } from '@/lib/sounds'
import type { QuizQuestion } from '@/types'

export default function SoundLessonView({ lang, lessonId }: { lang: string; lessonId: string }) {
  const course = getCourse(lang)
  const lesson = course?.soundLessons.find(l => l.id === lessonId)
  if (!course || !lesson) notFound()
  const fontCls = targetFontClass(lang)

  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [explanation, setExplanation] = useState<string | null>(null)
  const [loadingExplanation, setLoadingExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState(false)

  const questions: QuizQuestion[] = lesson.quiz
  const currentQ = questions[questionIndex]

  async function fetchExplanation(q: QuizQuestion, userAnswer: string) {
    setLoadingExplanation(true)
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
    } catch {
      setExplanation(null)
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
    }
  }

  if (done) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-4">{score === questions.length ? '🎉' : '📚'}</div>
          <h1 className="text-3xl font-bold mb-2">
            {score === questions.length ? 'Perfect!' : 'Lesson Complete'}
          </h1>
          <p className="text-gray-400 mb-2">
            You got {score} of {questions.length} correct
          </p>
          <div className="text-4xl font-bold text-violet-400 mb-8">
            {Math.round((score / questions.length) * 100)}%
          </div>
          <div className="flex flex-col gap-3">
            <Link href={`/learn/${lang}`} className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Back to lessons
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link href={`/learn/${lang}`} className="text-gray-400 hover:text-white transition-colors text-sm">
          ← Back
        </Link>
        <span className="text-sm font-medium">{lesson.title}</span>
        <div className="flex items-center gap-3">
          {phase === 'quiz' && (
            <span className="text-sm text-gray-400">{questionIndex + 1} / {questions.length}</span>
          )}
          <ThemeToggle />
        </div>
      </nav>

      {phase === 'learn' ? (
        <div className="max-w-3xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
          <p className="text-gray-400 mb-6">{lesson.description}</p>
          {lesson.intro && (
            <div className="bg-gray-900 border border-white/10 rounded-2xl p-5 mb-8 text-gray-300 text-sm leading-relaxed">{lesson.intro}</div>
          )}

          {lesson.characters && lesson.characters.length > 0 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-10">
              {lesson.characters.map(char => (
                <div key={char.character} className="bg-gray-900 border border-white/10 rounded-xl p-4 text-center group relative">
                  <div className={`text-3xl ${fontCls} font-bold mb-1`}>{char.character}</div>
                  <div className="text-xs text-gray-400 mb-2">{char.romanization}</div>
                  <div className="flex justify-center">
                    <SpeakButton text={char.character} lang={lang} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {lesson.syllableExamples && (
            <div className="space-y-4 mb-10">
              {lesson.syllableExamples.map(ex => (
                <div key={ex.result} className="bg-gray-900 border border-white/10 rounded-xl p-5 flex items-center gap-4">
                  <div className={`text-3xl ${fontCls} font-bold text-violet-400`}>{ex.result}</div>
                  <div className="text-gray-400 flex-1">
                    <span className="text-white">{ex.components.join(' + ')}</span>
                    {' = '}
                    <span className={fontCls}>{ex.result}</span>
                    {' · '}
                    {ex.romanization}
                    {' · '}
                    <span className="text-gray-500 italic">{ex.meaning}</span>
                  </div>
                  <SpeakButton text={ex.result} lang={lang} size="sm" />
                </div>
              ))}
            </div>
          )}

          {lesson.entries && lesson.entries.length > 0 && (
            <div className="space-y-3 mb-10">
              <p className="text-xs text-gray-500">Respelling guide: <b className="text-gray-300">CAPITALS</b> = stressed syllable · <b className="text-gray-300">~</b> = nasal vowel (let the air through your nose)</p>
              {lesson.entries.map(e => (
                <div key={e.spelling + e.example} className="bg-gray-900 border border-white/10 rounded-xl p-4 flex items-start gap-4">
                  <div className="w-28 flex-shrink-0">
                    <div className="text-2xl font-bold text-violet-400 leading-tight">{e.spelling}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-semibold text-white">{e.example} <span className="text-sm font-normal text-gray-400">· {e.exampleEnglish}</span></p>
                    <p className="text-sm text-violet-300 font-mono mt-0.5">{e.respelling}</p>
                    {e.note && <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{e.note}</p>}
                  </div>
                  <SpeakButton text={e.example} lang={lang} size="sm" />
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => setPhase('quiz')}
            className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
          >
            Start Quiz ({questions.length} questions) →
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto px-6 pt-8 pb-52">
          {/* Progress bar */}
          <div className="w-full bg-gray-800 rounded-full h-2 mb-4">
            <div
              className="bg-violet-500 h-2 rounded-full transition-all"
              style={{ width: `${((questionIndex) / questions.length) * 100}%` }}
            />
          </div>

          {streak >= 3 && (
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-bold px-4 py-1.5 rounded-full">
                🔥 {streak} in a row!
              </span>
            </div>
          )}

          <p className="text-xs text-gray-500 uppercase tracking-widest mt-8 mb-2">{currentQ.grammarTopic}</p>
          <p className="text-lg font-semibold text-gray-300 mb-6">Choose the correct answer</p>
          <div className={`flex items-center gap-4 ${currentQ.promptTranslation ? 'mb-2' : 'mb-12'}`}>
            <span className={`${currentQ.prompt.length <= 4 ? 'text-5xl' : currentQ.prompt.length <= 16 ? 'text-3xl' : 'text-xl leading-snug'} ${fontCls} font-bold`}>{currentQ.prompt}</span>
            {(currentQ.audio ?? currentQ.prompt) !== '' && <SpeakButton text={currentQ.audio ?? currentQ.prompt} lang={lang} size="sm" />}
          </div>
          {currentQ.promptTranslation && <p className="text-gray-400 text-sm mb-10 italic">{currentQ.promptTranslation}</p>}

          <div className={`grid ${(currentQ.options ?? []).some(o => o.length > 14) ? 'grid-cols-1' : 'grid-cols-2'} gap-3`}>
            {currentQ.options?.map(option => {
              let cls = 'bg-gray-900 border-2 border-white/20 hover:border-violet-500 hover:bg-gray-800 cursor-pointer text-white'
              if (selected !== null) {
                if (option === currentQ.correctAnswer) cls = 'bg-violet-900/40 border-2 border-violet-500 text-violet-300 cursor-default'
                else if (option === selected) cls = 'bg-red-900/40 border-2 border-red-500 text-red-300 cursor-default'
                else cls = 'bg-gray-900 border-2 border-white/10 text-gray-600 cursor-default opacity-50'
              }
              return (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={`${cls} rounded-2xl px-5 py-6 text-center font-semibold ${option.length > 14 ? 'text-base' : 'text-lg'} ${fontCls} transition-all`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Fixed bottom feedback panel */}
      {phase === 'quiz' && selected !== null && (
        <div className={`fixed bottom-0 left-0 right-0 border-t px-6 py-5 backdrop-blur-sm ${
          isCorrect ? 'bg-violet-950/95 border-violet-800' : 'bg-red-950/95 border-red-800'
        }`}>
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 ${
                isCorrect ? 'bg-violet-500' : 'bg-red-500'
              }`}>
                {isCorrect ? '✓' : '✗'}
              </div>
              <div className="min-w-0">
                <p className={`font-bold text-xl ${isCorrect ? 'text-violet-300' : 'text-red-400'}`}>
                  {isCorrect ? 'Excellent!' : 'Incorrect'}
                </p>
                {!isCorrect && (
                  <p className="text-sm text-gray-300 mt-0.5">
                    Answer: <span className={`${fontCls} font-bold text-white`}>{currentQ.correctAnswer}</span>
                  </p>
                )}
                {loadingExplanation && <p className="text-sm text-gray-400 italic mt-1">Getting explanation…</p>}
                {explanation && <p className="text-sm text-gray-300 mt-1 leading-relaxed">{explanation}</p>}
              </div>
            </div>
            <button
              onClick={handleNext}
              className={`flex-shrink-0 px-8 py-4 rounded-2xl font-bold text-white uppercase tracking-wide transition-colors ${
                isCorrect ? 'bg-violet-600 hover:bg-violet-500' : 'bg-red-500 hover:bg-red-400'
              }`}
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
