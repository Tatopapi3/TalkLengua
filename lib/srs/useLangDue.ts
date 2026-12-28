'use client'
import { useMemo } from 'react'
import { useSrs } from './store'

/**
 * Cards due today for one language, counted from the saved state alone (card ids start with "<lang>-v-"), so pages
 * like the nav bar do not have to load the vocabulary content just to show a badge.
 */
export function useLangDue(lang: string): { due: number; introduced: number; ready: boolean } {
  const { srs, today, ready } = useSrs()
  return useMemo(() => {
    const prefix = `${lang}-v-`
    let due = 0
    let introduced = 0
    for (const [id, c] of Object.entries(srs.cards)) {
      if (!id.startsWith(prefix)) continue
      introduced++
      if (c.due <= today) due++
    }
    return { due, introduced, ready }
  }, [srs, today, lang, ready])
}
