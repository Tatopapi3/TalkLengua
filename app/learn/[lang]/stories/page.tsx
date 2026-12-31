import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getPractice } from '@/content/practice'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import StoriesHome from '@/components/practice/StoriesHome'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: `${LANGUAGES.find(l => l.code === lang)?.name ?? ''} stories | TalkLengua` }
}

export default async function StoriesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  const practice = getPractice(lang)
  if (!language || !practice || !isPlayable(lang)) notFound()
  return (
    <div data-lang={lang} className="min-h-screen">
      <AppNav lang={lang} />
      <StoriesHome lang={lang} name={language.name} stories={practice.dialogues.map(d => ({ id: d.id, title: d.title, emoji: d.emoji, level: d.level, setting: d.setting, lines: d.lines.length, questions: d.questions.length }))} />
      <TabBarSpacer />
    </div>
  )
}
