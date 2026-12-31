import CjkFont from '@/components/fonts/CjkFont'

export default async function LearnLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return <CjkFont lang={lang}>{children}</CjkFont>
}
