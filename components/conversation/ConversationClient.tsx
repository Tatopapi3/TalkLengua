'use client'

import { langAttr, type PlayableLang } from '@/lib/lang'
import { useState, useRef, useEffect } from 'react'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { MicButton } from '@/components/ui/MicButton'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import { AiNotice, FlagTile } from '@/components/ui/bits'
import { diffSentence, type Seg } from '@/lib/diff'
import { StrictToggle } from '@/components/practice/StrictToggle'
import { getSettings } from '@/lib/practice/settings'
import type { GrammarCorrection, ConversationScenario, Formality } from '@/types'

interface Message {
  role: 'user' | 'assistant'
  content: string
  corrections?: GrammarCorrection[]
  /** The AI call failed: show a notice with a retry instead of a chat bubble. */
  failed?: boolean
}

type Lang = PlayableLang

const SCENARIO_BASE: { id: ConversationScenario; label: string; emoji: string }[] = [
  { id: 'introduce_yourself', label: 'Introduce Yourself', emoji: '👋' },
  { id: 'order_food', label: 'Order Food', emoji: '🍜' },
  { id: 'ask_directions', label: 'Ask Directions', emoji: '🗺️' },
  { id: 'make_a_friend', label: 'Make a Friend', emoji: '🤝' },
  { id: 'at_work', label: 'At Work', emoji: '💼' },
  { id: 'free_chat', label: 'Free Chat', emoji: '💬' },
]

interface LangConfig {
  name: string
  flag: string
  fontCls: string
  scenarioDesc: Record<ConversationScenario, string>
  formality: { id: Formality; label: string; native: string; description: string }[]
  levelTitle: string
  intro: string
  emptyHint: string
  placeholder: string
  error: string
  learnHref: string
}

