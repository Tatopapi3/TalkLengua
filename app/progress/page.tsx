'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LANG_META, type PlayableLang } from '@/lib/lang'
import { getProgress, getWeakTopics, getAccuracy } from '@/lib/progress/store'
import { getDayStreak, getLast7Days } from '@/lib/progress/stats'
import { COURSE_LIST, getCourse } from '@/content/courses'
import { LANGUAGES } from '@/content/languages'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import { FlagTile, PageSkeleton, ProgressBar, ProgressRing } from '@/components/ui/bits'
import { PracticeStats } from '@/components/practice/PracticeStats'
import { useSrs } from '@/lib/srs/store'

export default function ProgressPage() {
  const [lang, setLang] = useState<PlayableLang>('ko')
  const [xp, setXp] = useState(0)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [accuracy, setAccuracy] = useState(0)
  const [weakTopics, setWeakTopics] = useState<{ topic: string; wrongCount: number }[]>([])
  const [totalAttempts, setTotalAttempts] = useState(0)
  const [streak, setStreak] = useState(0)
  const [week, setWeek] = useState<{ label: string; count: number; today: boolean }[]>([])
  const [loaded, setLoaded] = useState(false)
  const { srs } = useSrs()
  // vocabulary, listening and stories also count as having started, even before any lesson quiz
  const hasPractice = xp > 0 || Object.keys(srs.cards).length > 0

  useEffect(() => {
    const progress = getProgress()
    setXp(progress.xp)
    setCompletedLessons(progress.completedLessons)
    setTotalAttempts(progress.attempts.filter(a => (a.languageCode ?? 'ko') === lang).length)
    setAccuracy(getAccuracy(lang))
    setWeakTopics(getWeakTopics(lang))
    const mine = progress.attempts.filter(a => (a.languageCode ?? 'ko') === lang)
    setStreak(getDayStreak(mine))
    setWeek(getLast7Days(mine))
    setLoaded(true)
  }, [lang])

  const course = getCourse(lang)!
  const language = LANGUAGES.find(l => l.code === lang)!
  const soundLabel = lang === 'ko' ? 'Hangul modules' : 'Sound modules'
  const TOTAL_LESSONS = course.soundLessons.length + course.grammarUnits.length
  const completedHangul = course.soundLessons.filter(l => completedLessons.includes(l.id))
  const completedGrammar = course.grammarUnits.filter(u =>
    u.lessons.some(l => completedLessons.includes(l.id))
  )
  const completedCount = completedHangul.length + completedGrammar.length
  const completionPct = Math.round((completedCount / TOTAL_LESSONS) * 100)

  const maxDay = Math.max(1, ...week.map(w => w.count))
  const nextUnit = course.grammarUnits.find(u => !u.lessons.some(l => completedLessons.includes(l.id)))
  const nextModule = course.soundLessons.find(l => !completedLessons.includes(l.id))
  const nextHref = nextModule && completedHangul.length === 0 ? `/learn/${lang}/${course.soundsPath}/${nextModule.id}` : nextUnit ? `/learn/${lang}/unit/${nextUnit.id}` : nextModule ? `/learn/${lang}/${course.soundsPath}/${nextModule.id}` : null

  return (
    <div data-lang={lang} className="min-h-screen">
      <AppNav lang={lang} switcher={false} />
      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Your progress</p>
            <h1 className="mt-2 flex items-center gap-3 text-3xl font-bold sm:text-4xl">
              <FlagTile code={lang} flag={language.flag} size="md" /> {language.name}
            </h1>
          </div>
          <div className="inline-flex flex-wrap rounded-3xl border border-line-strong bg-surface p-1 text-sm" role="tablist" aria-label="Language">
            {COURSE_LIST.map(c => {
              const l = LANGUAGES.find(x => x.code === c.code)!
              const on = lang === c.code
              return (
                <button
                  key={c.code}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setLang(c.code as PlayableLang)}
                  data-lang={c.code}
                  className={`flex min-h-10 items-center gap-1.5 rounded-full px-3 font-semibold transition sm:px-4 ${on ? 'bg-accent-solid text-white' : 'text-muted hover:text-fg'}`}
                >
                  <span aria-hidden>{l.flag}</span> <span className="hidden sm:inline">{l.name}</span><span className="sr-only sm:hidden">{l.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {!loaded ? (
          <PageSkeleton />
        ) : completedCount === 0 && totalAttempts === 0 && !hasPractice ? (
          <div className="card anim-rise p-10 text-center">
            <div className="mb-4 flex justify-center"><FlagTile code={lang} flag={language.flag} size="lg" /></div>
            <h2 className="text-xl font-bold">Ready to start?</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">Finish your first lesson and your XP, accuracy and streak show up here.</p>
            <Link href={`/learn/${lang}`} className="btn-primary mt-6">Start learning →</Link>
          </div>
        ) : (
          <>
            {/* Summary */}
            <section className="card anim-rise mb-6 grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8" aria-label="Summary">
              <div className="flex items-center gap-5">
                <ProgressRing value={completionPct} size={112} stroke={10} label={`Course completion ${completionPct} percent`}>
                  <span className="text-2xl font-bold tabular-nums">{completionPct}%</span>
                </ProgressRing>
                <div>
                  <p className="text-sm font-semibold">Course completion</p>
                  <p className="text-sm text-muted">{completedCount} of {TOTAL_LESSONS} lessons</p>
                  {nextHref && <Link href={nextHref} className="mt-2 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline">Continue →</Link>}
                </div>
              </div>
              <div className="sm:border-l sm:border-line sm:pl-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tabular-nums">{streak}</span>
                  <span className="text-sm font-semibold text-muted">day streak {streak >= 3 ? '🔥' : ''}</span>
                </div>
                <div className="mt-3 flex h-16 items-end gap-2" role="img" aria-label={`Answers in the last 7 days: ${week.map(w => `${w.label} ${w.count}`).join(', ')}`}>
                  {week.map((w, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <div className="flex h-12 w-full items-end">
                        <div className={`w-full rounded-md transition-[height] duration-500 ${w.count ? 'bg-accent-solid' : 'bg-surface-2'}`} style={{ height: `${w.count ? 12 + (w.count / maxDay) * 88 : 10}%`, opacity: w.today || !w.count ? 1 : 0.7 }} />
                      </div>
                      <span className={`text-[10px] font-semibold ${w.today ? 'text-accent' : 'text-subtle'}`}>{w.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Stats grid */}
            <section className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4" aria-label="Stats">
              {[
                { label: 'XP earned', value: xp.toLocaleString(), icon: '⚡' },
                { label: 'Quiz accuracy', value: `${accuracy}%`, icon: '🎯' },
                { label: 'Questions answered', value: totalAttempts.toString(), icon: '📝' },
                { label: 'Lessons done', value: `${completedCount}/${TOTAL_LESSONS}`, icon: '✅' },
              ].map((st, i) => (
                <div key={st.label} className="card anim-rise p-5" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="text-xl" aria-hidden>{st.icon}</div>
                  <div className="mt-1 text-2xl font-bold tabular-nums">{st.value}</div>
                  <div className="text-xs text-muted">{st.label}</div>
                </div>
              ))}
            </section>

            {/* Per-part completion */}
            <section className="card mb-6 p-6" aria-labelledby="parts-h">
              <h2 id="parts-h" className="mb-4 font-semibold">Where you are</h2>
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted">{soundLabel}</span><span className="font-semibold tabular-nums">{completedHangul.length}/{course.soundLessons.length}</span></div>
                  <ProgressBar value={(completedHangul.length / course.soundLessons.length) * 100} label={soundLabel} />
                </div>
                <div>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted">Grammar units</span><span className="font-semibold tabular-nums">{completedGrammar.length}/{course.grammarUnits.length}</span></div>
                  <ProgressBar value={(completedGrammar.length / course.grammarUnits.length) * 100} label="Grammar units" />
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Unit map">
                {course.soundLessons.map(l => (
                  <li key={l.id} title={l.title} className={`flex h-7 min-w-7 items-center justify-center rounded-lg border px-1.5 text-[11px] font-bold ${completedLessons.includes(l.id) ? 'border-ok-line bg-ok-soft text-ok' : 'border-line bg-surface-2 text-subtle'}`}>
                    <span className="sr-only">{l.title}: {completedLessons.includes(l.id) ? 'done' : 'not done'}</span><span aria-hidden>{LANG_META[lang].glyph}</span>
                  </li>
                ))}
                <li aria-hidden className="mx-1 w-px self-stretch bg-line" />
                {course.grammarUnits.map((u, i) => {
                  const d = u.lessons.some(l => completedLessons.includes(l.id))
                  return (
                    <li key={u.id} title={u.title} className={`flex h-7 min-w-7 items-center justify-center rounded-lg border px-1.5 text-[11px] font-bold tabular-nums ${d ? 'border-ok-line bg-ok-soft text-ok' : 'border-line bg-surface-2 text-subtle'}`}>
                      <span className="sr-only">{u.title}: {d ? 'done' : 'not done'}</span><span aria-hidden>{i + 1}</span>
                    </li>
                  )
                })}
              </ul>
            </section>

            <PracticeStats lang={lang} />

            {/* Weak topics */}
            <section className="card mb-6 p-6" aria-labelledby="weak-h">
              <div className="mb-4 flex items-center justify-between">
                <h2 id="weak-h" className="font-semibold">Topics to review</h2>
                {weakTopics.length > 0 && <Link href="/review" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">Start review →</Link>}
              </div>
              {weakTopics.length === 0 ? (
                <p className="text-sm text-muted">{totalAttempts === 0 ? 'Complete some lessons to see your weak spots here.' : '🎉 No weak topics yet. Keep it up!'}</p>
              ) : (
                <ul className="divide-y divide-line">
                  {weakTopics.slice(0, 6).map(t => (
                    <li key={t.topic} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                      <span className="text-sm">{t.topic}</span>
                      <span className="chip shrink-0 border-bad-line bg-bad-soft text-bad">{t.wrongCount} mistake{t.wrongCount > 1 ? 's' : ''}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Completed lessons */}
            {completedCount > 0 && (
              <section className="card p-6" aria-labelledby="done-h">
                <h2 id="done-h" className="mb-3 font-semibold">Completed lessons</h2>
                <ul className="divide-y divide-line">
                  {completedHangul.map(l => (
                    <li key={l.id}>
                      <Link href={`/learn/${lang}/${course.soundsPath}/${l.id}`} className="group flex min-h-11 items-center gap-3 py-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ok-soft text-xs font-bold text-ok" aria-hidden>✓</span>
                        <span className="flex-1 text-sm transition group-hover:text-accent">{lang === 'ko' ? 'Hangul' : 'Sounds'}: {l.title}</span>
                        <span className="text-xs text-subtle">Replay →</span>
                      </Link>
                    </li>
                  ))}
                  {completedGrammar.map(u => (
                    <li key={u.id}>
                      <Link href={`/learn/${lang}/unit/${u.id}`} className="group flex min-h-11 items-center gap-3 py-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ok-soft text-xs font-bold text-ok" aria-hidden>✓</span>
                        <span className="flex-1 text-sm transition group-hover:text-accent">{u.title}</span>
                        <span className="text-xs text-subtle">Replay →</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </main>
      <TabBarSpacer />
    </div>
  )
}
