import type { Metadata } from 'next'
import { isPlayable } from '@/lib/lang'
import ConversationClient from '@/components/conversation/ConversationClient'
import CjkFont from '@/components/fonts/CjkFont'

export const metadata: Metadata = { title: 'AI Conversation Partner | TalkLengua' }

export default async function ConversationPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams
  const initialLang = lang && isPlayable(lang) ? lang : 'ko'
  // key: switching language in the nav remounts the chat, so state never disagrees with the URL
  return (
    <CjkFont lang={initialLang}>
      <ConversationClient key={initialLang} initialLang={initialLang} />
    </CjkFont>
  )
}