const CONFIG: Record<Lang, LangConfig> = {
  ko: {
    name: 'Korean',
    flag: '🇰🇷',
    fontCls: 'font-korean',
    scenarioDesc: {
      introduce_yourself: '자기소개 — tell Claude who you are',
      order_food: '음식 주문 — practice at a Korean restaurant',
      ask_directions: '길 묻기 — navigate around the city',
      make_a_friend: '친구 사귀기 — casual small talk',
      at_work: '직장에서 — professional Korean conversation',
      free_chat: '자유 대화 — talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: '반말', description: 'Close friends, younger people' },
      { id: 'polite', label: 'Polite', native: '요체', description: 'Everyday adult situations — recommended' },
      { id: 'formal', label: 'Formal', native: '합쇼체', description: 'Professional, high-respect contexts' },
    ],
    levelTitle: 'Speech formality level',
    intro: 'Have a real Korean conversation with Claude. Choose a scenario and formality level — Claude will respond in Korean and correct your grammar inline.',
    emptyHint: "Start the conversation — type or speak in Korean, or use romanization if you're just starting out.",
    placeholder: '한국어로 입력하세요... (Type in Korean or romanization)',
    error: '죄송해요, 오류가 발생했어요. 다시 시도해주세요.',
    learnHref: '/learn/ko',
  },
  pt: {
    name: 'Portuguese',
    flag: '🇧🇷',
    fontCls: '',
    scenarioDesc: {
      introduce_yourself: 'Apresentar-se — tell Claude who you are',
      order_food: 'Pedir comida — practice at a restaurant in Brazil',
      ask_directions: 'Pedir direções — find your way around the city',
      make_a_friend: 'Fazer um amigo — casual small talk',
      at_work: 'No trabalho — professional Portuguese',
      free_chat: 'Conversa livre — talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: 'Informal', description: 'Friends, younger people: você or tu, a gente, tá, né' },
      { id: 'polite', label: 'Neutral', native: 'Neutro', description: 'Everyday adult situations: você — recommended' },
      { id: 'formal', label: 'Formal', native: 'Formal', description: 'o senhor / a senhora: work, elders, customers' },
    ],
    levelTitle: 'Register (how formal to be)',
    intro: 'Have a real Brazilian Portuguese conversation with Claude. Choose a scenario and a register — Claude will answer in Brazilian Portuguese and correct your grammar inline.',
    emptyHint: "Start the conversation — type or speak in Portuguese. Don't worry about accents; Claude will point them out gently.",
    placeholder: 'Escreva em português... (Type in Portuguese)',
    error: 'Desculpe, ocorreu um erro. Tente de novo.',
    learnHref: '/learn/pt',
  },
  es: {
    name: 'Spanish',
    flag: '🇪🇸',
    fontCls: '',
    scenarioDesc: {
      introduce_yourself: 'Presentarse — tell Claude who you are',
      order_food: 'Pedir comida — practise at a restaurant in Latin America',
      ask_directions: 'Pedir direcciones — find your way around the city',
      make_a_friend: 'Hacer un amigo — casual small talk',
      at_work: 'En el trabajo — professional Spanish',
      free_chat: 'Conversación libre — talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: 'Informal', description: 'Friends, younger people: tú, relaxed everyday words' },
      { id: 'polite', label: 'Neutral', native: 'Neutro', description: 'Everyday adult situations: friendly and courteous — recommended' },
      { id: 'formal', label: 'Formal', native: 'Formal', description: 'usted: work, elders, customers' },
    ],
    levelTitle: 'Register (how formal to be)',
    intro: 'Have a real Latin American Spanish conversation with Claude. Choose a scenario and a register — Claude will answer in Spanish and correct your grammar inline.',
    emptyHint: "Start the conversation — type or speak in Spanish. Don't worry about accents; Claude will point them out gently.",
    placeholder: 'Escribe en español... (Type in Spanish)',
    error: 'Lo siento, ocurrió un error. Inténtalo de nuevo.',
    learnHref: '/learn/es',
  },
  fr: {
    name: 'French',
    flag: '🇫🇷',
    fontCls: '',
    scenarioDesc: {
      introduce_yourself: 'Se présenter — tell Claude who you are',
      order_food: 'Commander à manger — practise at a café or restaurant in France',
      ask_directions: 'Demander son chemin — find your way around the city',
      make_a_friend: 'Se faire un ami — casual small talk',
      at_work: 'Au travail — professional French',
      free_chat: 'Conversation libre — talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: 'Tutoiement', description: 'Friends, younger people: tu, relaxed everyday French' },
      { id: 'polite', label: 'Polite', native: 'Vouvoiement', description: 'Everyday adult situations: vous — recommended' },
      { id: 'formal', label: 'Formal', native: 'Formel', description: 'vous with full polite formulas: work, officials' },
    ],
    levelTitle: 'Register (how formal to be)',
    intro: 'Have a real French conversation with Claude. Choose a scenario and a register — Claude will answer in French and correct your grammar inline.',
    emptyHint: "Start the conversation — type or speak in French. Don't worry about accents; Claude will point them out gently.",
    placeholder: 'Écrivez en français... (Type in French)',
    error: "Désolé, une erreur s'est produite. Réessayez.",
    learnHref: '/learn/fr',
  },
  de: {
    name: 'German',
    flag: '🇩🇪',
    fontCls: '',
    scenarioDesc: {
      introduce_yourself: 'Sich vorstellen — tell Claude who you are',
      order_food: 'Essen bestellen — practise at a restaurant in Germany',
      ask_directions: 'Nach dem Weg fragen — find your way around the city',
      make_a_friend: 'Freunde finden — casual small talk',
      at_work: 'Bei der Arbeit — professional German',
      free_chat: 'Freies Gespräch — talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: 'Du', description: 'Friends, younger people: du, relaxed everyday German' },
      { id: 'polite', label: 'Polite', native: 'Sie', description: 'Everyday adult situations: Sie — recommended' },
      { id: 'formal', label: 'Formal', native: 'Formell', description: 'Sie with full polite phrases: work, officials' },
    ],
    levelTitle: 'Register (how formal to be)',
    intro: 'Have a real German conversation with Claude. Choose a scenario and a register — Claude will answer in German and correct your grammar inline.',
    emptyHint: "Start the conversation — type or speak in German. Don't worry about umlauts; Claude will point them out gently.",
    placeholder: 'Schreiben Sie auf Deutsch... (Type in German)',
    error: 'Entschuldigung, es ist ein Fehler aufgetreten. Bitte versuchen Sie es noch einmal.',
    learnHref: '/learn/de',
  },
  it: {
    name: 'Italian',
    flag: '🇮🇹',
    fontCls: '',
    scenarioDesc: {
      introduce_yourself: 'Presentarsi — tell Claude who you are',
      order_food: 'Ordinare da mangiare — practise at a restaurant in Italy',
      ask_directions: 'Chiedere indicazioni — find your way around the city',
      make_a_friend: 'Fare amicizia — casual small talk',
      at_work: 'Al lavoro — professional Italian',
      free_chat: 'Conversazione libera — talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: 'Tu', description: 'Friends, younger people: tu, relaxed everyday Italian' },
      { id: 'polite', label: 'Polite', native: 'Lei', description: 'Everyday adult situations: Lei — recommended' },
      { id: 'formal', label: 'Formal', native: 'Formale', description: 'Lei with full polite phrases: work, officials' },
    ],
    levelTitle: 'Register (how formal to be)',
    intro: 'Have a real Italian conversation with Claude. Choose a scenario and a register — Claude will answer in Italian and correct your grammar inline.',
    emptyHint: "Start the conversation — type or speak in Italian. Don't worry about accents; Claude will point them out gently.",
    placeholder: 'Scrivi in italiano... (Type in Italian)',
    error: 'Mi dispiace, si è verificato un errore. Riprova.',
    learnHref: '/learn/it',
  },
  ja: {
    name: 'Japanese',
    flag: '🇯🇵',
    fontCls: 'font-ja',
    scenarioDesc: {
      introduce_yourself: '自己紹介 (jikoshōkai): tell Claude who you are',
      order_food: '注文 (chūmon): practise ordering at a restaurant in Japan',
      ask_directions: '道を聞く (michi o kiku): find your way around the city',
      make_a_friend: '友だちになる (tomodachi ni naru): casual small talk',
      at_work: '仕事 (shigoto): professional Japanese',
      free_chat: 'フリートーク (furī tōku): talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: 'タメ口', description: 'Friends and family: plain form (だ / する), relaxed everyday Japanese' },
      { id: 'polite', label: 'Polite', native: '丁寧語', description: 'Everyday adult situations: です / ます style, recommended for learners' },
      { id: 'formal', label: 'Formal', native: '敬語', description: 'Respectful keigo for work and customer service (kept simple at A1)' },
    ],
    levelTitle: 'Speech style (how formal to be)',
    intro: 'Have a real Japanese conversation with Claude. Choose a scenario and a speech style. Claude will answer in Japanese and correct your grammar inline.',
    emptyHint: 'Start the conversation: type or speak in Japanese. Kana, kanji or romaji all work, and Claude will gently point out mistakes.',
    placeholder: '日本語で書いてください (Type in Japanese)',
    error: 'すみません、エラーが発生しました。もう一度お試しください。',
    learnHref: '/learn/ja',
  },
  zh: {
    name: 'Mandarin Chinese',
    flag: '🇨🇳',
    fontCls: 'font-zh',
    scenarioDesc: {
      introduce_yourself: '自我介绍 (zìwǒ jièshào): tell Claude who you are',
      order_food: '点餐 (diǎncān): practise ordering at a restaurant in China',
      ask_directions: '问路 (wèn lù): find your way around the city',
      make_a_friend: '交朋友 (jiāo péngyou): casual small talk',
      at_work: '工作 (gōngzuò): professional Mandarin',
      free_chat: '自由聊天 (zìyóu liáotiān): talk about anything',
    },
    formality: [
      { id: 'casual', label: 'Casual', native: '随便', description: 'Friends and family: 你, relaxed everyday Mandarin' },
      { id: 'polite', label: 'Polite', native: '礼貌', description: 'Everyday adult situations: 你 / 请, clear and courteous, recommended' },
      { id: 'formal', label: 'Formal', native: '正式', description: 'Respectful 您 with full polite phrases: work, officials' },
    ],
    levelTitle: 'Register (how formal to be)',
    intro: 'Have a real Mandarin conversation with Claude. Choose a scenario and a register. Claude will answer in Simplified Chinese and correct your grammar inline.',
    emptyHint: 'Start the conversation: type or speak in Mandarin. Hanzi or pinyin both work, and Claude will gently point out mistakes.',
    placeholder: '请用中文写 (Type in Chinese)',
    error: '对不起，出错了。请再试一次。',
    learnHref: '/learn/zh',
  },
}

