import { Noto_Sans_JP } from 'next/font/google'

// Loaded only on Japanese pages (see app/learn/[lang]/layout.tsx and app/conversation/page.tsx), so the dozens of
// unicode-range @font-face rules for a CJK font never reach pages in other languages. No preload: the browser fetches only
// the slices a page actually shows. The system Japanese fonts are the fallback (see --font-ja in app/globals.css).
const noto = Noto_Sans_JP({ subsets: ['latin'], variable: '--font-noto-jp', weight: ['400', '500', '700'], display: 'swap', preload: false })

export default function JaFont({ children }: { children: React.ReactNode }) {
  return <div className={`${noto.variable} contents`}>{children}</div>
}
