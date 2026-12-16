# TalkLengua

**An AI language tutor you can actually talk to. Korean and Brazilian Portuguese first, more languages after that.**

[![Live](https://img.shields.io/badge/live-hyeotalk.vercel.app-7c3aed)](https://hyeotalk.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Claude](https://img.shields.io/badge/AI-Claude-d97706)

Live app: **<https://hyeotalk.vercel.app>** (the Vercel project kept its original address; the app itself is TalkLengua).

![TalkLengua home page](docs/screenshots/home.png)

## Why it exists

Most language apps teach you to tap the right word. Real fluency is speaking, getting corrected, and trying again. TalkLengua pairs a structured course (sounds or alphabet, grammar, quizzes) with the three things a tutor gives you: someone to talk to, someone who listens to how you say it, and someone who explains why you were wrong.

## Primary focus: Korean and Portuguese

Both courses have the same shape: learn the sounds, work through grammar units with quizzes, practise out loud with Pronunciation Quests, then chat with the AI partner in everyday scenarios.

| | 🇰🇷 Korean | 🇧🇷 Portuguese (Brazil) |
| --- | --- | --- |
| Sounds | 3 Hangul modules | 4 modules: vowels & accents, nasal vowels, tricky consonants, stress & spelling marks |
| Grammar units | 5 (A1) | 10 (A1) |
| Quiz questions | 19 | 55 |
| Pronunciation Quests | 5 quests, 27 words | 7 quests, 37 words, each with an English-friendly respelling and a tip |
| AI conversation | 6 scenarios, 3 speech levels (반말, 요체, 합쇼체) | 6 scenarios, 3 registers (Informal, Neutral, Formal: você / tu / o senhor) |
| Speech recognition | `ko-KR` | `pt-BR` |

### 🇰🇷 Korean

- **Learn Hangul from scratch**: basic vowels, basic consonants and syllable blocks, with character tables, romanization and audio.
- **Grammar units** in order, each with an explanation, examples and quizzes: SOV word order, topic particles 은/는, subject particles 이/가, object particles 을/를, and speech levels (존댓말 vs 반말).
- **Pronunciation Quests**: vowel sounds, greetings, numbers, food and daily phrases.
- **Conversation** with Claude at three formality levels; replies come back in Korean with structured corrections.

### 🇧🇷 Portuguese (pt-BR)

- **Sounds & spelling** (34 sound cards): open vs closed é/ó and ê/ô, the nasal vowels (ã, ão, ãe, õe, -m/-n), lh, nh, the Brazilian r/rr, ç, ch, x, s between vowels, "d/t before i", and where the stress falls. Every card has the word, an English-friendly respelling (CAPITALS = stressed syllable, ~ = nasal vowel), a note and audio.
- **Ten grammar units**: gender and articles, plurals and adjective agreement, pronouns (você, tu, a gente, o senhor/a senhora), ser vs estar, regular present tense (-ar/-er/-ir), ter/ir/fazer/querer plus the near future, contractions (no, na, do, da, ao, pelo), greetings, politeness and question words, possessives, and numbers, days and telling time. Quiz types: multiple choice, fill in the blank, sentence reorder.
- **Pronunciation Quests**: vowels, nasal sounds, tricky consonants, greetings, numbers 1-5, food and daily phrases.
- **Conversation** in Brazilian Portuguese: the prompt forbids European forms, matches the chosen register, and gives one gentle correction when you only forget an accent.
- **Scope today**: A1. Next up are the past tense (pretérito perfeito), more verbs and A2 units. The content was written and checked by the developer with AI assistance and has not yet been reviewed by a native speaker; corrections are welcome.

## Also supports (second focus)

Russian, Spanish, English, French and German are registered in `content/languages.ts` (speech language codes, explainer names) and shown as "coming later". They have no lessons yet.

| Language | Status |
| --- | --- |
| Korean | Course live: Hangul, 5 grammar units, 5 quests, AI conversation |
| Portuguese (pt-BR) | Course live: 4 sound modules, 10 grammar units, 7 quests, AI conversation |
| Russian, Spanish, English, French, German | Registered placeholders, "Coming later" |

## Screenshots

| Portuguese course | Sounds & spelling | Quiz |
| --- | --- | --- |
| ![Learn Portuguese](docs/screenshots/learn-portuguese.png) | ![Portuguese sounds](docs/screenshots/portuguese-sounds.png) | ![Portuguese quiz](docs/screenshots/portuguese-quiz.png) |

| Korean course | Pronunciation (Portuguese) | Pronunciation (Korean) |
| --- | --- | --- |
| ![Learn Korean](docs/screenshots/learn-korean.png) | ![Pronunciation quest in Portuguese](docs/screenshots/pronunciation.png) | ![Pronunciation quest in Korean](docs/screenshots/pronunciation-korean.png) |

| AI conversation | Mobile |
| --- | --- |
| ![Conversation setup](docs/screenshots/conversation.png) | ![Mobile course page](docs/screenshots/mobile-learn.png) |

## Features

| | |
| --- | --- |
| **Conversation partner** | Claude (Sonnet) plays a native speaker in a chosen scenario and formality/register; every reply carries structured corrections (`original`, `corrected`, `explanation`). |
| **Quizzes** | Multiple choice, fill-in-the-blank and sentence reorder; XP for every answer; questions you miss twice come back in **Review** (both languages). |
| **AI explanations** | A wrong answer opens a short explanation written for the learner's CEFR level, stored in Supabase so repeats are free. |
| **Pronunciation Quests** | Browser speech recognition (Chrome) turns your voice into text; Claude (Haiku) grades it generously for beginners and returns a score and one sentence of feedback (Portuguese feedback targets nasal vowels, lh/nh, open vs closed vowels and stress). |
| **Text to speech** | A neural voice (OpenAI `tts-1-hd`, voice `nova`) reads prompts and words aloud; it detects the language from the text. |
| **Progress** | XP, completed lessons and answer history, saved in the browser, with a Korean / Portuguese switch. |
| **Dark/light theme** | System-aware, with a toggle. |

## How pronunciation grading works

1. The learner presses the mic. The browser's `SpeechRecognition` (set to the course language, `ko-KR` or `pt-BR`) streams a live transcript, and **Stop & Grade** ends it.
2. The transcript, the target word, its romanization/respelling and its meaning go to `POST /api/grade`.
3. Claude Haiku replies with JSON: `{ "correct", "score", "feedback" }`. The prompt tells it to be generous with beginners, so a phonetically close attempt counts. For Portuguese it knows the recognizer returns written words, so the right spelling (accents ignored) counts as correct.
4. If grading fails or the transcript is empty, the page falls back to a simple comparison instead of breaking (accent-insensitive for Portuguese).

Earlier versions used OpenAI Whisper for transcription. The `/api/transcribe` route and `useWhisper` hook are still in the repo, but the app currently uses the browser recognizer because feedback is instant and it costs nothing.

## Tech stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- **AI**: Anthropic Claude (`claude-sonnet-4-6` for conversation and explanations, `claude-haiku-4-5` for pronunciation grading), OpenAI for text to speech
- **Data**: Supabase (Postgres) for the explanation cache; the schema also defines profiles, progress, quiz history and conversation tables for the accounts feature
- **Validation**: Zod on every AI route
- **Hosting**: Vercel

## Architecture

```
Browser
 ├─ content/korean/*.ts     Korean course (Hangul, grammar units + quizzes, pronunciation quests)
 ├─ content/portuguese/*.ts Portuguese course (sounds, grammar units + quizzes, pronunciation quests)
 ├─ content/courses.ts      registry: pages ask for a course by language code
 ├─ components/learn, components/conversation   shared lesson and chat views
 ├─ lib/progress/store.ts   XP, completed lessons, attempts (localStorage)
 ├─ lib/speech/*            SpeechRecognition + audio playback hooks
 └─ app/                    pages: learn, unit, sounds/hangul, pronunciation, conversation, review, progress
        │ fetch
        ▼
Next.js route handlers (app/api/*)       every route: rate limit per IP + bounded input (lib/apiGuard.ts)
 ├─ /converse   Claude Sonnet → reply in Korean or pt-BR + corrections JSON
 ├─ /grade      Claude Haiku  → pronunciation score (Korean or Portuguese prompt)
 ├─ /explain    Claude + Supabase explainer_cache
 ├─ /tts        OpenAI speech
 └─ /transcribe OpenAI Whisper (kept, unused)
```

The AI routes spend the owner's API credits and need no sign-in, so each one validates input size and is rate limited per IP. The limiter is in-memory (a speed bump per serverless instance, not a global quota); a shared store is the upgrade path.

## Getting started

Requires Node 20+.

```bash
git clone https://github.com/Tatopapi3/TalkLengua.git
cd TalkLengua
npm install
cp .env.example .env.local   # then fill in the variables below
npm run dev                  # http://localhost:3000
```

The app builds and starts without any keys (clients are created on first use); real keys are only needed to use the AI features. Without them the AI routes answer with a clean error and the lessons, quizzes and progress still work.

For the explanation cache, run `supabase/schema.sql` in your Supabase project's SQL editor. Without it, quizzes and conversation still work and only the "why was I wrong?" explanations fail.

Use **Chrome** for the microphone features.

### Check the course content

```bash
npm run test:content
```

Validates every lesson in both courses: unique ids, each multiple-choice answer is among its options, sentence-reorder answers use exactly the words given, fill-in-the-blank prompts have a blank, and the course counts match their `*_META` objects.

### Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | `/api/converse`, `/api/grade`, `/api/explain` | Claude |
| `OPENAI_API_KEY` | `/api/tts`, `/api/transcribe` | Text to speech (and the unused Whisper route) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase clients | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser/server clients | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | `/api/explain` | Server-side cache writes. Never expose it to the browser. |

## Project structure

```
app/
  page.tsx                          landing page
  learn/[lang]/                     course home (sounds, grammar, quests)
  learn/ko/hangul/[lessonId]/       Hangul modules
  learn/pt/sounds/[lessonId]/       Portuguese sound modules
  learn/[lang]/unit/[unitId]/       grammar lessons + quizzes
  learn/[lang]/pronunciation/       Pronunciation Quests
  conversation/  review/  progress/
  api/{converse,grade,explain,tts,transcribe}/
components/  learn/ (SoundLessonView)  conversation/  ui/
content/
  languages.ts                      language registry (ko, pt, ru, es, en, fr, de)
  courses.ts                        which languages have a playable course
  korean/                           hangul.ts, grammar.ts, pronunciation.ts
  portuguese/                       sounds.ts, grammar.ts, pronunciation.ts
lib/  quiz/ progress/ speech/ supabase/ apiGuard.ts
scripts/validate-content.cjs        content checks (npm run test:content)
supabase/schema.sql
```

## Roadmap

- [x] **Portuguese course (pt-BR)**: sounds, 10 A1 grammar units, quizzes, pronunciation quests, and a conversation prompt with registers (você / tu / o senhor)
- [ ] Native-speaker review of the Portuguese content (and the respelling approximations)
- [ ] Portuguese: past tense (pretérito perfeito), more verbs, A2 units, listening exercises
- [ ] Finish the Korean course: more grammar units (A1 to B2), vocabulary quests, listening exercises
- [ ] Accounts and cloud progress (the Supabase tables exist; the app still saves progress in the browser)
- [ ] Spaced repetition for the review queue
- [ ] Second-focus languages: Spanish, French, German, Russian, English
- [ ] Shared rate-limit store for the AI routes

## Author

Built by **Juan Fernandez**, AI Product Engineer. Live at [hyeotalk.vercel.app](https://hyeotalk.vercel.app) · Source at [github.com/Tatopapi3/TalkLengua](https://github.com/Tatopapi3/TalkLengua).
