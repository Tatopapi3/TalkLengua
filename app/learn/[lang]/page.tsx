import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import Link from 'next/link'
import { LANGUAGES } from '@/content/languages'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import CourseView from '@/components/learn/CourseView'
import { FlagTile } from '@/components/ui/bits'
import { getCourse } from '@/content/courses'
import { getPractice } from '@/content/practice'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  return { title: language ? `Learn ${language.name} | TalkLengua` : 'TalkLengua' }
}

export default async function LearnPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  if (!language) notFound()

  const course = getCourse(lang)
  const practice = getPractice(lang)
  const accent = isPlayable(lang) ? lang : undefined

  return (
    <div data-lang={accent} className="min-h-screen">
      <AppNav lang={accent} />

      {course && accent ? (
        <CourseView
          lang={accent}
          flag={language.flag}
          name={language.name}
          nativeName={language.nativeName}
          levels={language.cefr.join('–')}
          intro={course.ui.intro}
          soundsPath={course.soundsPath}
          soundsBadge={course.ui.soundsBadge}
          soundsHeading={course.ui.soundsHeading}
          soundsBlurb={course.ui.soundsBlurb}
          modules={course.soundLessons.map((l, i) => ({ id: l.id, title: l.title, description: l.description, questions: l.quiz.length, icon: course.ui.soundIcons[i] ?? '🔤' }))}
          units={course.grammarUnits.map(u => ({ id: u.id, title: u.title, subtitle: u.subtitle, level: u.level, questions: u.lessons.reduce((acc, l) => acc + l.quiz.length, 0), lessonIds: u.lessons.map(l => l.id) }))}
          quests={course.pronunciationQuests.length}
          pronunciationBlurb={course.ui.pronunciationBlurb}
          conversationHref={course.conversationHref}
          comingNext={course.ui.comingNext}
          comingUnits={course.ui.comingUnits}
          practice={{ decks: practice?.decks.length ?? 0, cards: practice?.decks.reduce((n, d) => n + d.cards.length, 0) ?? 0, listening: practice?.listening.length ?? 0, stories: practice?.dialogues.length ?? 0 }}
        />
      ) : (
        <main id="main" className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <div className="card anim-rise p-10 text-center">
            <div className="mb-4 flex justify-center"><span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-line bg-surface-2 text-5xl" aria-hidden>{language.flag}</span></div>
            <h1 className="text-2xl font-bold">{language.name} is coming later</h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Korean, Portuguese, Spanish, French, German and Italian are playable now, with lessons, pronunciation practice and an AI conversation partner.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/learn/ko" className="btn-primary" data-lang="ko"><FlagTile code="ko" flag="🇰🇷" size="sm" /> Learn Korean</Link>
              <Link href="/learn/pt" className="btn-primary" data-lang="pt"><FlagTile code="pt" flag="🇧🇷" size="sm" /> Learn Portuguese</Link>
            </div>
          </div>
        </main>
      )}
      <TabBarSpacer />
    </div>
  )
}
