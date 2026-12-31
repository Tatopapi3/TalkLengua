import { Noto_Sans_SC } from 'next/font/google'

// Same idea as JaFont, for Simplified Chinese.
const noto = Noto_Sans_SC({ subsets: ['latin'], variable: '--font-noto-sc', weight: ['400', '500', '700'], display: 'swap', preload: false })

export default function ZhFont({ children }: { children: React.ReactNode }) {
  return <div className={`${noto.variable} contents`}>{children}</div>
}
