'use client'
import { useMemo, useSyncExternalStore } from 'react'
import type { ProgressStore } from './store'

const KEY = 'talklengua_progress'
const subscribe = (cb: () => void) => { window.addEventListener('storage', cb); return () => window.removeEventListener('storage', cb) }
const readRaw = () => { try { return localStorage.getItem(KEY) } catch { return null } }

/** The saved progress, read without an effect (null on the server and during hydration). */
export function useProgress(): ProgressStore | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => 'ssr')
  return useMemo(() => {
    if (raw === 'ssr') return null
    try { return raw ? (JSON.parse(raw) as ProgressStore) : { xp: 0, completedLessons: [], attempts: [] } } catch { return { xp: 0, completedLessons: [], attempts: [] } }
  }, [raw])
}
