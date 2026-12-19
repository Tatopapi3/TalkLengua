import type { GrammarUnit } from '@/types'

// Brazilian Portuguese (pt-BR), A1. Every quiz has exactly one defensible answer; `audio: ''` hides the speaker
// button where the prompt is an English instruction or contains a blank.

export const portugueseGrammarUnits: GrammarUnit[] = [
  {
    id: 'pt-g-01',
    language: 'pt',
    level: 'A1',
    order: 1,
    title: 'Gender & Articles: o, a, um, uma',
    subtitle: 'Every noun is masculine or feminine',
    explanation: `Every Portuguese noun is masculine or feminine, and the article in front of it must match.
Definite ("the"): o (masculine), a (feminine).
Indefinite ("a / an"): um (masculine), uma (feminine).
Most nouns ending in -o are masculine (o livro, o gato) and most ending in -a are feminine (a casa, a mesa).
Watch out for exceptions: o dia and o mapa are masculine, and so are many words ending in -ma (o problema, o tema, o programa). A mão and a foto are feminine.
Learn every new noun together with its article. (In these examples, é and são are "is" and "are": the verb ser, coming up in Unit 4.)`,
    examples: [
      { target: 'O livro é novo.', english: 'The book is new.' },
      { target: 'A casa é grande.', english: 'The house is big.' },
      { target: 'Eu tenho um cachorro e uma gata.', english: 'I have a dog and a (female) cat.' },
      { target: 'O problema é difícil.', english: 'The problem is difficult. (problema is masculine)' },
    ],
    lessons: [
      {
        id: 'pt-g-01-l-01',
        unitId: 'pt-g-01',
        order: 1,
        title: 'Choosing o, a, um, uma',
        content: `Look at the noun's ending first: -o is usually masculine, -a is usually feminine.
Then pick the article: o/a for a specific thing ("the"), um/uma for any one ("a/an").
Exceptions to memorise: o dia, o mapa, o problema, a mão, a foto.`,
        quiz: [
          {
            id: 'pt-q-art-1',
            type: 'multiple_choice',
            prompt: 'Which article means "the" before a feminine noun? ___ casa',
            audio: '',
            options: ['o', 'a', 'um', 'uma'],
            correctAnswer: 'a',
            grammarTopic: 'Articles o/a/um/uma',
            level: 'A1',
          },
          {
            id: 'pt-q-art-2',
            type: 'fill_blank',
            prompt: 'Eu tenho ___ irmã. (I have a sister.)',
            audio: '',
            correctAnswer: 'uma',
            grammarTopic: 'Articles o/a/um/uma',
            level: 'A1',
          },
          {
            id: 'pt-q-art-3',
            type: 'multiple_choice',
            prompt: 'Which of these nouns is masculine?',
            audio: '',
            options: ['a mão', 'a casa', 'o dia', 'a foto'],
            correctAnswer: 'o dia',
            grammarTopic: 'Noun gender',
            level: 'A1',
          },
          {
            id: 'pt-q-art-4',
            type: 'sentence_reorder',
            prompt: 'Arrange into a correct Portuguese sentence: novo / livro / é / o',
            audio: '',
            correctAnswer: 'o livro é novo',
            grammarTopic: 'Articles o/a/um/uma',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-02',
    language: 'pt',
    level: 'A1',
    order: 2,
    title: 'Plurals & Adjectives',
    subtitle: 'Add -s, and make the adjective match',
    explanation: `To make a noun plural, add -s after a vowel: casa → casas, livro → livros. The article changes too: o → os, a → as, um → uns, uma → umas.
After -r or -z add -es: flor → flores, mulher → mulheres.
Words ending in -l change -l to -is: animal → animais, jornal → jornais.
Words ending in -ão usually become -ões: avião → aviões, coração → corações. A few become -ães (pão → pães) or -ãos (mão → mãos).
Adjectives agree in gender AND number with the noun, and they normally come AFTER it: a casa bonita, os livros novos, as casas bonitas.
Adjectives ending in -e keep one form for both genders: um carro grande, uma casa grande (plural: grandes).`,
    examples: [
      { target: 'Os livros novos são caros.', english: 'The new books are expensive.' },
      { target: 'As casas bonitas ficam no centro.', english: 'The pretty houses are downtown.' },
      { target: 'Os aviões são rápidos.', english: 'The planes are fast.' },
      { target: 'Eu tenho uma casa grande e um carro pequeno.', english: 'I have a big house and a small car.' },
    ],
    lessons: [
      {
        id: 'pt-g-02-l-01',
        unitId: 'pt-g-02',
        order: 1,
        title: 'Plural endings and agreement',
        content: `1. Add -s to words ending in a vowel.
2. -r / -z → -es. -l → -is. -ão → -ões (usually).
3. Make the adjective match the noun: casa bonita → casas bonitas.`,
        quiz: [
          {
            id: 'pt-q-plu-1',
            type: 'multiple_choice',
            prompt: 'What is the plural of "animal"?',
            audio: '',
            options: ['animals', 'animales', 'animais', 'animaes'],
            correctAnswer: 'animais',
            grammarTopic: 'Plural nouns',
            level: 'A1',
          },
          {
            id: 'pt-q-plu-2',
            type: 'fill_blank',
            prompt: 'As casas ___ são bonitas. (The new houses are pretty.)',
            audio: '',
            correctAnswer: 'novas',
            grammarTopic: 'Adjective agreement',
            level: 'A1',
          },
          {
            id: 'pt-q-plu-3',
            type: 'multiple_choice',
            prompt: 'Choose the correct plural of "avião" (airplane):',
            audio: '',
            options: ['aviãos', 'aviões', 'aviães', 'avião'],
            correctAnswer: 'aviões',
            grammarTopic: 'Plural nouns',
            level: 'A1',
          },
          {
            id: 'pt-q-plu-4',
            type: 'sentence_reorder',
            prompt: 'Arrange into a correct Portuguese sentence: pequenas / são / as / casas',
            audio: '',
            correctAnswer: 'as casas são pequenas',
            grammarTopic: 'Adjective agreement',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-03',
    language: 'pt',
    level: 'A1',
    order: 3,
    title: 'Pronouns: eu, você, tu, a gente',
    subtitle: 'Who is "you" in Brazil?',
    explanation: `eu = I · ele / ela = he / she · nós = we · eles / elas = they (men or mixed / women only).
você = you. This is the everyday word for "you" in most of Brazil, and it takes the same verb form as ele / ela.
vocês = you (plural).
a gente = "we" in everyday speech. It looks plural but takes the ele / ela verb form: a gente fala.
tu also means "you" (informal). You will hear it in parts of the South and Northeast; as a learner you can use você everywhere.
o senhor / a senhora = respectful "you" for elders, customers and people you do not know: O senhor quer um café?
Subject pronouns are often dropped, because the verb ending already shows the person: Falo português = Eu falo português.`,
    examples: [
      { target: 'Você fala português?', english: 'Do you speak Portuguese?' },
      { target: 'A gente mora em São Paulo.', english: 'We live in São Paulo.' },
      { target: 'O senhor quer um café?', english: 'Would you like a coffee? (respectful, to a man)' },
      { target: 'Elas trabalham aqui.', english: 'They (women) work here.' },
    ],
    lessons: [
      {
        id: 'pt-g-03-l-01',
        unitId: 'pt-g-03',
        order: 1,
        title: 'Choosing the right "you" and "we"',
        content: `Friends and everyday situations: você (or tu in some regions).
Respect: o senhor / a senhora.
Several people: vocês.
"We": nós (a bit more formal or written) or a gente (very common when speaking).`,
        quiz: [
          {
            id: 'pt-q-pro-1',
            type: 'multiple_choice',
            prompt: 'Which pronoun is the most common everyday word for "you" in Brazil?',
            audio: '',
            options: ['você', 'vós', 'o senhor', 'elas'],
            correctAnswer: 'você',
            grammarTopic: 'Subject pronouns',
            level: 'A1',
          },
          {
            id: 'pt-q-pro-2',
            type: 'multiple_choice',
            prompt: 'Which pronoun means "we" but is used with the same verb form as ele / ela?',
            audio: '',
            options: ['nós', 'a gente', 'vocês', 'eles'],
            correctAnswer: 'a gente',
            grammarTopic: 'Subject pronouns',
            level: 'A1',
          },
          {
            id: 'pt-q-pro-3',
            type: 'fill_blank',
            prompt: '___ é muito simpático. (He is very nice.)',
            audio: '',
            correctAnswer: 'ele',
            grammarTopic: 'Subject pronouns',
            level: 'A1',
          },
          {
            id: 'pt-q-pro-4',
            type: 'multiple_choice',
            prompt: 'You are speaking to an older gentleman you have just met. Which question is the respectful way to ask "Would you like coffee?"',
            audio: '',
            options: ['Tu queres café?', 'O senhor quer café?', 'Ele quer café?', 'Eu quero café?'],
            correctAnswer: 'O senhor quer café?',
            grammarTopic: 'Formal address',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-04',
    language: 'pt',
    level: 'A1',
    order: 4,
    title: 'Ser vs. Estar',
    subtitle: 'Two verbs for "to be"',
    explanation: `Portuguese has two verbs for "to be".
SER = what something IS: identity, nationality, profession, origin, and lasting characteristics.
ESTAR = how or where something is RIGHT NOW: moods, health, temporary states, and the location of people and things.
SER (present): eu sou, você / ele / ela é, nós somos, vocês / eles / elas são.
ESTAR (present): eu estou, você / ele / ela está, nós estamos, vocês / eles / elas estão.
Eu sou brasileiro. (nationality) · Ela é professora. (profession) · Eu estou cansado. (tired today) · O café está quente. (hot right now) · Eu estou em casa. (location)`,
    examples: [
      { target: 'Eu sou estudante.', english: 'I am a student.' },
      { target: 'Ela é de Salvador.', english: 'She is from Salvador.' },
      { target: 'Nós estamos cansados.', english: 'We are tired.' },
      { target: 'O café está frio.', english: 'The coffee is cold (right now).' },
    ],
    lessons: [
      {
        id: 'pt-g-04-l-01',
        unitId: 'pt-g-04',
        order: 1,
        title: 'Is it permanent or a state?',
        content: `Ask yourself: is this WHO/WHAT it is (ser), or HOW/WHERE it is at this moment (estar)?
Origin, job, nationality, identity → ser. Feelings, health, location right now → estar.`,
        quiz: [
          {
            id: 'pt-q-ser-1',
            type: 'fill_blank',
            prompt: 'Eu ___ brasileiro. (I am Brazilian.)',
            audio: '',
            correctAnswer: 'sou',
            grammarTopic: 'Ser vs. estar',
            level: 'A1',
          },
          {
            id: 'pt-q-ser-2',
            type: 'fill_blank',
            prompt: 'Hoje eu ___ muito cansado. (Today I am very tired.)',
            audio: '',
            correctAnswer: 'estou',
            grammarTopic: 'Ser vs. estar',
            level: 'A1',
          },
          {
            id: 'pt-q-ser-3',
            type: 'multiple_choice',
            prompt: 'Which sentence correctly says "She is a doctor"?',
            audio: '',
            options: ['Ela está médica.', 'Ela é médica.', 'Ela estão médica.', 'Ela somos médica.'],
            correctAnswer: 'Ela é médica.',
            grammarTopic: 'Ser vs. estar',
            level: 'A1',
          },
          {
            id: 'pt-q-ser-4',
            type: 'multiple_choice',
            prompt: 'Choose the verb: A sopa ___ quente agora. (The soup is hot right now.)',
            audio: '',
            options: ['é', 'está', 'são', 'estão'],
            correctAnswer: 'está',
            grammarTopic: 'Ser vs. estar',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-05',
    language: 'pt',
    level: 'A1',
    order: 5,
    title: 'Present Tense: -ar, -er, -ir',
    subtitle: 'Regular verbs follow three patterns',
    explanation: `Drop the -ar / -er / -ir ending and add the endings below.
-AR (falar): eu falo, você / ele / ela fala, nós falamos, vocês / eles / elas falam.
-ER (comer): eu como, você / ele / ela come, nós comemos, vocês / eles / elas comem.
-IR (abrir): eu abro, você / ele / ela abre, nós abrimos, vocês / eles / elas abrem.
A gente uses the ele / ela form: a gente fala, a gente come.
To make a sentence negative, put não before the verb: Eu não falo alemão.
A question is the same sentence with a rising voice: Você fala inglês?`,
    examples: [
      { target: 'Eu falo português e inglês.', english: 'I speak Portuguese and English.' },
      { target: 'Nós comemos arroz e feijão.', english: 'We eat rice and beans.' },
      { target: 'Ela abre a janela.', english: 'She opens the window.' },
      { target: 'Eles não moram aqui.', english: "They don't live here." },
    ],
    lessons: [
      {
        id: 'pt-g-05-l-01',
        unitId: 'pt-g-05',
        order: 1,
        title: 'Conjugating regular verbs',
        content: `Step 1: find the stem (fal-, com-, abr-).
Step 2: add the ending for the person: -o, -a/-e, -amos/-emos/-imos, -am/-em.
Step 3: say it out loud; the verb carries the person, so eu can be dropped.`,
        quiz: [
          {
            id: 'pt-q-pre-1',
            type: 'fill_blank',
            prompt: 'Eu ___ português todos os dias. (falar: I speak Portuguese every day.)',
            audio: '',
            correctAnswer: 'falo',
            grammarTopic: 'Present tense: -ar verbs',
            level: 'A1',
          },
          {
            id: 'pt-q-pre-2',
            type: 'multiple_choice',
            prompt: 'Nós ___ pão no café da manhã. (comer: We eat bread for breakfast.)',
            audio: '',
            options: ['comemos', 'comem', 'comer', 'como'],
            correctAnswer: 'comemos',
            grammarTopic: 'Present tense: -er verbs',
            level: 'A1',
          },
          {
            id: 'pt-q-pre-3',
            type: 'multiple_choice',
            prompt: 'Which sentence means "They open the door"?',
            audio: '',
            options: ['Eles abre a porta.', 'Eles abrem a porta.', 'Eles abrimos a porta.', 'Eles abro a porta.'],
            correctAnswer: 'Eles abrem a porta.',
            grammarTopic: 'Present tense: -ir verbs',
            level: 'A1',
          },
          {
            id: 'pt-q-pre-4',
            type: 'sentence_reorder',
            prompt: 'Arrange into a correct Portuguese sentence: não / eu / alemão / falo',
            audio: '',
            correctAnswer: 'eu não falo alemão',
            grammarTopic: 'Negation',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-06',
    language: 'pt',
    level: 'A1',
    order: 6,
    title: 'ter, ir, fazer, querer + the Near Future',
    subtitle: 'Four irregular verbs you need on day one',
    explanation: `TER (to have): eu tenho, você / ele / ela tem, nós temos, vocês / eles / elas têm (accent in the plural!).
IR (to go): eu vou, você / ele / ela vai, nós vamos, vocês / eles / elas vão.
FAZER (to do, to make): eu faço, você / ele / ela faz, nós fazemos, vocês / eles / elas fazem.
QUERER (to want): eu quero, você / ele / ela quer, nós queremos, vocês / eles / elas querem.
THE NEAR FUTURE: ir + infinitive. Eu vou estudar = I am going to study. This is the normal everyday way to talk about the future.
Brazilians say "I have hunger" for "I am hungry": Eu tenho fome.`,
    examples: [
      { target: 'Eu tenho dois irmãos.', english: 'I have two brothers.' },
      { target: 'Nós vamos ao mercado.', english: 'We are going to the market.' },
      { target: 'Você quer um café?', english: 'Do you want a coffee?' },
      { target: 'Amanhã eu vou trabalhar em casa.', english: "Tomorrow I'm going to work at home." },
    ],
    lessons: [
      {
        id: 'pt-g-06-l-01',
        unitId: 'pt-g-06',
        order: 1,
        title: 'Four verbs and the going-to future',
        content: `Memorise the four "I" forms first: tenho, vou, faço, quero.
Then the plural "they" forms: têm, vão, fazem, querem.
For the future, use vou / vai / vamos / vão + a verb in the infinitive.`,
        quiz: [
          {
            id: 'pt-q-irr-1',
            type: 'fill_blank',
            prompt: 'Eu ___ fome. (I am hungry; literally "I have hunger".)',
            audio: '',
            correctAnswer: 'tenho',
            grammarTopic: 'Irregular verb: ter',
            level: 'A1',
          },
          {
            id: 'pt-q-irr-2',
            type: 'multiple_choice',
            prompt: 'Eles ___ dois filhos. (They have two children.)',
            audio: '',
            options: ['tem', 'têm', 'temos', 'tenho'],
            correctAnswer: 'têm',
            grammarTopic: 'Irregular verb: ter',
            level: 'A1',
          },
          {
            id: 'pt-q-irr-3',
            type: 'fill_blank',
            prompt: 'Nós ___ estudar amanhã. (We are going to study tomorrow.)',
            audio: '',
            correctAnswer: 'vamos',
            grammarTopic: 'Near future: ir + infinitive',
            level: 'A1',
          },
          {
            id: 'pt-q-irr-4',
            type: 'multiple_choice',
            prompt: 'Which sentence means "I want a coffee"?',
            audio: '',
            options: ['Eu quero um café.', 'Eu quer um café.', 'Eu queremos um café.', 'Eu querem um café.'],
            correctAnswer: 'Eu quero um café.',
            grammarTopic: 'Irregular verb: querer',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-07',
    language: 'pt',
    level: 'A1',
    order: 7,
    title: 'Contractions: no, na, do, da, ao, pelo',
    subtitle: 'Small words glue themselves together',
    explanation: `Prepositions merge with articles.
EM (in / on / at) + o, a, os, as → no, na, nos, nas: no Brasil, na casa.
DE (of / from) + o, a, os, as → do, da, dos, das: o livro do João, a casa da Ana.
A (to) + o, os → ao, aos; a + a → à; a + as → às: Vou ao mercado. Vou à praia.
POR (through / by) + o, a, os, as → pelo, pela, pelos, pelas: Passo pelo parque.
Most city names take no article (em Salvador, de Recife), though a few do (no Rio de Janeiro). Countries usually take one (no Brasil, na França).`,
    examples: [
      { target: 'Eu moro no Brasil.', english: 'I live in Brazil.' },
      { target: 'O livro é da professora.', english: "The book is the teacher's." },
      { target: 'Nós vamos à praia.', english: 'We are going to the beach.' },
      { target: 'Ele passa pelo parque.', english: 'He goes through the park.' },
    ],
    lessons: [
      {
        id: 'pt-g-07-l-01',
        unitId: 'pt-g-07',
        order: 1,
        title: 'Merging prepositions and articles',
        content: `Spot the preposition (em, de, a, por) and the article after it (o, a, os, as).
Merge them: em + a = na, de + o = do, a + a = à, por + o = pelo.`,
        quiz: [
          {
            id: 'pt-q-con-1',
            type: 'fill_blank',
            prompt: 'Eu moro ___ Brasil. (I live in Brazil.)',
            audio: '',
            correctAnswer: 'no',
            grammarTopic: 'Contractions: em + article',
            level: 'A1',
          },
          {
            id: 'pt-q-con-2',
            type: 'multiple_choice',
            prompt: 'Which sentence says "The book is the teacher\'s" (a professora)?',
            audio: '',
            options: ['O livro é de a professora.', 'O livro é da professora.', 'O livro é do professora.', 'O livro é em professora.'],
            correctAnswer: 'O livro é da professora.',
            grammarTopic: 'Contractions: de + article',
            level: 'A1',
          },
          {
            id: 'pt-q-con-3',
            type: 'multiple_choice',
            prompt: 'Complete: Nós vamos ___ praia. (We are going to the beach.)',
            audio: '',
            options: ['à', 'ao', 'pela', 'da'],
            correctAnswer: 'à',
            grammarTopic: 'Contractions: a + article',
            level: 'A1',
          },
          {
            id: 'pt-q-con-4',
            type: 'fill_blank',
            prompt: 'Os alunos estão ___ sala de aula. (The students are in the classroom.)',
            audio: '',
            correctAnswer: 'na',
            grammarTopic: 'Contractions: em + article',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-08',
    language: 'pt',
    level: 'A1',
    order: 8,
    title: 'Greetings, Politeness & Question Words',
    subtitle: 'Be polite from your first sentence',
    explanation: `Greetings: bom dia (morning), boa tarde (afternoon), boa noite (evening and "good night"). Casual: oi, e aí?
How are you? Tudo bem? or Como vai? Answer: Tudo bem, e você? / Tudo ótimo!
Politeness: por favor (please), obrigado (said by a man) / obrigada (said by a woman) = thank you, de nada (you're welcome), com licença (excuse me, to pass or to interrupt), desculpe (sorry), prazer (nice to meet you).
Question words: quem (who), o que (what), onde (where), quando (when), como (how), quanto (how much), qual (which), por que (why; the answer starts with porque, one word).`,
    examples: [
      { target: 'Bom dia! Tudo bem?', english: 'Good morning! How are you?' },
      { target: 'Obrigada!', english: 'Thank you! (said by a woman)' },
      { target: 'Onde você mora?', english: 'Where do you live?' },
      { target: 'Quanto custa o café?', english: 'How much does the coffee cost?' },
    ],
    lessons: [
      {
        id: 'pt-g-08-l-01',
        unitId: 'pt-g-08',
        order: 1,
        title: 'Polite phrases and question words',
        content: `The word for "thank you" depends on who is speaking: a man says obrigado, a woman says obrigada.
Start a question with the question word, then the verb: Onde você mora? Quando você chega?`,
        quiz: [
          {
            id: 'pt-q-gre-1',
            type: 'multiple_choice',
            prompt: 'A woman wants to say "thank you". What does she say?',
            audio: '',
            options: ['Obrigado', 'Obrigada', 'Obrigados', 'De nada'],
            correctAnswer: 'Obrigada',
            grammarTopic: 'Politeness',
            level: 'A1',
          },
          {
            id: 'pt-q-gre-2',
            type: 'multiple_choice',
            prompt: 'You accidentally bump into someone on the bus. What do you say?',
            audio: '',
            options: ['Desculpe', 'Prazer', 'De nada', 'Boa tarde'],
            correctAnswer: 'Desculpe',
            grammarTopic: 'Politeness',
            level: 'A1',
          },
          {
            id: 'pt-q-gre-3',
            type: 'fill_blank',
            prompt: '___ você mora? (Where do you live?)',
            audio: '',
            correctAnswer: 'onde',
            grammarTopic: 'Question words',
            level: 'A1',
          },
          {
            id: 'pt-q-gre-4',
            type: 'multiple_choice',
            prompt: 'Which question word means "how much"?',
            audio: '',
            options: ['quando', 'quanto', 'quem', 'qual'],
            correctAnswer: 'quanto',
            grammarTopic: 'Question words',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-09',
    language: 'pt',
    level: 'A1',
    order: 9,
    title: 'Possessives: meu, minha, nosso',
    subtitle: 'They match the thing owned, not the owner',
    explanation: `Possessives agree with the thing that is owned (not with the owner).
my: meu (masculine) / minha (feminine) / meus / minhas.
our: nosso / nossa / nossos / nossas.
your (você) and his / her: seu / sua / seus / suas. Because seu / sua can mean "your", "his" or "her", Brazilians often say dele (his) and dela (hers) to be clear: o carro dele, a casa dela.
In Brazil you may add the article or leave it out: meu carro / o meu carro.`,
    examples: [
      { target: 'Meu irmão mora no Rio.', english: 'My brother lives in Rio.' },
      { target: 'Minha mãe é professora.', english: 'My mother is a teacher.' },
      { target: 'Nossos amigos chegam hoje.', english: 'Our friends arrive today.' },
      { target: 'A casa dela é grande.', english: 'Her house is big.' },
    ],
    lessons: [
      {
        id: 'pt-g-09-l-01',
        unitId: 'pt-g-09',
        order: 1,
        title: 'Matching possessives',
        content: `Find the gender and number of the thing owned (irmã = feminine singular), then pick the form: minha.
For "his / her" use dele / dela after the noun when you need to be clear.`,
        quiz: [
          {
            id: 'pt-q-pos-1',
            type: 'multiple_choice',
            prompt: 'Choose the correct word: ___ irmã mora em Recife. (My sister lives in Recife.)',
            audio: '',
            options: ['Meu', 'Minha', 'Meus', 'Minhas'],
            correctAnswer: 'Minha',
            grammarTopic: 'Possessives',
            level: 'A1',
          },
          {
            id: 'pt-q-pos-2',
            type: 'fill_blank',
            prompt: '___ amigos são simpáticos. (Our friends are nice.)',
            audio: '',
            correctAnswer: 'nossos',
            grammarTopic: 'Possessives',
            level: 'A1',
          },
          {
            id: 'pt-q-pos-3',
            type: 'multiple_choice',
            prompt: 'How do you say "his car" so that it is clear it belongs to a man?',
            audio: '',
            options: ['o carro dele', 'o carro dela', 'o carro minha', 'o carro nosso'],
            correctAnswer: 'o carro dele',
            grammarTopic: 'Possessives',
            level: 'A1',
          },
          {
            id: 'pt-q-pos-4',
            type: 'sentence_reorder',
            prompt: 'Arrange into a correct Portuguese sentence: minha / casa / é / grande',
            audio: '',
            correctAnswer: 'minha casa é grande',
            grammarTopic: 'Possessives',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'pt-g-10',
    language: 'pt',
    level: 'A1',
    order: 10,
    title: 'Numbers, Days & Telling Time',
    subtitle: 'Count, plan your week, and ask the time',
    explanation: `0–10: zero, um / uma, dois / duas, três, quatro, cinco, seis, sete, oito, nove, dez.
11–20: onze, doze, treze, catorze, quinze, dezesseis, dezessete, dezoito, dezenove, vinte.
Um and dois change with gender: um livro, uma casa, dois livros, duas casas.
Days: segunda-feira, terça-feira, quarta-feira, quinta-feira, sexta-feira, sábado, domingo. They are not capitalised, and in speech -feira is often dropped: na segunda.
Time: Que horas são? (What time is it?) São duas horas. Use É, not São, for one o'clock, noon and midnight: É uma hora. É meio-dia. É meia-noite. Add e meia for half past: São três e meia.
"At" a time is às (or à for one o'clock): A aula é às dez horas.`,
    examples: [
      { target: 'Eu tenho duas irmãs.', english: 'I have two sisters.' },
      { target: 'Hoje é sexta-feira.', english: 'Today is Friday.' },
      { target: 'São três e meia.', english: "It's half past three." },
      { target: 'A reunião é às dez horas.', english: 'The meeting is at ten o\'clock.' },
    ],
    lessons: [
      {
        id: 'pt-g-10-l-01',
        unitId: 'pt-g-10',
        order: 1,
        title: 'Numbers, days and the clock',
        content: `Count to ten out loud, then to twenty.
Remember the feminine duas / uma before feminine nouns.
For the time, use É for one o'clock, noon and midnight, and SÃO for every other hour.`,
        quiz: [
          {
            id: 'pt-q-num-1',
            type: 'multiple_choice',
            prompt: 'Choose the correct form: Eu tenho ___ casas. (two houses)',
            audio: '',
            options: ['dois', 'duas', 'dos', 'duos'],
            correctAnswer: 'duas',
            grammarTopic: 'Numbers',
            level: 'A1',
          },
          {
            id: 'pt-q-num-2',
            type: 'multiple_choice',
            prompt: 'What time does "É uma hora." say?',
            audio: '',
            options: ['1:00', '2:00', '1:30', '12:00'],
            correctAnswer: '1:00',
            grammarTopic: 'Telling time',
            level: 'A1',
          },
          {
            id: 'pt-q-num-3',
            type: 'fill_blank',
            prompt: 'Hoje ___ sexta-feira. (Today is Friday.)',
            audio: '',
            correctAnswer: 'é',
            grammarTopic: 'Days of the week',
            level: 'A1',
          },
          {
            id: 'pt-q-num-4',
            type: 'multiple_choice',
            prompt: 'How do you say "It is half past three"?',
            audio: '',
            options: ['São três e meia.', 'É três e meia.', 'São três meia.', 'Está três e meia.'],
            correctAnswer: 'São três e meia.',
            grammarTopic: 'Telling time',
            level: 'A1',
          },
        ],
      },
    ],
  },
]
