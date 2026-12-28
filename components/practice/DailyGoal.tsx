'use client'
import { ProgressRing } from '@/components/ui/bits'
import { updateSrs, useSrs } from '@/lib/srs/store'
import { currentStreak, GOAL_CHOICES, goalMet, logFor, newPerDay, setGoal } from '@/lib/srs/state'

/** Today's progress toward the daily review goal, the streak, and a picker for the goal itself. */
export function DailyGoal({ compact = false }: { compact?: boolean }) {
  const { srs, today, ready } = useSrs()
  const done = ready ? logFor(srs, today).reviewed : 0
  const streak = ready ? currentStreak(srs, today) : 0
  const met = ready && goalMet(srs, today)
  const pct = Math.min(100, (done / srs.goal) * 100)

  return (
    <section className="card p-5" aria-labelledby="goal-h">
      <div className="flex items-center gap-4">
        <ProgressRing value={pct} size={compact ? 64 : 80} stroke={compact ? 7 : 8} tone={met ? 'ok' : 'accent'} label={`${done} of ${srs.goal} reviews today`}>
          <span className="text-sm font-bold tabular-nums">{done}<span className="font-medium text-subtle">/{srs.goal}</span></span>
        </ProgressRing>
        <div className="min-w-0 flex-1">
          <h2 id="goal-h" className="font-bold">Daily goal</h2>
          <p className="text-sm text-muted">
            {met ? 'Goal reached. Everything else today is a bonus.' : `${Math.max(0, srs.goal - done)} more card reviews to reach today's goal.`}
          </p>
          <p className="mt-1 text-sm font-semibold text-warn">
            <span aria-hidden>🔥</span> {streak > 0 ? `${streak}-day streak` : 'No streak yet'}
            <span className="font-normal text-subtle"> · best {ready ? srs.streak.best : 0}</span>
          </p>
        </div>
      </div>
      <fieldset className="mt-4">
        <legend className="eyebrow mb-2">Cards per day</legend>
        <div className="flex flex-wrap gap-2">
          {GOAL_CHOICES.map(g => (
            <label key={g} className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition focus-within:ring-2 focus-within:ring-accent ${srs.goal === g ? 'border-accent bg-accent-soft text-accent' : 'border-line-strong bg-surface text-muted hover:border-accent-line'}`}>
              <input type="radio" name="goal" value={g} checked={srs.goal === g} onChange={() => updateSrs(s => setGoal(s, g))} className="sr-only" />
              {g}
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-subtle">Up to {newPerDay(srs.goal)} brand-new words a day, the rest are reviews of words you already met.</p>
      </fieldset>
    </section>
  )
}
