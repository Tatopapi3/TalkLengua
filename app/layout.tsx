import type { Metadata } from 'next'
import { Inter, Noto_Sans_KR } from 'next/font/google'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const notoKr = Noto_Sans_KR({ subsets: ['latin'], variable: '--font-noto-kr', weight: ['400', '500', '700'] })

export const metadata: Metadata = {
  title: 'TalkLengua — Learn Korean and Portuguese with AI',
  description: 'Learn Korean and Portuguese by speaking: an AI conversation partner, pronunciation practice with instant feedback, and grammar lessons with corrections.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoKr.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-gray-950 text-white antialiased transition-colors duration-200">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
