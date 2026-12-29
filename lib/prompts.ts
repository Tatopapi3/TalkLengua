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

export const isLatinPromptLang = (code: string): boolean => code in LATIN_PROMPTS
