import type { Metadata } from 'next'
import Link from 'next/link'
import { AppNav, TabBarSpacer } from '@/components/ui/AppNav'

export const metadata: Metadata = { title: 'Credits and licences | TalkLengua', description: 'Open data and fonts used in TalkLengua, with their licences.' }

export default function Credits() {
  return (
    <div className="min-h-screen">
      <AppNav />
      <main id="main" className="mx-auto max-w-3xl px-4 pb-8 pt-8 sm:px-6 sm:pt-12">
        <p className="eyebrow">Credits</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Credits and licences</h1>
        <p className="mt-2 text-muted">TalkLengua uses open data and fonts. Thank you to the people who made them.</p>

        <section className="card mt-8 p-6" aria-labelledby="kvg">
          <h2 id="kvg" className="text-xl font-bold">Japanese stroke order: KanjiVG</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The stroke order and shape of every hiragana, katakana and kanji in the writing practice comes from{' '}
            <a className="font-semibold text-accent underline" href="https://kanjivg.tagaini.net" target="_blank" rel="noreferrer">KanjiVG</a>,
            copyright © 2009–2011 Ulrich Apel and the KanjiVG contributors, licensed under{' '}
            <a className="font-semibold text-accent underline" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">Creative Commons Attribution-Share Alike 3.0</a>.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            <b className="text-fg">The original work has been modified:</b> we kept only the stroke centre lines in order, turned the curves into short
            line segments, and dropped everything else. These converted files are shared under the same licence (CC BY-SA 3.0).
            The licence text is at <a className="font-semibold text-accent underline" href="/strokes/licenses/KANJIVG-COPYING.txt">/strokes/licenses/KANJIVG-COPYING.txt</a>.
          </p>
        </section>

        <section className="card mt-5 p-6" aria-labelledby="hw">
          <h2 id="hw" className="text-xl font-bold">Chinese stroke order: hanzi-writer-data, Make Me a Hanzi and Arphic</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The stroke order of the Chinese characters comes from{' '}
            <a className="font-semibold text-accent underline" href="https://github.com/chanind/hanzi-writer-data" target="_blank" rel="noreferrer">hanzi-writer-data</a>,
            which derives from{' '}
            <a className="font-semibold text-accent underline" href="https://github.com/skishore/makemeahanzi" target="_blank" rel="noreferrer">Make Me a Hanzi</a>.
            That project extracted the stroke data from fonts released by Arphic Technology Co., Ltd. (copyright © 1999) under the Arphic Public License.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            <b className="text-fg">This is a modified copy:</b> we kept only each stroke&apos;s centre line, flipped the vertical axis and scaled it
            (converted on 2026-12-30). The licence text is included unaltered at{' '}
            <a className="font-semibold text-accent underline" href="/strokes/licenses/ARPHICPL.TXT">/strokes/licenses/ARPHICPL.TXT</a>.
          </p>
        </section>

        <section className="card mt-5 p-6" aria-labelledby="fonts">
          <h2 id="fonts" className="text-xl font-bold">Fonts</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Noto Sans KR, Noto Sans JP and Noto Sans SC (Google), and Inter, under the{' '}
            <a className="font-semibold text-accent underline" href="https://openfontlicense.org" target="_blank" rel="noreferrer">SIL Open Font License 1.1</a>.
          </p>
        </section>

        <p className="mt-8 text-sm text-muted">The full notes live in the repository under <code>public/strokes/CREDITS.md</code>. <Link href="/" className="font-semibold text-accent underline">Back to home</Link></p>
      </main>
      <TabBarSpacer />
    </div>
  )
}
