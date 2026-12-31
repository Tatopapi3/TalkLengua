'use client'
// Which characters the learner has written correctly in trace/write mode. localStorage, versioned, safe on corrupt JSON.
import { useEffect, useState } from 'react'

const KEY = 'talklengua_strokes_v1'
export type StrokeProgress = Record<string, string[]>

export function loadStrokeProgress(): StrokeProgress {
  if (typeof window === 'undefined') return {}
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    if (!raw || typeof raw !== 'object') return {}
    const out: StrokeProgress = {}
    for (const [k, v] of Object.entries(raw)) if (Array.isArray(v)) out[k] = v.filter((c): c is string => typeof c === 'string')
    return out
  } catch { return {} }
}

export function markWritten(lang: string, ch: string) {
  if (typeof window === 'undefined') return
  const p = loadStrokeProgress()
  const list = new Set(p[lang] ?? [])
  list.add(ch)
  p[lang] = [...list]
  try { localStorage.setItem(KEY, JSON.stringify(p)); window.dispatchEvent(new Event('talklengua-strokes')) } catch { /* private mode */ }
}

export function useWritten(lang: string): Set<string> {
  const [set, setSet] = useState<Set<string>>(new Set())
  useEffect(() => {
    const read = () => setSet(new Set(loadStrokeProgress()[lang] ?? []))
    read()
    window.addEventListener('talklengua-strokes', read)
    window.addEventListener('storage', read)
    return () => { window.removeEventListener('talklengua-strokes', read); window.removeEventListener('storage', read) }
  }, [lang])
  return set
}
