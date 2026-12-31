import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getPractice } from '@/content/practice'
import StoryView from '@/components/practice/StoryView'

export async function generateMetadata({ params }: { params: Promise<{ lang: string; storyId: string }> }): Promise<Metadata> {
  const { lang, storyId } = await params
  const d = getPractice(lang)?.dialogues.find(x => x.id === storyId)
  return { title: `${d?.title ?? 'Story'} · ${LANGUAGES.find(l => l.code === lang)?.name ?? ''} | TalkLengua` }
}

export default async function StoryPage({ params }: { params: Promise<{ lang: string; storyId: string }> }) {
  const { lang, storyId } = await params
  const practice = getPractice(lang)
  if (!practice || !isPlayable(lang)) notFound()
  const i = practice.dialogues.findIndex(d => d.id === storyId)
  if (i < 0) notFound()
  const next = practice.dialogues[i + 1]
  return <StoryView key={storyId} lang={lang} dialogue={practice.dialogues[i]} backHref={`/learn/${lang}/stories`} nextHref={next ? `/learn/${lang}/stories/${next.id}` : undefined} />
}
