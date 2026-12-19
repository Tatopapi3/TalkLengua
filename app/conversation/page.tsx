import type { Metadata } from 'next'
import ConversationClient from '@/components/conversation/ConversationClient'

export const metadata: Metadata = { title: 'AI Conversation Partner | TalkLengua' }

export default async function ConversationPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams
  const initialLang = lang === 'pt' ? 'pt' : 'ko'
  // key: switching language in the nav remounts the chat, so state never disagrees with the URL
  return <ConversationClient key={initialLang} initialLang={initialLang} />
}
