'use client'
import dynamic from 'next/dynamic'

// The web fonts for Japanese and Chinese are lazy client modules: only the one for the current language is rendered, so
// only its stylesheet (dozens of unicode-range @font-face rules) is sent. Other languages' pages never get either.
const JaFont = dynamic(() => import('./JaFont'))
const ZhFont = dynamic(() => import('./ZhFont'))

/** Wraps children in the web font for the language when it is Japanese or Chinese; renders them untouched otherwise. */
export default function CjkFont({ lang, children }: { lang: string; children: React.ReactNode }) {
  if (lang === 'ja') return <JaFont>{children}</JaFont>
  if (lang === 'zh') return <ZhFont>{children}</ZhFont>
  return <>{children}</>
}
