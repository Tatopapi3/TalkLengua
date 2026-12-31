import Link from 'next/link'
import { COURSES } from '@/content/courses'
import { LATER_LANGUAGES } from '@/content/languages'
import { LANG_META, MORE_LANGS } from '@/lib/lang'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'
import { FlagTile, ProgressRing } from '@/components/ui/bits'
import { diffSentence } from '@/lib/diff'

const ko = COURSES.ko!
const pt = COURSES.pt!

const LANGUAGE_CARDS = [
  {
    code: 'ko' as const,
    flag: '🇰🇷',
    name: 'Korean',
    native: '한국어',
    lang: 'ko',
    pitch: 'From Hangul to your first conversations: the alphabet, particles, speech levels and pronunciation quests.',
    stats: [`${ko.soundLessons.length} Hangul modules`, `${ko.grammarUnits.length} grammar units`, `${ko.pronunciationQuests.length} quests`],
    level: 'A1–A2',
    learn: '/learn/ko',
    talk: '/conversation',
  },
  {
    code: 'pt' as const,
    flag: '🇧🇷',
    name: 'Portuguese',
    native: 'Português do Brasil',
    lang: 'pt-BR',
    pitch: 'Brazilian Portuguese from the nasal vowels up: sounds, gender, ser vs estar, verbs and everyday politeness.',
    stats: [`${pt.soundLessons.length} sound modules`, `${pt.grammarUnits.length} grammar units`, `${pt.pronunciationQuests.length} quests`],
    level: 'A1',
    learn: '/learn/pt',
    talk: '/conversation?lang=pt',
  },
]

const STEPS = [
  { n: '1', title: 'Learn the sounds', body: 'Hangul in an hour, or the Brazilian vowels, nasals and spelling rules, each with audio and a quiz.' },
  { n: '2', title: 'Say it out loud', body: 'Pronunciation Quests listen through your microphone and score every word with a short tip.' },
  { n: '3', title: 'Talk it through', body: 'Chat with an AI partner at the formality you pick. Every slip comes back as a correction.' },
]

const FEATURES = [
  { icon: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z', title: 'AI conversation practice', desc: 'Real scenarios: ordering food, making friends, work. Choose Korean or Portuguese (or Spanish, French, German, Italian), pick how formal to be, and get grammar corrections inline.', href: '/conversation', cta: 'Start talking' },
  { icon: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11v1a6 6 0 0 0 12 0v-1M12 18v3', title: 'Pronunciation quests', desc: 'Say words out loud and get scored with a tip. Hangul in Korean; nasal vowels, lh/nh and the Brazilian r in Portuguese.', href: '/learn/pt/pronunciation', cta: 'Try a quest' },
  { icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2', title: 'Progress you can see', desc: 'XP, accuracy and course completion per language, plus a review queue for the questions you keep missing.', href: '/progress', cta: 'View progress' },
]

const SCENARIOS = [
  { emoji: '👋', label: 'Introduce yourself', ko: '자기소개', pt: 'Apresentar-se' },
  { emoji: '🍜', label: 'Order food', ko: '음식 주문', pt: 'Pedir comida' },
  { emoji: '🗺️', label: 'Ask directions', ko: '길 묻기', pt: 'Pedir direções' },
  { emoji: '🤝', label: 'Make a friend', ko: '친구 사귀기', pt: 'Fazer um amigo' },
  { emoji: '💼', label: 'At work', ko: '직장에서', pt: 'No trabalho' },
  { emoji: '💬', label: 'Free chat', ko: '자유 대화', pt: 'Conversa livre' },
]

const DEMO = diffSentence('저는 비빔밥 먹고 싶어요', '저는 비빔밥을 먹고 싶어요')

function Words({ words, kind }: { words: { text: string; changed: boolean }[][]; kind: 'removed' | 'added' }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          {i > 0 && ' '}
          {w.map((s, k) =>
            s.changed ? (
              <mark key={k} className={`rounded px-0.5 ${kind === 'removed' ? 'bg-bad-soft text-bad line-through decoration-2' : 'bg-ok-soft font-bold text-ok'}`}>{s.text}</mark>
            ) : (
              <span key={k}>{s.text}</span>
            ),
          )}
        </span>
      ))}
    </>
  )
}

