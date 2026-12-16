# TalkLengua (HyeoTalk)

**An AI language tutor you can actually talk to. Korean first, Portuguese next, more languages after that.**

[![Live](https://img.shields.io/badge/live-hyeotalk.vercel.app-7c3aed)](https://hyeotalk.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Claude](https://img.shields.io/badge/AI-Claude-d97706)

> The repository is called **TalkLengua**; the app is branded **HyeoTalk** (the Korean course came first). Live app: **<https://hyeotalk.vercel.app>**

![HyeoTalk home page](docs/screenshots/home.png)

## Why it exists

Most language apps teach you to tap the right word. Real fluency is speaking, getting corrected, and trying again. TalkLengua pairs a structured course (alphabet, grammar, quizzes) with the three things a tutor gives you: someone to talk to, someone to explain *why* you were wrong, and someone to listen to your pronunciation.

## Primary focus: Korean and Portuguese

### 🇰🇷 Korean (available now)

Korean is the complete, working course. A learner can:

- **Learn Hangul from scratch**: three modules (basic vowels, basic consonants, syllable blocks) with the character tables, romanization and audio.
- **Work through grammar units** in order, each with an explanation, examples and quizzes: SOV word order, topic particles 은/는, subject particles 이/가, object particles 을/를, and speech levels (존댓말 vs 반말). Grammar unlocks after Hangul, because reading comes first.
- **Practise pronunciation with "Pronunciation Quests"**: five quests (vowel sounds, greetings, numbers, food, daily phrases). The app plays the word, listens to you through the browser microphone, and Claude scores the attempt with a short, encouraging note.
- **Hold real conversations** with Claude in six scenarios (introduce yourself, order food, ask directions, make a friend, at work, free chat) at three formality levels: 반말, 요체 and 합쇼체. Claude replies in Korean and returns inline grammar corrections with a one-line reason. Romanization is accepted if you can't type Hangul yet.
- **Get a "why was I wrong?" explanation** for any quiz mistake, cached so the same mistake is never paid for twice.

### 🇧🇷 Portuguese (next)

Portuguese is the next course to ship and is **not yet playable**: its lesson page says "Coming soon". What is already in place for it:

- It is registered in the language list (A1 to B1, Brazilian flag) and in the database schema (`language_code`).
- Speech recognition is already mapped to `pt-BR`.
- The AI explanation route already knows Portuguese, and the conversation route has a generic (non-Korean-specific) tutoring prompt that works for it.

What it still needs is the course content itself: the Korean course is data in `content/korean/`, and Portuguese gets the same treatment in `content/portuguese/` (grammar units, quizzes, pronunciation quests) plus a Portuguese-specific conversation prompt. The code does not distinguish Brazilian from European Portuguese; the current target is Brazilian (`pt-BR`).

## Also supports (second focus)

Russian, Spanish, English, French and German are registered in `content/languages.ts` at A1 to A2 with the same plumbing (speech language codes, explainer names). Like Portuguese they are placeholders until lesson content is written, and they come after Portuguese.

| Language | Status |
| --- | --- |
| Korean | Course live: Hangul, 5 grammar units, pronunciation quests, AI conversation |
| Portuguese (pt-BR) | Next: registered, speech + AI routes ready, content not written |
| Russian, Spanish, English, French, German | Registered placeholders, "Coming soon" |

## Features

| | |
| --- | --- |
| **Conversation partner** | Claude (Sonnet) plays a native speaker in a chosen scenario and formality; every reply carries structured corrections (`original`, `corrected`, `explanation`). |
| **Quizzes** | Multiple choice, fill-in-the-blank and sentence reorder; XP for every answer; questions you miss twice come back in **Review**. |
| **AI explanations** | A wrong answer opens a short explanation written for the learner's CEFR level, stored in Supabase so repeats are free. |
| **Pronunciation Quests** | Browser speech recognition (Chrome) turns your voice into text; Claude (Haiku) grades it generously for beginners and returns a score and one sentence of feedback. |
| **Text to speech** | A neural voice (OpenAI `tts-1-hd`, voice `nova`) reads prompts and words aloud. |
| **Progress** | XP, completed lessons and answer history, saved in the browser. |
| **Dark/light theme** | System-aware, with a toggle. |

| Learn | Pronunciation | Conversation |
| --- | --- | --- |
| ![Learn Korean](docs/screenshots/learn-korean.png) | ![Pronunciation quests](docs/screenshots/pronunciation.png) | ![Conversation setup](docs/screenshots/conversation.png) |

## How pronunciation grading works

1. The learner presses the mic. The browser's `SpeechRecognition` (set to the target language) streams a live transcript, and **Stop & Grade** ends it.
2. The transcript, the target word, its romanization and its meaning go to `POST /api/grade`.
3. Claude Haiku replies with JSON: `{ "correct", "score", "feedback" }`. The prompt tells it to be generous with beginners, so a phonetically close attempt or the romanized word counts.
4. If grading fails or the transcript is empty, the page falls back to a simple string comparison instead of breaking.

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
 ├─ content/korean/*.ts     course data (Hangul, grammar units + quizzes, pronunciation quests)
 ├─ lib/progress/store.ts   XP, completed lessons, attempts (localStorage)
 ├─ lib/speech/*            SpeechRecognition + audio playback hooks
 └─ app/                    pages: learn, unit, hangul, pronunciation, conversation, review, progress
        │ fetch
        ▼
Next.js route handlers (app/api/*)       every route: rate limit per IP + bounded input (lib/apiGuard.ts)
 ├─ /converse   Claude Sonnet → Korean reply + corrections JSON
 ├─ /grade      Claude Haiku  → pronunciation score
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

`npm run build` also needs the variables to exist (the OpenAI client is created when the route loads), so set them first; any placeholder value is enough for a build, real keys are needed to use the AI features.

For the explanation cache, run `supabase/schema.sql` in your Supabase project's SQL editor. Without it, quizzes and conversation still work and only the "why was I wrong?" explanations fail.

Use **Chrome** for the microphone features.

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
  learn/[lang]/                     course home (Hangul, grammar, quests)
  learn/[lang]/hangul/[lessonId]/   Hangul modules
  learn/[lang]/unit/[unitId]/       grammar lessons + quizzes
  learn/[lang]/pronunciation/       Pronunciation Quests
  conversation/  review/  progress/
  api/{converse,grade,explain,tts,transcribe}/
content/
  languages.ts                      language registry (ko, pt, ru, es, en, fr, de)
  korean/                           hangul.ts, grammar.ts, pronunciation.ts
lib/  quiz/ progress/ speech/ supabase/ apiGuard.ts
supabase/schema.sql
```

## Roadmap

- [ ] **Portuguese course (pt-BR)**: A1 grammar units, quizzes, pronunciation quests, and a Portuguese conversation prompt with formality (tu/você) and common Brazilian phrasing
- [ ] Finish the Korean course: more grammar units (A1 to B2), vocabulary quests, listening exercises
- [ ] Accounts and cloud progress (the Supabase tables exist; the app still saves progress in the browser)
- [ ] Spaced repetition for the review queue
- [ ] Second-focus languages: Spanish, French, German, Russian, English
- [ ] Shared rate-limit store for the AI routes

## Author

Built by **Juan Fernandez**, AI Product Engineer. Live at [hyeotalk.vercel.app](https://hyeotalk.vercel.app) · Source at [github.com/Tatopapi3/TalkLengua](https://github.com/Tatopapi3/TalkLengua).
