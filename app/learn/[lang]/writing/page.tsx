import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPlayable } from '@/lib/lang'
import { LANGUAGES } from '@/content/languages'
import { getCourse } from '@/content/courses'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import WritingHub, { type WritingGroup } from '@/components/strokes/WritingHub'
import { isStrokeLang, strokeChars } from '@/lib/strokes'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: `${LANGUAGES.find(l => l.code === lang)?.name ?? ''} writing and stroke order | TalkLengua` }
}

export default async function WritingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const language = LANGUAGES.find(l => l.code === lang)
  const course = getCourse(lang)
  if (!language || !course || !isPlayable(lang) || !isStrokeLang(lang)) notFound()

  // Reading and meaning shown next to each character come from the script modules.
  const info = new Map<string, { reading: string; meaning?: string }>()
  for (const lesson of course.soundLessons) for (const c of lesson.characters ?? []) info.set(c.character, { reading: c.romanization, meaning: c.type === 'kana' ? undefined : c.note })
  const chars = strokeChars(lang).map(ch => ({ ch, reading: info.get(ch)?.reading ?? '', meaning: info.get(ch)?.meaning }))
  const code = (c: string) => c.codePointAt(0) ?? 0
  const groups: WritingGroup[] =
    lang === 'ja'
      ? [
          { id: 'hiragana', title: 'Hiragana', blurb: 'The 46 base characters, the voiced ones (が, ざ, ば…) and the small ゃ ゅ ょ っ.', chars: chars.filter(c => code(c.ch) >= 0x3041 && code(c.ch) <= 0x309f) },
          { id: 'katakana', title: 'Katakana', blurb: 'The same sounds for foreign words, plus the long-vowel bar ー.', chars: chars.filter(c => code(c.ch) >= 0x30a0 && code(c.ch) <= 0x30ff) },
          { id: 'kanji', title: 'Kanji', blurb: 'Numbers, days and the most common beginner characters.', chars: chars.filter(c => code(c.ch) > 0x30ff) },
        ]
      : [{ id: 'hanzi', title: 'Hanzi', blurb: 'The most common beginner characters (Simplified).', chars }]
  return (
    <div data-lang={lang} className="min-h-screen">
      <AppNav lang={lang} />
      <WritingHub lang={lang} name={language.name} groups={groups.filter(g => g.chars.length > 0)} />
      <TabBarSpacer />
    </div>
  )
}
