'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Brand } from './Brand'
import { ThemeToggle } from './ThemeToggle'

type Lang = 'ko' | 'pt'

const LANGS: { code: Lang; flag: string; label: string }[] = [
  { code: 'ko', flag: '🇰🇷', label: 'Korean' },
  { code: 'pt', flag: '🇧🇷', label: 'Portuguese' },
]

const ICONS = {
  learn: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5',
  quests: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11v1a6 6 0 0 0 12 0v-1M12 18v3',
  talk: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
  progress: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  )
}

/** Where the language switcher should send you so you land on the same kind of page in the other language. */
function switchHref(pathname: string, to: Lang): string {
  if (pathname.startsWith('/conversation')) return `/conversation?lang=${to}`
  if (/^\/learn\/\w+\/pronunciation/.test(pathname)) return `/learn/${to}/pronunciation`
  return `/learn/${to}`
}

/**
 * Top bar on every page: brand, language switch (sets the accent colour), section links and theme.
 * On phones the section links become a bottom tab bar, so the top bar never cramps.
 */
export function AppNav({ lang, switcher = true }: { lang?: Lang; switcher?: boolean }) {
  const pathname = usePathname() ?? '/'
  const current: Lang = lang ?? 'ko'
  const items = [
    { href: `/learn/${current}`, label: 'Learn', icon: ICONS.learn, active: /^\/learn\/\w+$/.test(pathname) || /\/(unit|hangul|sounds)\//.test(pathname) },
    { href: `/learn/${current}/pronunciation`, label: 'Quests', icon: ICONS.quests, active: pathname.endsWith('/pronunciation') },
    { href: `/conversation?lang=${current}`, label: 'Talk', icon: ICONS.talk, active: pathname.startsWith('/conversation') },
    { href: '/progress', label: 'Progress', icon: ICONS.progress, active: pathname.startsWith('/progress') || pathname.startsWith('/review') },
  ]

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Brand />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {items.map(i => (
              <Link
                key={i.label}
                href={i.href}
                aria-current={i.active ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${i.active ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-surface-2 hover:text-fg'}`}
              >
                {i.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {lang && switcher && (
              <div className="flex rounded-full border border-line-strong bg-surface p-0.5" role="group" aria-label="Language">
                {LANGS.map(l => (
                  <Link
                    key={l.code}
                    href={switchHref(pathname, l.code)}
                    aria-current={l.code === lang ? 'true' : undefined}
                    aria-label={l.label}
                    className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition ${
                      l.code === lang ? (l.code === 'ko' ? 'bg-ko-solid text-white' : 'bg-pt-solid text-white') : 'text-muted hover:text-fg'
                    }`}
                  >
                    <span aria-hidden>{l.flag}</span>
                    <span className="hidden sm:inline">{l.label}</span>
                  </Link>
                ))}
              </div>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/90 backdrop-blur-xl md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {items.map(i => (
            <li key={i.label}>
              <Link
                href={i.href}
                aria-current={i.active ? 'page' : undefined}
                className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition ${i.active ? 'text-accent' : 'text-subtle'}`}
              >
                <Icon d={i.icon} />
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

/** Space so page content is never hidden behind the mobile tab bar. */
export function TabBarSpacer() {
  return <div className="h-16 md:hidden" aria-hidden />
}
