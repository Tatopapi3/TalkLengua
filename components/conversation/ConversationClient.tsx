'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { MicButton } from '@/components/ui/MicButton'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import type { GrammarCorrection, ConversationScenario, Formality } from '@/types'

interface Message {
  role: 'user' | 'assistant'
  content: string
  corrections?: GrammarCorrection[]
}

type Lang = 'ko' | 'pt'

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
}

export default function ConversationClient({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const cfg = CONFIG[lang]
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

  async function sendMessage(text: string) {
    if (!text.trim() || loading || !scenario) return
    const userMsg: Message = { role: 'user', content: text.trim() }
    const updatedHistory = [...messages, userMsg]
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
          history: messages.map(m => ({ role: m.role, content: m.content })),
          userMessage: text.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok || typeof data.response !== 'string') throw new Error('converse failed')
      setMessages([...updatedHistory, {
        role: 'assistant',
        content: data.response,
        corrections: data.corrections ?? [],
      }])
    } catch {
      setMessages([...updatedHistory, {
        role: 'assistant',
        content: cfg.error,
        corrections: [],
      }])
    } finally {
      setLoading(false)
    }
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
      <main className="min-h-screen bg-gray-950 text-white">
        <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">💬</span>
            <span className="text-xl font-bold tracking-tight">TalkLengua</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href={cfg.learnHref} className="text-sm text-gray-400 hover:text-white transition-colors">
              ← Back to lessons
            </Link>
            <ThemeToggle />
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-6 py-12">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 bg-violet-900/40 border border-violet-700/50 rounded-full px-3 py-1 text-xs text-violet-300 mb-4">
              🤖 Powered by Claude AI
            </div>
            <h1 className="text-3xl font-bold mb-2">AI Conversation Partner</h1>
            <p className="text-gray-400">{cfg.intro}</p>
            <div className="mt-5 inline-flex rounded-full bg-white/5 border border-white/10 p-1 text-sm" role="tablist" aria-label="Language">
              {(['ko', 'pt'] as Lang[]).map(l => (
                <button
                  key={l}
                  role="tab"
                  aria-selected={lang === l}
                  onClick={() => { if (l !== lang) { setLang(l); setFormality('polite') } }}
                  className={`px-4 py-1.5 rounded-full font-semibold transition-colors ${lang === l ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  {CONFIG[l].flag} {CONFIG[l].name}
                </button>
              ))}
            </div>
          </div>

          {/* Scenario picker */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Choose a scenario</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {SCENARIOS.map(s => (
                <button
                  key={s.id}
                  onClick={() => setScenario(s.id)}
                  className={`text-left rounded-2xl p-5 border transition-all ${
                    scenario === s.id
                      ? 'bg-violet-900/40 border-violet-500'
                      : 'bg-gray-900 border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="text-2xl mb-2">{s.emoji}</div>
                  <div className="font-semibold text-white mb-1">{s.label}</div>
                  <div className="text-xs text-gray-400">{s.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Formality picker */}
          <div className="mb-10">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">{cfg.levelTitle}</h2>
            <div className="grid grid-cols-3 gap-3">
              {FORMALITY_OPTIONS.map(f => (
                <button
                  key={f.id}
                  onClick={() => setFormality(f.id)}
                  className={`text-left rounded-2xl p-4 border transition-all ${
                    formality === f.id
                      ? 'bg-violet-900/40 border-violet-500'
                      : 'bg-gray-900 border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className={`${cfg.fontCls} font-bold text-lg text-white mb-1`}>{f.native}</div>
                  <div className="font-semibold text-sm text-gray-300 mb-1">{f.label}</div>
                  <div className="text-xs text-gray-500">{f.description}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStart}
            disabled={!scenario}
            className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors text-lg"
          >
            {scenario ? `Start conversation →` : 'Select a scenario to begin'}
          </button>
        </div>
      </main>
    )
  }

  // ── Chat screen ────────────────────────────────────────────────────────────
  const selectedScenario = SCENARIOS.find(s => s.id === scenario)!
  const selectedFormality = FORMALITY_OPTIONS.find(f => f.id === formality)!

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-xl">{selectedScenario.emoji}</span>
          <div>
            <div className="font-semibold text-sm">{selectedScenario.label}</div>
            <div className="text-xs text-gray-500">
              <span className={cfg.fontCls}>{selectedFormality.native}</span> · {selectedFormality.label}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            ← New conversation
          </button>
          <ThemeToggle />
        </div>
      </nav>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 max-w-2xl mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">{selectedScenario.emoji}</div>
            <p className="text-gray-400 text-sm">{cfg.emptyHint}</p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
              {/* Bubble */}
              <div className={`rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-violet-600 text-white rounded-br-sm'
                  : 'bg-gray-800 text-white rounded-bl-sm'
              }`}>
                <p className={`${cfg.fontCls} leading-relaxed`}>{msg.content}</p>
                {msg.role === 'assistant' && (
                  <div className="mt-2 flex justify-end">
                    <SpeakButton text={msg.content} lang={lang} size="sm" />
                  </div>
                )}
              </div>

              {/* Corrections */}
              {msg.role === 'assistant' && msg.corrections && msg.corrections.length > 0 && (
                <div className="w-full">
                  <button
                    onClick={() => setExpandedCorrections(expandedCorrections === i ? null : i)}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                  >
                    ✏️ {msg.corrections.length} correction{msg.corrections.length > 1 ? 's' : ''}
                    {expandedCorrections === i ? ' ▲' : ' ▼'}
                  </button>
                  {expandedCorrections === i && (
                    <div className="mt-2 space-y-2">
                      {msg.corrections.map((c, ci) => (
                        <div key={ci} className="bg-amber-900/20 border border-amber-700/40 rounded-xl p-3 text-sm">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`${cfg.fontCls} text-red-400 line-through`}>{c.original}</span>
                            <span className="text-gray-500">→</span>
                            <span className={`${cfg.fontCls} text-green-400 font-semibold`}>{c.corrected}</span>
                            <SpeakButton text={c.corrected} lang={lang} size="sm" />
                          </div>
                          <p className="text-gray-300 text-xs leading-relaxed">{c.explanation}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="border-t border-white/10 px-4 py-4 flex-shrink-0">
        <div className="max-w-2xl mx-auto flex gap-3 items-end">
          <MicButton lang={lang} onResult={text => setInput(text)} disabled={loading} />
          <textarea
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
            className={`flex-1 bg-gray-900 border border-white/10 rounded-xl px-4 py-3 text-white ${cfg.fontCls} placeholder:text-gray-600 focus:outline-none focus:border-violet-500 resize-none disabled:opacity-60`}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white font-semibold px-5 py-3 rounded-xl transition-colors flex-shrink-0"
          >
            Send
          </button>
        </div>
        <p className="text-center text-xs text-gray-700 mt-2">Enter to send · Shift+Enter for new line · 🎤 to speak</p>
      </div>
    </main>
  )
}
