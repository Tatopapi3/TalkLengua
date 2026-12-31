'use client'

// Stroke order for one Japanese or Chinese character: watch it drawn stroke by stroke, trace over a guide, or write it
// from memory. Drawing works with mouse, pen and touch (pointer events); every stroke is checked against the expected
// one for shape, direction and order. Keyboard and screen-reader users get "Show next stroke" and a text description.
import { useCallback, useEffect, useRef, useState } from 'react'
import { loadStrokes, type CharStrokes, type StrokeLang } from '@/lib/strokes'
import { BOX, checkNextStroke, toPathData, type Pt } from '@/lib/strokes/geometry'
import { markWritten } from '@/lib/strokes/progress'
import { langAttr } from '@/lib/lang'
import { SpeakButton } from '@/components/ui/SpeakButton'

type Mode = 'watch' | 'trace' | 'write'
const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: 'watch', label: 'Watch', hint: 'See the strokes drawn in the right order.' },
  { id: 'trace', label: 'Trace', hint: 'Draw over the grey guide, one stroke at a time.' },
  { id: 'write', label: 'Write', hint: 'Draw it from memory. A hint appears after three misses.' },
]

const REASON: Record<string, string> = {
  short: 'That was too short. Draw the whole stroke in one go.',
  direction: 'Right line, wrong direction. Check where the numbered dot is.',
  shape: 'Not quite. Follow the shape of the guide and try again.',
  length: 'The length is off. Try to cover the whole stroke, no more and no less.',
}