function Diff({ words, kind, spaced = true }: { words: Seg[][]; kind: 'removed' | 'added'; spaced?: boolean }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          {i > 0 && spaced && ' '}
          {w.map((seg, k) =>
            seg.changed ? (
              <mark key={k} className={`rounded px-0.5 ${kind === 'removed' ? 'bg-bad-soft text-bad line-through decoration-2' : 'bg-ok-soft font-bold text-ok'}`}>{seg.text}</mark>
            ) : (
              <span key={k}>{seg.text}</span>
            ),
          )}
        </span>
      ))}
    </>
  )
}

export default function ConversationClient({ initialLang }: { initialLang: Lang }) {
  // The language comes from the URL (the nav's language switch remounts this component), so it never changes in place.
  const lang: Lang = initialLang
  const cfg = CONFIG[lang]
  const langTag = langAttr(lang)
  const SCENARIOS = SCENARIO_BASE.map(s => ({ ...s, description: cfg.scenarioDesc[s.id] }))
  const FORMALITY_OPTIONS = cfg.formality

  const [scenario, setScenario] = useState<ConversationScenario | null>(null)
  const [formality, setFormality] = useState<Formality>('polite')
  const [started, setStarted] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [expandedCorrections, setExpandedCorrections] = useState<number | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function sendMessage(text: string, base: Message[] = messages) {
    if (!text.trim() || loading || !scenario) return

    const userMsg: Message = { role: 'user', content: text.trim() }
    const updatedHistory = [...base, userMsg]
    setMessages(updatedHistory)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/converse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          languageCode: lang,
          scenario,
          formality,
          cefrLevel: 'A1',
          history: base.filter(m => !m.failed).map(m => ({ role: m.role, content: m.content })),
          userMessage: text.trim(),
          strict: getSettings().strictMode,
        }),
      })
      const data = await res.json()
      if (!res.ok || typeof data.response !== 'string') throw new Error('converse failed')
      setMessages([...updatedHistory, {
        role: 'assistant',
        content: data.response,
        corrections: data.corrections ?? [],
      }])
      // open the corrections for the newest reply so they are seen, not hidden behind a click
      setExpandedCorrections((data.corrections ?? []).length > 0 ? updatedHistory.length : null)
    } catch {
      setMessages([...updatedHistory, {
        role: 'assistant',
        content: cfg.error,
        corrections: [],
        failed: true,
      }])
    } finally {
      setLoading(false)
    }
  }

  function retryLast() {
    const lastUser = [...messages].reverse().find(m => m.role === 'user')
    if (!lastUser) return
    const base = messages.slice(0, messages.lastIndexOf(lastUser))
    setMessages(base)
    void sendMessage(lastUser.content, base)
  }

  function handleStart() {
    if (!scenario) return
    setStarted(true)
    setMessages([])
  }

  function handleReset() {
    setStarted(false)
    setMessages([])
    setScenario(null)
    setInput('')
  }

  // ── Setup screen ──────────────────────────────────────────────────────────
  if (!started) {
    return (
      <div data-lang={lang} className="min-h-screen">
        <AppNav lang={lang} />
        <main id="main" className="mx-auto max-w-3xl px-4 pb-28 pt-8 sm:px-6 sm:pt-12">
          <div className="mb-10 flex items-start gap-4">
            <FlagTile code={lang} flag={cfg.flag} size="lg" />
            <div className="min-w-0">
              <span className="chip border-accent-line bg-accent-soft text-accent">✨ Powered by Claude</span>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">AI Conversation Partner</h1>
              <p className="mt-2 max-w-xl text-muted">{cfg.intro}</p>
            </div>
          </div>

          {/* Scenario picker */}
          <section className="mb-9" aria-labelledby="scen-h">
            <h2 id="scen-h" className="eyebrow mb-4">1 · Choose a scenario</h2>
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-labelledby="scen-h">
              {SCENARIOS.map(s => (
                <button
                  key={s.id}
                  role="radio"
                  aria-checked={scenario === s.id}
                  onClick={() => setScenario(s.id)}
                  className={`flex items-start gap-4 rounded-2xl border-2 p-4 text-left transition ${scenario === s.id ? 'border-accent bg-accent-soft shadow-pop' : 'border-line bg-surface shadow-card hover:border-accent-line'}`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-2xl" aria-hidden>{s.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{s.label}</span>
                    <span lang={langTag} className="mt-0.5 block text-sm leading-snug text-muted">{s.description}</span>
                  </span>
                  <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold text-white ${scenario === s.id ? 'border-accent bg-accent-solid' : 'border-line-strong'}`} aria-hidden>{scenario === s.id ? '✓' : ''}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Formality picker */}
          <section className="mb-10" aria-labelledby="form-h">
            <h2 id="form-h" className="eyebrow mb-4">2 · {cfg.levelTitle}</h2>
            <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-labelledby="form-h">
              {FORMALITY_OPTIONS.map(f => (
                <button
                  key={f.id}
                  role="radio"
                  aria-checked={formality === f.id}
                  onClick={() => setFormality(f.id)}
                  className={`rounded-2xl border-2 p-4 text-left transition ${formality === f.id ? 'border-accent bg-accent-soft shadow-pop' : 'border-line bg-surface shadow-card hover:border-accent-line'}`}
                >
                  <span lang={langTag} className={`${cfg.fontCls} block text-xl font-bold`}>{f.native}</span>
                  <span className="mt-0.5 block text-sm font-semibold text-muted">{f.label}</span>
                  <span className="mt-1 block text-xs leading-snug text-subtle">{f.description}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="mb-24 md:mb-10" aria-label="Correction strictness">
            <StrictToggle context="conversation" />
          </section>

          <div className="fixed inset-x-0 bottom-16 z-20 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-xl md:static md:z-auto md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
            <div className="mx-auto max-w-3xl">
              <button onClick={handleStart} disabled={!scenario} className="btn-primary w-full py-4 text-base">
                {scenario ? 'Start conversation →' : 'Select a scenario to begin'}
              </button>
            </div>
          </div>
        </main>
        <TabBarSpacer />
      </div>
    )
  }

  // ── Chat screen ────────────────────────────────────────────────────────────
  const selectedScenario = SCENARIOS.find(s => s.id === scenario)!
  const selectedFormality = FORMALITY_OPTIONS.find(f => f.id === formality)!

  return (
    <div data-lang={lang} className="flex h-dvh flex-col">
      {/* Header */}
      <header className="z-30 shrink-0 border-b border-line bg-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-line bg-accent-soft text-xl" aria-hidden>{selectedScenario.emoji}</span>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold leading-tight">{selectedScenario.label}</h1>
              <p className="truncate text-xs text-muted"><span lang={langTag} className={cfg.fontCls}>{selectedFormality.native}</span> · {selectedFormality.label}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleReset} className="btn-ghost min-h-10 whitespace-nowrap px-3 py-2 text-xs"><span>← New<span className="hidden sm:inline"> conversation</span></span></button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Messages */}
      <main id="main" className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-2xl space-y-5 px-4 py-6" role="log" aria-live="polite" aria-label="Conversation">
          {messages.length === 0 && (
            <div className="anim-rise py-14 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-line bg-accent-soft text-3xl" aria-hidden>{selectedScenario.emoji}</div>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">{cfg.emptyHint}</p>
            </div>
          )}

          {messages.map((msg, i) => {
            if (msg.failed) {
              return (
                <div key={i} className="max-w-md">
                  <AiNotice onRetry={retryLast} />
                </div>
              )
            }
            const isUser = msg.role === 'user'
            const hasCorrections = msg.role === 'assistant' && !!msg.corrections && msg.corrections.length > 0
            return (
              <div key={i} className={`anim-rise flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
                {!isUser && <FlagTile code={lang} flag={cfg.flag} size="sm" />}
                <div className={`flex min-w-0 max-w-[85%] flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
                  <div className={`rounded-2xl px-4 py-3 ${isUser ? 'rounded-br-md bg-accent-solid text-white' : 'rounded-bl-md border border-line bg-surface shadow-card'}`}>
                    <p lang={langTag} className={`${cfg.fontCls} whitespace-pre-wrap leading-relaxed`}>{msg.content}</p>
                    {!isUser && (
                      <div className="mt-2 flex justify-end">
                        <SpeakButton text={msg.content} lang={lang} size="sm" label="Hear this reply" />
                      </div>
                    )}
                  </div>

                  {hasCorrections && (
                    <div className="w-full">
                      <button
                        onClick={() => setExpandedCorrections(expandedCorrections === i ? null : i)}
                        aria-expanded={expandedCorrections === i}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-lg text-xs font-semibold text-warn transition hover:opacity-80"
                      >
                        ✏️ {msg.corrections!.length} correction{msg.corrections!.length > 1 ? 's' : ''}
                        <span aria-hidden>{expandedCorrections === i ? '▲' : '▼'}</span>
                      </button>
                      {expandedCorrections === i && (
                        <ul className="mt-2 space-y-2">
                          {msg.corrections!.map((c, ci) => {
                            const d = diffSentence(c.original, c.corrected)
                            return (
                              <li key={ci} className="anim-rise rounded-xl border border-warn-line bg-warn-soft p-3.5 text-sm">
                                <div className="flex items-start gap-2">
                                  <p lang={langTag} className={`${cfg.fontCls} min-w-0 flex-1 leading-relaxed`}>
                                    <span className="sr-only">You wrote: </span><Diff words={d.original} spaced={d.spaced} kind="removed" />
                                    <span className="mx-1.5 text-subtle" aria-hidden>→</span>
                                    <span className="sr-only">Better: </span><Diff words={d.corrected} spaced={d.spaced} kind="added" />
                                  </p>
                                  <SpeakButton text={c.corrected} lang={lang} size="sm" label="Hear the corrected sentence" />
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted">{c.explanation}</p>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}

          {loading && (
            <div className="flex gap-2.5" aria-label="The tutor is typing" role="status">
              <FlagTile code={lang} flag={cfg.flag} size="sm" />
              <div className="rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3.5 shadow-card">
                <div className="flex gap-1.5" aria-hidden>
                  {[0, 150, 300].map(d => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-subtle" style={{ animationDelay: `${d}ms` }} />)}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </main>

      {/* Input bar */}
      <form aria-label="Send a message" onSubmit={e => { e.preventDefault(); sendMessage(input) }} className="shrink-0 border-t border-line bg-bg/90 px-4 pt-3 backdrop-blur-xl" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <div className="mx-auto flex max-w-2xl items-end gap-3">
          <MicButton lang={lang} onResult={text => setInput(text)} disabled={loading} />
          <label className="sr-only" htmlFor="chat-input">Your message</label>
          <textarea
            id="chat-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage(input)
              }
            }}
            disabled={loading}
            placeholder={cfg.placeholder}
            rows={1}
            lang={langTag}
            className={`${cfg.fontCls} min-h-12 flex-1 resize-none rounded-2xl border-2 border-line-strong bg-sunken px-4 py-3 text-fg placeholder:text-subtle focus:border-accent focus:outline-none disabled:opacity-60`}
          />
          <button type="submit" disabled={loading || !input.trim()} className="btn-primary h-12 shrink-0 px-5" aria-label="Send message">
            <span className="hidden sm:inline">Send</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
          </button>
        </div>
        <p className="mt-2 hidden text-center text-xs text-subtle sm:block">Enter to send · Shift+Enter for a new line · use the mic to speak</p>
      </form>
    </div>
  )
}
