import { notFound } from 'next/navigation'
import Link from 'next/link'
import { LANGUAGES } from '@/content/languages'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { getCourse } from '@/content/courses'

export default async function LearnPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  if (!language) notFound()

  const course = getCourse(lang)

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">💬</span>
          <span className="text-xl font-bold tracking-tight">TalkLengua</span>
        </Link>
        <div className="flex items-center gap-3 text-sm text-gray-400">
          <span>{language.flag} {language.name}</span>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{language.flag}</span>
            <div>
              <h1 className="text-3xl font-bold">{language.name}</h1>
              <p className="text-gray-400">{language.nativeName} · {language.cefr.join('–')}</p>
            </div>
          </div>
          {course && <p className="text-gray-400 mt-4 max-w-xl">{course.ui.intro}</p>}
        </div>

        {course && (
          <>
            {/* Pronunciation Quests banner */}
            <Link
              href={`/learn/${lang}/pronunciation`}
              className="flex items-center justify-between bg-gradient-to-r from-violet-600/20 to-blue-600/10 border border-violet-500/30 hover:border-violet-500/60 rounded-2xl p-5 mb-10 group transition-all"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">🎤</span>
                <div>
                  <p className="font-bold group-hover:text-violet-300 transition-colors">Pronunciation Quests</p>
                  <p className="text-sm text-gray-400">{course.ui.pronunciationBlurb}</p>
                </div>
              </div>
              <span className="text-violet-400 text-sm font-semibold flex-shrink-0">Start →</span>
            </Link>

            {/* AI conversation banner */}
            <Link
              href={course.conversationHref}
              className="flex items-center justify-between bg-gradient-to-r from-emerald-600/15 to-teal-600/10 border border-emerald-500/30 hover:border-emerald-500/60 rounded-2xl p-5 mb-10 group transition-all -mt-4"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">🎙️</span>
                <div>
                  <p className="font-bold group-hover:text-emerald-300 transition-colors">AI Conversation Partner</p>
                  <p className="text-sm text-gray-400">Chat in {language.name} about everyday scenarios and get corrections</p>
                </div>
              </div>
              <span className="text-emerald-400 text-sm font-semibold flex-shrink-0">Talk →</span>
            </Link>

            {/* Sound / script module */}
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {course.ui.soundsBadge}
                </div>
                <h2 className="text-xl font-bold">{course.ui.soundsHeading}</h2>
              </div>
              <p className="text-gray-400 text-sm mb-6">
                {course.ui.soundsBlurb}
              </p>
              <div className={`grid ${course.soundLessons.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4`}>
                {course.soundLessons.map((lesson, i) => (
                  <Link
                    key={lesson.id}
                    href={`/learn/${lang}/${course.soundsPath}/${lesson.id}`}
                    className="bg-gray-900 hover:bg-gray-800 border border-white/10 hover:border-violet-500/50 rounded-2xl p-5 transition-all group"
                  >
                    <div className="text-2xl mb-3">
                      {course.ui.soundIcons[i] ?? '🔤'}
                    </div>
                    <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors mb-1">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-gray-500">{lesson.description}</p>
                    <div className="mt-4 text-xs text-violet-400 font-medium">
                      {lesson.quiz.length} quiz questions →
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Grammar Units */}
            <section>
              <h2 className="text-xl font-bold mb-2">Grammar Units</h2>
              <p className="text-gray-400 text-sm mb-6">
                Explicit grammar instruction — rule first, then practice.
              </p>
              <div className="space-y-3">
                {course.grammarUnits.map((unit, i) => (
                  <Link
                    key={unit.id}
                    href={`/learn/${lang}/unit/${unit.id}`}
                    className="flex items-center gap-4 bg-gray-900 hover:bg-gray-800 border border-white/10 hover:border-violet-500/50 rounded-2xl p-5 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-800 group-hover:bg-violet-900/50 flex items-center justify-center text-sm font-bold text-gray-400 group-hover:text-violet-300 transition-all flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors">
                          {unit.title}
                        </h3>
                        <span className="text-xs bg-gray-800 text-gray-500 px-2 py-0.5 rounded-full flex-shrink-0">
                          {unit.level}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">{unit.subtitle}</p>
                    </div>
                    <div className="text-xs text-gray-600 group-hover:text-violet-400 transition-colors flex-shrink-0">
                      {unit.lessons.reduce((acc, l) => acc + l.quiz.length, 0)} questions →
                    </div>
                  </Link>
                ))}

                {/* Locked placeholder units (Korean's roadmap) */}
                {Array.from({ length: course.ui.comingUnits }, (_, i) => (
                  <div
                    key={`locked-${i}`}
                    className="flex items-center gap-4 bg-gray-900/50 border border-white/5 rounded-2xl p-5 opacity-50 cursor-not-allowed"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-sm font-bold text-gray-600 flex-shrink-0">
                      {String(i + course.grammarUnits.length + 1).padStart(2, '0')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="h-4 bg-gray-800 rounded w-40" />
                        <span className="text-xs bg-gray-800 text-gray-600 px-2 py-0.5 rounded-full">
                          {i < 4 ? 'A2' : i < 8 ? 'B1' : 'B2'}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-800 rounded w-56 mt-2" />
                    </div>
                    <span className="text-xs text-gray-700">🔒 Coming soon</span>
                  </div>
                ))}

                {course.ui.comingUnits === 0 && (
                  <div className="bg-gray-900/50 border border-dashed border-white/10 rounded-2xl p-5 text-sm text-gray-500">
                    <span className="font-semibold text-gray-400">Coming next:</span> the past tense (pretérito perfeito), more verbs and A2 units on food, travel and daily life.
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {!course && (
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-10 text-center">
            <div className="text-5xl mb-4">{language.flag}</div>
            <h2 className="text-xl font-semibold mb-2">{language.name} — Coming Soon</h2>
            <p className="text-gray-400 max-w-md mx-auto text-sm">
              {language.name} is coming later. Korean and Portuguese are playable now, with lessons,
              pronunciation practice and an AI conversation partner.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-6">
              <Link href="/learn/ko" className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-medium transition-colors text-sm">
                🇰🇷 Learn Korean →
              </Link>
              <Link href="/learn/pt" className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-medium transition-colors text-sm">
                🇧🇷 Learn Portuguese →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
