import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getPractice } from '@/content/practice'
import ListeningDrill from '@/components/practice/ListeningDrill'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: `${LANGUAGES.find(l => l.code === lang)?.name ?? ''} listening | TalkLengua` }
}

export default async function ListeningPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const practice = getPractice(lang)
  if (!practice || !isPlayable(lang)) notFound()
  return <ListeningDrill lang={lang} items={practice.listening} backHref={`/learn/${lang}/practice`} />
}
