'use client'
// Small learner settings and the placement result, in localStorage.
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const SETTINGS_KEY = 'talklengua_settings_v1'
const PLACEMENT_KEY = 'talklengua_placement_v1'
const EVENT = 'talklengua:settings'

export interface Settings {
  /** Stricter pronunciation grading and stricter conversation corrections. */
  strictMode: boolean
  /** Dictation accepts a missing accent (Portuguese). */
  ignoreAccents: boolean
}
export const DEFAULT_SETTINGS: Settings = { strictMode: false, ignoreAccents: true }

export interface PlacementResult {
  /** Unit the learner should start at. */
  unitId: string
  /** Units before it, which the learner chose to skip. Empty if they kept the full path. */
  skipped: string[]
  accuracy: number
  takenAt: number
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch { return fallback }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); window.dispatchEvent(new Event(EVENT)) } catch { /* ignore */ }
}

export function getSettings(): Settings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS
  try { return parseSettings(localStorage.getItem(SETTINGS_KEY)) } catch { return DEFAULT_SETTINGS }
}
export function saveSettings(patch: Partial<Settings>) { write(SETTINGS_KEY, { ...getSettings(), ...patch }) }

export function getPlacement(lang: string): PlacementResult | null {
  const all = read<Record<string, PlacementResult>>(PLACEMENT_KEY, {})
  const r = all[lang]
  return r && typeof r.unitId === 'string' && Array.isArray(r.skipped) ? r : null
}
export function savePlacement(lang: string, result: PlacementResult) {
  write(PLACEMENT_KEY, { ...read<Record<string, PlacementResult>>(PLACEMENT_KEY, {}), [lang]: result })
}
export function clearPlacement(lang: string) {
  const all = read<Record<string, PlacementResult>>(PLACEMENT_KEY, {})
  delete all[lang]
  write(PLACEMENT_KEY, all)
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', cb) }
}
const subscribeNever = () => () => {}
const rawOf = (key: string) => () => { try { return localStorage.getItem(key) } catch { return null } }
const readSettingsRaw = rawOf(SETTINGS_KEY)
const readPlacementRaw = rawOf(PLACEMENT_KEY)

function parseSettings(raw: string | null): Settings {
  let s: Partial<Settings> = {}
  try { s = raw ? JSON.parse(raw) : {} } catch { /* keep defaults */ }
  return { strictMode: s.strictMode === true, ignoreAccents: s.ignoreAccents !== false }
}

export function useSettings() {
  const raw = useSyncExternalStore(subscribe, readSettingsRaw, () => null)
  const ready = useSyncExternalStore(subscribeNever, () => true, () => false)
  const settings = useMemo(() => parseSettings(raw), [raw])
  const update = useCallback((patch: Partial<Settings>) => saveSettings(patch), [])
  return { settings, update, ready }
}

export function usePlacement(lang: string): PlacementResult | null {
  const raw = useSyncExternalStore(subscribe, readPlacementRaw, () => null)
  return useMemo(() => {
    try {
      const r = (raw ? JSON.parse(raw) : {})[lang]
      return r && typeof r.unitId === 'string' && Array.isArray(r.skipped) ? (r as PlacementResult) : null
    } catch { return null }
  }, [raw, lang])
}
