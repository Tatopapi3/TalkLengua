// Server-side prompt facts for the second-tier languages (es, fr, de, it). Korean and Portuguese keep their own,
// longer prompts in the API routes. Keep these conservative and standard: they steer the AI tutor, not the course.

export interface LatinPromptFacts {
  name: string
  variety: string
  /** What the AI must avoid (regional forms the course does not teach). */
  avoid: string
  /** Register wording per formality level. */
  registers: { casual: string; polite: string; formal: string }
  /** Real mistakes worth correcting at A1. */
  mistakes: string
  /** Pronunciation topics for grading tips. */
  soundTips: string
  /** Extra tutor rules (Japanese and Mandarin: script handling). Appended as rule 8. */
  extra?: string
}

export const LATIN_PROMPTS: Record<string, LatinPromptFacts> = {
  es: {
    name: 'Spanish',
    variety: 'Latin American Spanish (neutral, understood everywhere in Latin America)',
    avoid: 'vosotros/vosotras forms and Spain-only vocabulary (for example "coche", "ordenador", "vale"); use ustedes for the plural',
    registers: {
      casual: 'Informal: tú with friends and people your age, relaxed everyday vocabulary, no heavy slang',
      polite: 'Neutral: standard everyday Spanish; use tú with a friendly learner but keep the tone courteous (usted is fine for strangers)',
      formal: 'Formal: usted, full polite phrases (por favor, con gusto, le agradezco), professional or very respectful contexts',
    },
    mistakes: 'noun gender and article agreement, adjective agreement, ser vs estar, verb endings, gustar constructions, ¿ ? ¡ ! punctuation and accents',
    soundTips: 'the five pure vowels, the rolled rr, the silent h, b/v sounding the same, j and g before e/i, ñ, ll/y, and the stressed syllable (written accents)',
  },
  fr: {
    name: 'French',
    variety: 'Standard French (France)',
    avoid: 'Quebec-only forms and heavy slang or verlan',
    registers: {
      casual: 'Informal: tu with friends and young people, relaxed but correct everyday French',
      polite: 'Polite: vous, clear and courteous standard French for most adult situations',
      formal: 'Formal: vous, full forms and polite formulas (je voudrais, veuillez, enchanté), professional contexts',
    },
    mistakes: 'noun gender and article agreement, adjective agreement and position, être/avoir, verb endings (-er verbs), contractions and elision (l\'ami, j\'ai), negation (ne … pas), accents',
    soundTips: 'nasal vowels (an/on/in), the French r, u vs ou, silent final consonants, liaison, é/è/ê, and the stress on the last syllable',
  },
  de: {
    name: 'German',
    variety: 'Standard German (Hochdeutsch)',
    avoid: 'Swiss-only or Austrian-only forms and heavy dialect',
    registers: {
      casual: 'Informal: du with friends, family and young people, relaxed everyday German',
      polite: 'Polite: Sie, clear and courteous standard German for most adult situations',
      formal: 'Formal: Sie, full polite phrases (Könnten Sie bitte …, Vielen Dank), professional contexts',
    },
    mistakes: 'noun gender and the articles der/die/das, capitalising nouns, nominative/accusative, verb in second position, verb endings, word order with separable verbs, ß and umlauts',
    soundTips: 'umlauts (ä, ö, ü), ch (ich-Laut and ach-Laut), the German r, z = ts, w = v, v = f, s before a vowel, final devoicing and stressed syllables',
  },
  it: {
    name: 'Italian',
    variety: 'Standard Italian',
    avoid: 'regional dialects and heavy slang',
    registers: {
      casual: 'Informal: tu with friends and young people, relaxed everyday Italian',
      polite: 'Polite: Lei, clear and courteous standard Italian for most adult situations',
      formal: 'Formal: Lei, full polite phrases (Mi scusi, Vorrei, Grazie mille), professional contexts',
    },
    mistakes: 'noun gender and article agreement (il/lo/la/l\'), adjective agreement, essere/avere, verb endings, preposition + article contractions (del, nel, alla), double consonants, accents',
    soundTips: 'the seven vowels, double consonants held longer, c/g before e/i (ch/gh before them), gn, gl, sc, z, the rolled r, and the stressed syllable',
  },
}

/** Japanese and Mandarin: same shape, different script rules. */
export const ASIAN_PROMPTS: Record<string, LatinPromptFacts> = {
  ja: {
    name: 'Japanese',
    variety: 'Standard Japanese (Tokyo standard)',
    avoid: 'Kansai or other dialect forms, heavy slang, and kanji beyond the common beginner ones (N5 level): write everything else in hiragana',
    registers: {
      casual: 'Casual (タメ口): plain forms (だ, する, ない), friendly everyday speech with friends and family; no slang beyond very common words',
      polite: 'Polite (丁寧語): です / ます forms throughout, clear and courteous standard Japanese for most adult situations',
      formal: 'Formal (敬語): です / ます with simple respectful and humble forms (いらっしゃる, ございます, お願いします) for work and customer service; keep it simple',
    },
    mistakes: 'particles (は, が, を, に, で, の, も), です / ます verb forms, adjective types (い-adjectives and な-adjectives), existence あります / います, counters, word order (verb last), politeness mismatch with the chosen style, and kana mistakes (long vowels, small っ, ゃゅょ)',
    soundTips: 'long vs short vowels, the small っ (doubled consonant), ん, the flap r (ら行), the pitch pattern (high-low) of common words, and the fact that every mora is about the same length',
    extra: 'Write in natural Japanese script (kanji only for very common beginner words, otherwise hiragana; katakana for loanwords). Do not add romaji or English inside the reply. If the learner writes in romaji, accept it, answer in Japanese script, and (if the romaji had mistakes) include one correction showing the right spelling in kana.',
  },
  zh: {
    name: 'Mandarin Chinese',
    variety: 'Standard Mandarin (Putonghua) in Simplified characters',
    avoid: 'Traditional characters, Taiwan-only or Cantonese forms, and heavy slang or internet language',
    registers: {
      casual: 'Casual: 你, relaxed everyday spoken Mandarin with friends, including sentence particles like 啊 and 吧',
      polite: 'Polite: 你 or 您 as fits, 请 and 谢谢, clear and courteous standard Mandarin for most adult situations',
      formal: 'Formal: 您 and full polite phrases (请问, 麻烦您, 不好意思), professional or very respectful contexts',
    },
    mistakes: 'word order (time and place before the verb), measure words (个, 本, 杯, 张), 是 / 有 / 在, 吗 and 呢 questions, 不 vs 没, 了 usage, 想 / 要 / 会 / 能, and wrong tone choices that change meaning',
    soundTips: 'the four tones and the neutral tone, third-tone sandhi, zh / ch / sh vs z / c / s, j / q / x, ü, and the aspirated vs unaspirated pairs (b/p, d/t, g/k)',
    extra: 'Write in Simplified Chinese characters only (no pinyin inside the reply). If the learner writes in pinyin, accept it, answer in Simplified Chinese, and include one correction showing the hanzi when helpful.',
  },
}

export const promptFacts = (code: string): LatinPromptFacts | undefined => LATIN_PROMPTS[code] ?? ASIAN_PROMPTS[code]

export const isLatinPromptLang = (code: string): boolean => code in LATIN_PROMPTS
