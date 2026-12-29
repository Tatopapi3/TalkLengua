'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FEATURED_LANGS, LANG_META, MORE_LANGS, type PlayableLang } from '@/lib/lang'

/**
 * Language switch in the top bar. Korean and Portuguese (the main focus) are always visible as a segmented control;
 * the other languages live in a "More" menu so the bar stays calm with six languages. When one of the others is
 * the current language, the menu button shows it (highlighted) so you always know where you are.
 */
export function LanguageSwitcher({ current, hrefFor }: { current: PlayableLang; hrefFor: (to: PlayableLang) => string }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const moreCurrent = MORE_LANGS.includes(current) ? LANG_META[current] : null

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <div className="flex items-center rounded-full border border-line-strong bg-surface p-0.5" role="group" aria-label="Language">
      {FEATURED_LANGS.map(code => {
        const l = LANG_META[code]
        const on = code === current
        return (
          <Link
            key={code}
            href={hrefFor(code)}
            data-lang={code}
            aria-current={on ? 'true' : undefined}
            aria-label={l.name}
            className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition ${on ? 'bg-accent-solid text-white' : 'text-muted hover:text-fg'}`}
          >
            <span aria-hidden>{l.flag}</span>
            <span className="hidden sm:inline">{l.name}</span>
          </Link>
        )
      })}
      <div className="relative" ref={wrap}>
        <button
          type="button"
          data-lang={moreCurrent ? current : undefined}
          aria-haspopup="true"
          aria-expanded={open}
          aria-label={moreCurrent ? `${moreCurrent.name} (more languages)` : 'More languages'}
          onClick={() => setOpen(o => !o)}
          className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition ${moreCurrent ? 'bg-accent-solid text-white' : 'text-muted hover:text-fg'}`}
        >
          {moreCurrent ? <><span aria-hidden>{moreCurrent.flag}</span><span className="hidden sm:inline">{moreCurrent.name}</span></> : <span className="hidden sm:inline">More</span>}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`transition ${open ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6" /></svg>
        </button>
        {open && (
          <ul role="list" aria-label="More languages" className="card absolute right-0 top-full z-40 mt-2 w-52 overflow-hidden p-1.5 shadow-pop">
            {MORE_LANGS.map(code => {
              const l = LANG_META[code]
              const on = code === current
              return (
                <li key={code}>
                  <Link
                    href={hrefFor(code)}
                    data-lang={code}
                    aria-current={on ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition ${on ? 'bg-accent-soft text-accent' : 'text-fg hover:bg-surface-2'}`}
                  >
                    <span className="text-lg" aria-hidden>{l.flag}</span>
                    <span>{l.name}</span>
                    <span lang={l.tag} className="ml-auto text-xs text-subtle">{l.native}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