export default function StrokeOrder({ lang, char, reading, meaning, onClose }: { lang: StrokeLang; char: string; reading?: string; meaning?: string; onClose?: () => void }) {
  const [data, setData] = useState<CharStrokes | null>(null)
  const [failed, setFailed] = useState(false)
  const [mode, setMode] = useState<Mode>('watch')
  const [step, setStep] = useState(0) // watch mode: strokes shown so far
  const [runId, setRunId] = useState(0) // bumps on replay so the draw animation restarts
  const [done, setDone] = useState(0) // trace/write: strokes the learner has completed
  const [active, setActive] = useState<Pt[] | null>(null)
  const [misses, setMisses] = useState(0)
  const [message, setMessage] = useState('')
  const [assisted, setAssisted] = useState(false)
  const [finished, setFinished] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const tag = langAttr(lang)
  const font = lang === 'ja' ? 'font-ja' : 'font-zh'

  const stopTimer = () => { if (timer.current) { clearInterval(timer.current); timer.current = null } }

  const n = data?.strokes.length ?? 0

  // Draws the first `count` strokes one by one (one every 850 ms), restarting the animation.
  const play = useCallback((count: number) => {
    stopTimer()
    setRunId(r => r + 1)
    setStep(0)
    let k = 0
    timer.current = setInterval(() => {
      k++
      setStep(k)
      if (k >= count) stopTimer()
    }, 850)
  }, [])

  // The parent keys this component by character, so a new character is a fresh mount: load, then play.
  useEffect(() => {
    let alive = true
    loadStrokes(lang, char).then(d => { if (alive) { setData(d); play(d.strokes.length) } }).catch(() => { if (alive) setFailed(true) })
    return () => { alive = false; stopTimer() }
  }, [lang, char, play])

  function reset(next: Mode) {
    stopTimer()
    setMode(next); setDone(0); setActive(null); setMisses(0); setAssisted(false); setFinished(false)
    setMessage(next === 'watch' ? '' : 'Draw the first stroke.')
    setStep(0)
    if (next === 'watch' && data) play(data.strokes.length)
  }

  function toBox(e: React.PointerEvent): Pt {
    const r = svgRef.current!.getBoundingClientRect()
    return [((e.clientX - r.left) * BOX) / r.width, ((e.clientY - r.top) * BOX) / r.height]
  }

  function onDown(e: React.PointerEvent) {
    if (mode === 'watch' || !data || finished) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setActive([toBox(e)])
  }
  function onMove(e: React.PointerEvent) {
    if (!active) return
    setActive(a => (a ? [...a, toBox(e)] : a))
  }
  function onUp() {
    if (!active || !data) return
    const drawn = active
    setActive(null)
    const res = checkNextStroke(drawn, data.strokes, done, { tolerance: 17 })
    if (res.ok) {
      const next = done + 1
      setDone(next); setMisses(0)
      if (next >= n) {
        setFinished(true)
        setMessage(assisted ? 'All strokes done. Try again without the hints to count it.' : 'Nicely written!')
        if (!assisted) markWritten(lang, char)
      } else setMessage(`Stroke ${next} of ${n} done. Next: stroke ${next + 1}.`)
    } else if (res.reason !== 'short' || drawn.length > 3) {
      setMisses(m => m + 1)
      setMessage(res.outOfOrder ? 'That is a real stroke of this character, but not the next one. Check the stroke order.' : REASON[res.reason ?? 'shape'])
    }
  }

  function showNext() {
    if (!data || done >= n) return
    setAssisted(true)
    const next = done + 1
    setDone(next)
    if (next >= n) { setFinished(true); setMessage('All strokes shown. Try Write mode without hints to count it.') }
    else setMessage(`Stroke ${next} shown. Next: stroke ${next + 1}.`)
  }

  const hint = mode === 'write' && misses >= 3 && !finished && data ? data.strokes[done] : null
  const guide = mode === 'trace' && data ? data.strokes : []

  return (
    <section className="card p-5" aria-label={`Stroke order for ${char}`} data-testid="stroke-order">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">Stroke order</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
            <span lang={tag} className={`${font} text-4xl font-bold leading-none`}>{char}</span>
            {reading && <span className="text-lg font-semibold text-accent">{reading}</span>}
            {meaning && <span className="text-sm text-muted">{meaning}</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <SpeakButton text={char} lang={lang} size="sm" label={`Hear ${char}`} />
          {onClose && <button type="button" onClick={onClose} className="btn-secondary h-9 px-3 text-sm" aria-label="Close stroke order">Close</button>}
        </div>
      </div>

      <div role="tablist" aria-label="Practice mode" className="mt-4 flex gap-2">
        {MODES.map(m => (
          <button key={m.id} type="button" role="tab" aria-selected={mode === m.id} onClick={() => reset(m.id)}
            className={`min-h-10 flex-1 rounded-full border px-3 text-sm font-semibold transition ${mode === m.id ? 'border-accent bg-accent-soft text-accent' : 'border-line-strong bg-surface text-muted hover:border-accent-line'}`}>
            {m.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">{MODES.find(m => m.id === mode)!.hint}</p>

      <div className="mx-auto mt-4 w-full max-w-72">
        {failed ? (
          <p role="alert" className="rounded-xl border border-warn-line bg-warn-soft p-4 text-sm">Stroke order for {char} could not be loaded. Check your connection and try again.</p>
        ) : !data ? (
          <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-line-strong text-sm text-subtle" aria-busy="true">Loading strokes…</div>
        ) : (
          <svg ref={svgRef} viewBox={`0 0 ${BOX} ${BOX}`} className="aspect-square w-full touch-none select-none rounded-2xl border-2 border-line-strong bg-sunken"
            role="img" aria-label={`Writing area for ${char}, ${n} strokes${mode === 'watch' ? '' : ', draw with a pointer or use Show next stroke'}`}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} style={{ cursor: mode === 'watch' ? 'default' : 'crosshair' }} data-testid="stroke-canvas">
            {/* grid */}
            <g stroke="var(--line-strong)" strokeWidth="0.5" strokeDasharray="2 2" aria-hidden>
              <line x1="0" y1={BOX / 2} x2={BOX} y2={BOX / 2} /><line x1={BOX / 2} y1="0" x2={BOX / 2} y2={BOX} />
              <line x1="0" y1="0" x2={BOX} y2={BOX} opacity="0.5" /><line x1={BOX} y1="0" x2="0" y2={BOX} opacity="0.5" />
            </g>
            {mode === 'watch' && <text x={BOX / 2} y="90" textAnchor="middle" fontSize="92" className={font} fill="var(--fg)" opacity="0.07" aria-hidden>{char}</text>}

            {/* watch: strokes appear one by one */}
            {mode === 'watch' && data.strokes.slice(0, step).map((s, i) => (
              <path key={`${runId}-${i}`} d={toPathData(s)} pathLength={1} className="stroke-draw" fill="none" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" data-stroke={i + 1} />
            ))}
            {mode === 'watch' && data.strokes.slice(0, step).map((s, i) => (
              <g key={`n${runId}-${i}`} aria-hidden><circle cx={s[0][0]} cy={s[0][1]} r="4.2" fill="var(--accent-solid)" /><text x={s[0][0]} y={s[0][1] + 1.6} textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff">{i + 1}</text></g>
            ))}

            {/* trace: grey guide, numbered start dots for the strokes still to do */}
            {guide.map((s, i) => (
              <path key={`g${i}`} d={toPathData(s)} fill="none" stroke="var(--line-strong)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" opacity={i < done ? 0 : 1} />
            ))}
            {mode === 'trace' && data.strokes.slice(done, done + 1).map((s, k) => (
              <g key={`t${k}`} aria-hidden><circle cx={s[0][0]} cy={s[0][1]} r="4.2" fill="var(--accent-solid)" /><text x={s[0][0]} y={s[0][1] + 1.6} textAnchor="middle" fontSize="5" fontWeight="700" fill="#fff">{done + 1}</text></g>
            ))}

            {/* the learner's accepted strokes (snapped to the ideal line) */}
            {mode !== 'watch' && data.strokes.slice(0, done).map((s, i) => (
              <path key={`d${i}`} d={toPathData(s)} fill="none" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" data-done={i + 1} />
            ))}
            {hint && <path d={toPathData(hint)} fill="none" stroke="var(--warn)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 3" data-testid="stroke-hint" />}
            {active && active.length > 1 && <path d={toPathData(active)} fill="none" stroke="var(--fg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />}
          </svg>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        {mode === 'watch' ? (
          <>
            <button type="button" onClick={() => data && play(data.strokes.length)} disabled={!data} className="btn-primary h-10 px-4 text-sm">▶ Play again</button>
            <button type="button" onClick={() => { stopTimer(); setStep(s => Math.min(n, s + 1)) }} disabled={!data || step >= n} className="btn-secondary h-10 px-4 text-sm">Next stroke</button>
          </>
        ) : (
          <>
            <button type="button" onClick={showNext} disabled={!data || done >= n} className="btn-secondary h-10 px-4 text-sm">Show next stroke</button>
            <button type="button" onClick={() => reset(mode)} disabled={!data} className="btn-secondary h-10 px-4 text-sm">Start over</button>
          </>
        )}
      </div>
      <p className="mt-2 text-center text-sm text-subtle" aria-live="polite" role="status" data-testid="stroke-message">
        {mode === 'watch' && data ? `${Math.min(step, n)} of ${n} strokes` : message}
      </p>
      {data && <p className="sr-only">{char} has {n} strokes. In Watch mode they are drawn in order, one every second.</p>}
    </section>
  )
}
