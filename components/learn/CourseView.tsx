'use client'
import { langAttr, langFont, type PlayableLang } from '@/lib/lang'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getProgress } from '@/lib/progress/store'
import { FlagTile, LevelChip, ProgressRing } from '@/components/ui/bits'
import { PracticeCards, type PracticeCounts } from '@/components/practice/PracticeCards'
import { usePlacement } from '@/lib/practice/settings'

export interface SlimModule { id: string; title: string; description: string; questions: number; icon: string }
export interface SlimUnit { id: string; title: string; subtitle: string; level: string; questions: number; lessonIds: string[] }

interface Props {
  lang: PlayableLang
  flag: string
  name: string
  nativeName: string
  levels: string
  intro: string
  soundsPath: string
  soundsBadge: string
  soundsHeading: string
  soundsBlurb: string
  modules: SlimModule[]
  units: SlimUnit[]
  quests: number
  pronunciationBlurb: string
  conversationHref: string
  comingNext: string
  comingUnits: number
  practice: PracticeCounts
}

/** The course home: a header with overall progress, two practice cards, the sound modules and the grammar path. */
export default function CourseView(p: Props) {
  const [done, setDone] = useState<Set<string>>(new Set())
  const [xp, setXp] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const pr = getProgress()
    setDone(new Set(pr.completedLessons))
    setXp(pr.xp)
    setReady(true)
  }, [])

  const placement = usePlacement(p.lang)
  const skipped = new Set(placement?.skipped ?? [])
  const moduleDone = (m: SlimModule) => done.has(m.id)
  const unitDone = (u: SlimUnit) => u.lessonIds.some(id => done.has(id))
  // units the learner skipped after the placement test do not count against their progress
  const activeUnits = p.units.filter(u => !skipped.has(u.id))
  const doneCount = p.modules.filter(moduleDone).length + activeUnits.filter(unitDone).length
  const total = p.modules.length + activeUnits.length
  const pct = total ? (doneCount / total) * 100 : 0
  const recommended = placement && placement.unitId !== p.units[0]?.id ? placement.unitId : null
  const nextUnit = (doneCount === 0 && recommended ? p.units.find(u => u.id === recommended) : undefined) ?? activeUnits.find(u => !unitDone(u))
  const nextModule = p.modules.find(m => !moduleDone(m))
  const tag = langAttr(p.lang)

  return (
    <main id="main" className="mx-auto max-w-4xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
      {/* Header */}
      <section className="card anim-rise relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-60 blur-3xl" style={{ background: 'var(--accent-soft)' }} aria-hidden />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-start gap-4">
            <FlagTile code={p.lang} flag={p.flag} size="lg" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-bold sm:text-4xl">{p.name}</h1>
                <span className="chip border-accent-line bg-accent-soft text-accent">{p.levels}</span>
              </div>
              <p lang={tag} className={`${langFont(p.lang)} mt-0.5 text-lg font-medium text-muted`}>{p.nativeName}</p>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{p.intro}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:flex-col sm:items-center sm:gap-2">
            <ProgressRing value={ready ? pct : 0} size={96} stroke={9} label={`${doneCount} of ${total} lessons complete`}>
              <span className="text-lg font-bold tabular-nums">{ready ? doneCount : 0}<span className="text-sm font-medium text-subtle">/{total}</span></span>
            </ProgressRing>
            <div className="text-sm sm:text-center">
              <p className="font-semibold">Course progress</p>
              <p className="text-muted"><span aria-hidden>⚡</span> {ready ? xp.toLocaleString() : 0} XP</p>
            </div>
          </div>
        </div>
        {ready && (nextModule || nextUnit) && (
          <div className="relative mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <span className="text-sm text-muted">{doneCount === 0 ? 'New here?' : 'Pick up where you left off:'}</span>
            <Link
              href={nextModule && !moduleDone(nextModule) && doneCount === 0 ? `/learn/${p.lang}/${p.soundsPath}/${nextModule.id}` : nextUnit ? `/learn/${p.lang}/unit/${nextUnit.id}` : `/learn/${p.lang}/${p.soundsPath}/${nextModule!.id}`}
              className="btn-primary"
            >
              {doneCount === 0 && nextModule ? `Start with ${nextModule.title} →` : nextUnit ? `Continue: ${nextUnit.title} →` : `Next: ${nextModule!.title} →`}
            </Link>
          </div>
        )}
      </section>

      {/* Practice cards */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Speaking practice">
        <Link href={`/learn/${p.lang}/pronunciation`} className="card-interactive group flex items-center gap-4 p-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-line bg-accent-soft text-accent" aria-hidden>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold">Pronunciation Quests</span>
            <span className="block text-sm text-muted">{p.pronunciationBlurb}</span>
            <span className="mt-1 block text-xs font-semibold text-accent">{p.quests} quests</span>
          </span>
          <span className="text-accent transition group-hover:translate-x-1" aria-hidden>→</span>
        </Link>
        <Link href={p.conversationHref} className="card-interactive group flex items-center gap-4 p-5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-line bg-accent-soft text-accent" aria-hidden>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold">AI Conversation Partner</span>
            <span className="block text-sm text-muted">Chat in {p.name} about everyday scenarios and get corrections</span>
            <span className="mt-1 block text-xs font-semibold text-accent">6 scenarios · 3 registers</span>
          </span>
          <span className="text-accent transition group-hover:translate-x-1" aria-hidden>→</span>
        </Link>
      </section>

      {/* Practice tools */}
      <section className="mt-12" aria-labelledby="practice-h">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 id="practice-h" className="text-xl font-bold">Practice</h2>
            <p className="text-sm text-muted">Daily habits that make the lessons stick.</p>
          </div>
          <Link href={`/learn/${p.lang}/practice`} className="text-sm font-semibold text-accent hover:underline">Daily goal &amp; settings →</Link>
        </div>
        <PracticeCards lang={p.lang} counts={p.practice} />
      </section>

      {/* Sounds / script */}
      <section className="mt-12" aria-labelledby="sounds-h">
        <div className="mb-2 flex items-center gap-3">
          <span className="chip border-accent-line bg-accent-soft text-accent">{p.soundsBadge}</span>
          <h2 id="sounds-h" className="text-xl font-bold">{p.soundsHeading}</h2>
        </div>
        <p className="mb-5 text-sm text-muted">{p.soundsBlurb}</p>
        <ul className={`grid gap-4 ${p.modules.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
          {p.modules.map((m, i) => {
            const isDone = ready && moduleDone(m)
            return (
              <li key={m.id}>
                <Link href={`/learn/${p.lang}/${p.soundsPath}/${m.id}`} className="card-interactive flex h-full flex-col p-5">
                  <div className="mb-3 flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-2xl" aria-hidden>{m.icon || '🔤'}</span>
                    {isDone ? <span className="chip border-ok-line bg-ok-soft text-ok">✓ Done</span> : <span className="text-xs font-semibold tabular-nums text-subtle">Module {i + 1}</span>}
                  </div>
                  <h3 className="font-semibold">{m.title}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{m.description}</p>
                  <p className="mt-4 text-xs font-semibold text-accent">{m.questions} quiz questions →</p>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Grammar path */}
      <section className="mt-12" aria-labelledby="grammar-h">
        <h2 id="grammar-h" className="mb-1 text-xl font-bold">Grammar Units</h2>
        <p className="mb-6 text-sm text-muted">Rule first, then practice. Work through them in order, or jump around to review.</p>
        <ol className="space-y-3">
          {p.units.map((u, i) => {
            const isDone = ready && unitDone(u)
            const isSkipped = skipped.has(u.id)
            const isRecommended = recommended === u.id && !isDone
            const newLevel = i === 0 || p.units[i - 1].level !== u.level
            return (
              <li key={u.id}>
                {newLevel && (
                  <div className="mb-3 mt-6 flex items-center gap-3 first:mt-0">
                    <LevelChip level={u.level} />
                    <span className="eyebrow">{u.level === 'A1' ? 'Foundations' : u.level === 'A2' ? 'Building on the basics' : 'Going further'}</span>
                    <span className="h-px flex-1 bg-line" aria-hidden />
                  </div>
                )}
                <Link href={`/learn/${p.lang}/unit/${u.id}`} className="card-interactive group flex items-center gap-4 p-4 sm:p-5">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-bold tabular-nums transition ${isDone ? 'border-ok-line bg-ok-soft text-ok' : 'border-line-strong bg-surface-2 text-muted group-hover:border-accent-line group-hover:text-accent'}`} aria-hidden>
                    {isDone ? '✓' : String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug">{u.title}</span>
                    <span lang={tag} className="line-clamp-2 block text-sm text-muted">{u.subtitle}</span>
                  </span>
                  {isRecommended && <span className="chip shrink-0 border-accent-line bg-accent-soft text-accent">Recommended start</span>}
                  {isSkipped && !isDone && <span className="chip shrink-0 border-line-strong bg-surface-2 text-muted">Skipped</span>}
                  <span className="hidden shrink-0 text-xs font-medium text-subtle sm:block">{u.questions} questions</span>
                  <span className="text-accent opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" aria-hidden>→</span>
                </Link>
              </li>
            )
          })}
          {Array.from({ length: p.comingUnits }, (_, i) => (
            <li key={`locked-${i}`} className="flex items-center gap-4 rounded-2xl border border-dashed border-line-strong p-5 opacity-60" aria-hidden>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-sm font-bold text-subtle">{String(i + p.units.length + 1).padStart(2, '0')}</span>
              <span className="flex-1"><span className="skeleton block h-4 w-40" /><span className="skeleton mt-2 block h-3 w-56" /></span>
              <span className="text-xs text-subtle">🔒 Coming soon</span>
            </li>
          ))}
          {p.comingUnits === 0 && (
            <li className="rounded-2xl border border-dashed border-line-strong p-5 text-sm text-muted">
              <span className="font-semibold text-fg">Coming next:</span> {p.comingNext}
            </li>
          )}
        </ol>
      </section>
    </main>
  )
}
