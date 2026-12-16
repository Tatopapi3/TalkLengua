import ConversationClient from '@/components/conversation/ConversationClient'

export default async function ConversationPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams
  return <ConversationClient initialLang={lang === 'pt' ? 'pt' : 'ko'} />
}
