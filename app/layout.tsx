import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_KR, Noto_Sans_JP, Noto_Sans_SC } from 'next/font/google'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import './globals.css'

// Inter covers Latin and the Portuguese diacritics (ã õ ç é ê); Noto Sans KR is applied to Korean text only.
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' })
const notoKr = Noto_Sans_KR({ subsets: ['latin'], variable: '--font-noto-kr', weight: ['400', '500', '600', '700'], display: 'swap' })

// Japanese and Chinese text uses Noto Sans JP / SC. The browser downloads only the unicode-range slices a page actually
// shows (no preload, so pages in other languages never fetch them), and the system CJK fonts are the fallback.
const notoJp = Noto_Sans_JP({ subsets: ['latin'], variable: '--font-noto-jp', weight: ['400', '500', '700'], display: 'swap', preload: false })
const notoSc = Noto_Sans_SC({ subsets: ['latin'], variable: '--font-noto-sc', weight: ['400', '500', '700'], display: 'swap', preload: false })

export const metadata: Metadata = {
  title: 'TalkLengua — Learn Korean and Portuguese with AI',
  description: 'Learn Korean and Portuguese by speaking: an AI conversation partner, pronunciation practice with instant feedback, and grammar lessons with corrections.',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5f1' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d14' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoKr.variable} ${notoJp.variable} ${notoSc.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-fg focus:shadow-pop">
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
