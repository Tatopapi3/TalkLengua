import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getCourse } from '@/content/courses'
import { getPractice } from '@/content/practice'
import { cardMeaningOptions } from '@/lib/practice/vocab'
import PlacementTest, { type PlacementQuestion } from '@/components/practice/PlacementTest'
import type { QuizQuestion } from '@/types'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: `${LANGUAGES.find(l => l.code === lang)?.name ?? ''} placement test | TalkLengua` }
}

const PLACEABLE = new Set(['multiple_choice', 'fill_blank', 'sentence_reorder'])

export default async function PlacementPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  const course = getCourse(lang)
  const practice = getPractice(lang)
  if (!language || !course || !practice || !isPlayable(lang)) notFound()

  const units = course.grammarUnits.map(u => ({ id: u.id, title: u.title, level: u.level }))
  const bands = units.length

  // one difficulty band per grammar unit, in course order
  const questions: PlacementQuestion[] = course.grammarUnits.flatMap((u, band) =>
    u.lessons.flatMap(l => l.quiz.filter(q => PLACEABLE.has(q.type)).map(q => ({ id: q.id, band, kind: 'quiz' as const, question: q as QuizQuestion }))),
  )

  // vocabulary meaning questions: every 4th card, placed in the middle of its level's units
  const a1 = units.filter(u => u.level === 'A1').length || Math.ceil(bands / 2)
  const a2 = Math.max(1, bands - a1)
  const cards = practice.decks.flatMap(d => d.cards.map(c => ({ c, level: d.level })))
  const pool = cards.map(x => x.c)
  cards.forEach(({ c, level }, i) => {
    if (i % 4 !== 0) return
    const band = level === 'A1' ? Math.floor((a1 - 1) / 2) : Math.min(bands - 1, a1 + Math.floor((a2 - 1) / 2))
    questions.push({
      id: `${c.id}-placement`, band, kind: 'vocab',
      question: { id: `${c.id}-placement`, type: 'multiple_choice', prompt: c.target, promptTranslation: undefined, audio: c.target, options: cardMeaningOptions(c, pool), correctAnswer: c.english, grammarTopic: 'What does it mean?', level },
    })
  })

  return <PlacementTest lang={lang} name={language.name} units={units} questions={questions} />
}