export default function HomePage() {
  return (
    <div>
      <AppNav />
      <main id="main">
        {/* Hero */}
        <section className="mx-auto grid max-w-5xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="anim-rise">
            <p className="chip border-line-strong bg-surface text-muted"><span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden /> AI-powered language learning</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Speak Korean.<br />
              <span className="gradient-text whitespace-nowrap">Speak Portuguese.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Practise real conversations with an AI tutor, train your pronunciation with instant feedback, and learn the sounds and grammar from scratch, all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/conversation" className="btn-primary px-5 py-3.5">Start a conversation →</Link>
              <Link href="/learn/ko" data-lang="ko" className="btn-secondary px-4 py-3.5"><span aria-hidden>🇰🇷</span> Learn Korean</Link>
              <Link href="/learn/pt" data-lang="pt" className="btn-secondary px-4 py-3.5"><span aria-hidden>🇧🇷</span> Learn Portuguese</Link>
            </div>
          </div>

          {/* What a correction looks like */}
          <div className="anim-rise relative" style={{ animationDelay: '120ms' }} aria-label="Preview of a conversation with a correction">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] opacity-70 blur-2xl" style={{ background: 'linear-gradient(135deg, var(--ko-soft), var(--pt-soft))' }} aria-hidden />
            <div className="card p-5 sm:p-6" data-lang="ko">
              <div className="flex items-center gap-2 text-xs font-semibold text-subtle"><span aria-hidden>🍜</span> Order food · <span lang="ko" className="font-korean">요체</span></div>
              <div className="mt-4 flex justify-end">
                <p lang="ko" className="font-korean max-w-[85%] rounded-2xl rounded-br-md bg-ko-solid px-4 py-2.5 text-white">저는 비빔밥 먹고 싶어요</p>
              </div>
              <div className="mt-3">
                <p lang="ko" className="font-korean max-w-[88%] rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-2.5">네, 좋아요! 뭘 드시겠어요? 비빔밥이 맛있어요.</p>
              </div>
              <div className="mt-3 rounded-xl border border-warn-line bg-warn-soft p-3.5 text-sm">
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-warn">✏️ 1 correction</p>
                <p lang="ko" className="font-korean leading-relaxed">
                  <Words words={DEMO.original} kind="removed" /> <span className="text-subtle" aria-hidden>→</span> <Words words={DEMO.corrected} kind="added" />
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">Add the object particle 을 after 비빔밥 so the dish is marked as the object.</p>
              </div>
              <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                <ProgressRing value={92} size={48} stroke={5} tone="ok" label="Pronunciation score 92 out of 100"><span className="text-sm font-bold">92</span></ProgressRing>
                <p className="text-xs leading-snug text-muted"><b className="text-fg">Pronunciation score.</b> Clear vowels and a nice rhythm. Soften the final ㅇ slightly.</p>
              </div>
            </div>
          </div>
        </section>

        {/* The two courses */}
        <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="courses-h">
          <h2 id="courses-h" className="sr-only">Courses</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {LANGUAGE_CARDS.map(c => (
              <article key={c.name} data-lang={c.code} className="card relative flex flex-col overflow-hidden p-6">
                <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl" style={{ background: 'var(--accent-soft)' }} aria-hidden />
                <div className="relative mb-4 flex items-center gap-4">
                  <FlagTile code={c.code} flag={c.flag} size="lg" />
                  <div>
                    <h3 className="text-2xl font-bold leading-tight">{c.name}</h3>
                    <p lang={c.lang} className={`${c.code === 'ko' ? 'font-korean' : ''} text-sm text-muted`}>{c.native}</p>
                  </div>
                  <span className="chip ml-auto self-start border-accent-line bg-accent-soft text-accent">{c.level}</span>
                </div>
                <p className="relative text-[15px] leading-relaxed text-muted">{c.pitch}</p>
                <ul className="relative mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {c.stats.map(s => <li key={s} className="chip border-line bg-surface-2 text-muted">{s}</li>)}
                </ul>
                <div className="relative mt-6 flex flex-wrap gap-3">
                  <Link href={c.learn} className="btn-primary">Start learning →</Link>
                  <Link href={c.talk} className="btn-secondary">Talk to the AI</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Second tier: more languages */}
        <section className="mx-auto max-w-5xl px-4 pb-6 pt-8 sm:px-6" aria-labelledby="more-h">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow">More languages</p>
              <h2 id="more-h" className="mt-1 text-xl font-bold">Also on TalkLengua</h2>
            </div>
            <p className="max-w-sm text-xs text-subtle">Beginner (A1) courses with sounds, grammar, flashcards, listening and AI conversation. Content is AI-drafted and still under review.</p>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MORE_LANGS.map(code => {
              const m = LANG_META[code]
              const c = COURSES[code]
              if (!c) return null
              return (
                <li key={code} data-lang={code}>
                  <Link href={`/learn/${code}`} className="card-interactive flex h-full flex-col gap-2 p-4">
                    <span className="flex items-center gap-3">
                      <FlagTile code={code} flag={m.flag} size="sm" />
                      <span>
                        <span className="block font-bold leading-tight">{m.name}</span>
                        <span lang={m.tag} className="block text-xs text-muted">{m.native}</span>
                      </span>
                      <span className="chip ml-auto self-start border-accent-line bg-accent-soft text-accent">A1</span>
                    </span>
                    <span className="text-xs text-subtle">{c.soundLessons.length} sound modules · {c.grammarUnits.length} grammar units · {c.pronunciationQuests.length} quests</span>
                  </Link>
                </li>
              )
            })}
          </ul>
          {LATER_LANGUAGES.length > 0 && (
            <p className="mt-5 text-center text-sm text-subtle">
              Coming later: {LATER_LANGUAGES.map(l => `${l.flag} ${l.name}`).join(' · ')}
            </p>
          )}
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6" aria-labelledby="how-h">
          <p className="eyebrow text-center">How it works</p>
          <h2 id="how-h" className="mt-2 text-center text-3xl font-bold">Hear it, say it, use it</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map(s => (
              <li key={s.n} className="card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl text-base font-bold text-white" style={{ backgroundImage: 'linear-gradient(135deg, var(--ko-solid), var(--pt-solid))' }} aria-hidden>{s.n}</span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Scenarios */}
        <section className="border-y border-line bg-surface/50" aria-labelledby="scen-h">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
            <h2 id="scen-h" className="eyebrow mb-6 text-center">Practise real-life scenarios</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {SCENARIOS.map(s => (
                <li key={s.label}>
                  <Link href="/conversation" className="card-interactive flex h-full flex-col items-center gap-1 p-4 text-center">
                    <span className="text-3xl" aria-hidden>{s.emoji}</span>
                    <span className="text-sm font-semibold leading-tight">{s.label}</span>
                    <span lang="ko" className="font-korean text-xs text-subtle">{s.ko}</span>
                    <span lang="pt-BR" className="whitespace-nowrap text-xs text-subtle">{s.pt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6" aria-labelledby="feat-h">
          <p className="eyebrow text-center">Everything you need</p>
          <h2 id="feat-h" className="mt-2 text-center text-3xl font-bold">One app. Korean and Portuguese first. Real progress.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {FEATURES.map(f => (
              <div key={f.title} className="card flex flex-col p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-line bg-accent-soft text-accent" aria-hidden>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={f.icon} /></svg>
                </span>
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{f.desc}</p>
                <Link href={f.href} className="mt-5 text-sm font-semibold text-accent underline-offset-4 hover:underline">{f.cta} →</Link>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-line px-4 py-8 sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-subtle">Built with Claude · OpenAI text to speech · Supabase · Next.js</p>
            <p className="text-xs text-subtle">© 2026 TalkLengua · Juan Fernandez</p>
          </div>
        </footer>
      </main>
      <TabBarSpacer />
    </div>
  )
}
