'use client'
// localStorage persistence for the spaced-repetition state. The hook reads it with useSyncExternalStore, so the nav
// badge, the learn page and a review session all see the same numbers and update together, with no global store library.
import { useMemo, useSyncExternalStore } from 'react'
import { dayNumber } from './scheduler'
import { emptySrs, parseSrs, SRS_VERSION, type SrsState } from './state'

export const SRS_KEY = 'talklengua_srs_v1'
const EVENT = 'talklengua:srs'

function readRaw(): string | null {
  try { return localStorage.getItem(SRS_KEY) } catch { return null }
}

export function loadSrs(): SrsState {
  if (typeof window === 'undefined') return emptySrs()
  return parseSrs(readRaw())
}

export function saveSrs(state: SrsState) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(SRS_KEY, JSON.stringify({ ...state, version: SRS_VERSION }))
    window.dispatchEvent(new Event(EVENT))
  } catch { /* storage full or blocked: the session still works in memory */ }
}

/** Read-modify-write helper so two quick updates never overwrite each other. */
export function updateSrs(fn: (s: SrsState) => SrsState): SrsState {
  const next = fn(loadSrs())
  saveSrs(next)
  return next
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', cb) }
}
const subscribeNever = () => () => {}

/** The saved state and today's day number. `ready` is false on the server and during hydration, so pages avoid mismatches. */
export function useSrs(): { srs: SrsState; today: number; ready: boolean } {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null)
  const ready = useSyncExternalStore(subscribeNever, () => true, () => false)
  const srs = useMemo(() => parseSrs(raw), [raw])
  return { srs, today: dayNumber(), ready }
}
