import type { GrammarUnit } from '@/types'

export const koreanGrammarUnits: GrammarUnit[] = [
  {
    id: 'ko-g-01',
    language: 'ko',
    level: 'A1',
    order: 1,
    title: 'SOV Word Order',
    subtitle: 'Subject → Object → Verb',
    explanation: `Korean sentences follow Subject-Object-Verb (SOV) order — the opposite of English.
In English: "I eat rice." In Korean: "I rice eat." (저는 밥을 먹어요.)
The verb always comes last. This is the single most important structural rule in Korean.
Adjectives also come before nouns, but predicates (descriptive verbs) come at the end.`,
    examples: [
      { target: '저는 밥을 먹어요.', english: 'I eat rice. (lit: I rice eat)' },
      { target: '그는 한국어를 공부해요.', english: 'He studies Korean. (lit: He Korean studies)' },
      { target: '저는 물을 마셔요.', english: 'I drink water. (lit: I water drink)' },
    ],
    lessons: [
      {
        id: 'ko-g-01-l-01',
        unitId: 'ko-g-01',
        order: 1,
        title: 'Understanding SOV',
        content: `Korean puts the verb at the END of every sentence. Think of it as "I [subject] rice [object] eat [verb]."
This applies no matter how long or complex the sentence gets. The verb is always the final piece.`,
        quiz: [
          {
            id: 'ko-q-sov-1',
            type: 'sentence_reorder',
            prompt: 'Arrange into correct Korean order: 먹어요 / 저는 / 밥을',
            correctAnswer: '저는 밥을 먹어요',
            grammarTopic: 'SOV word order',
            level: 'A1',
          },
          {
            id: 'ko-q-sov-2',
            type: 'multiple_choice',
            prompt: 'Which sentence has correct Korean word order?',
            options: [
              '먹어요 저는 밥을',
              '저는 먹어요 밥을',
              '저는 밥을 먹어요',
              '밥을 먹어요 저는',
            ],
            correctAnswer: '저는 밥을 먹어요',
            grammarTopic: 'SOV word order',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-02',
    language: 'ko',
    level: 'A1',
    order: 2,
    title: 'Topic Particles — 은/는',
    subtitle: 'Marking what the sentence is about',
    explanation: `Korean uses particles (조사) attached to nouns to show their role in a sentence.
은/는 marks the TOPIC — what the sentence is about. Think of it as "As for ___..."
Use 은 after a consonant-ending noun: 학생은 (student-topic).
Use 는 after a vowel-ending noun: 저는 (I-topic).
Topic ≠ Subject. 은/는 marks what you're commenting on, not necessarily who's doing the action.`,
    examples: [
      { target: '저는 학생이에요.', english: 'As for me, I am a student.' },
      { target: '한국은 아름다워요.', english: 'As for Korea, it is beautiful.' },
      { target: '이것은 책이에요.', english: 'As for this, it is a book.' },
    ],
    lessons: [
      {
        id: 'ko-g-02-l-01',
        unitId: 'ko-g-02',
        order: 1,
        title: '은 vs 는 — Which to use?',
        content: `Rule: look at the last sound of the noun.
- Ends in a CONSONANT → add 은 (e.g., 학생 → 학생은)
- Ends in a VOWEL → add 는 (e.g., 저 → 저는, 나 → 나는)`,
        quiz: [
          {
            id: 'ko-q-topic-1',
            type: 'fill_blank',
            prompt: '저___ 학생이에요. (I am a student.)',
            correctAnswer: '는',
            grammarTopic: 'Topic particle 은/는',
            level: 'A1',
          },
          {
            id: 'ko-q-topic-2',
            type: 'fill_blank',
            prompt: '학생___ 공부해요. (The student studies.)',
            correctAnswer: '은',
            grammarTopic: 'Topic particle 은/는',
            level: 'A1',
          },
          {
            id: 'ko-q-topic-3',
            type: 'multiple_choice',
            prompt: 'Fill in: "저___ 학생이에요" — I am a student.',
            options: ['이/가', '은/는', '을/를', '에서'],
            correctAnswer: '은/는',
            promptTranslation: 'I ___ student am.',
            grammarTopic: 'Topic particle 은/는',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-03',
    language: 'ko',
    level: 'A1',
    order: 3,
    title: 'Subject Particles — 이/가',
    subtitle: 'Marking who performs the action',
    explanation: `이/가 marks the SUBJECT — the one performing the action or being described.
Use 이 after consonant-ending nouns: 학생이 (the student [subject]).
Use 가 after vowel-ending nouns: 저가 → 제가 (I [subject]).
Key difference from 은/는: 이/가 highlights NEW information or a specific identity.
"저는 학생이에요" = "As for me, I'm a student" (general statement)
"제가 학생이에요" = "It is I who am the student" (emphasizing which person)`,
    examples: [
      { target: '누가 왔어요?', english: 'Who came? (asking about the subject)' },
      { target: '제가 왔어요.', english: 'I came. (It is I who came — answering the question)' },
      { target: '고양이가 자요.', english: 'The cat sleeps. (cat is doing the action)' },
    ],
    lessons: [
      {
        id: 'ko-g-03-l-01',
        unitId: 'ko-g-03',
        order: 1,
        title: '이/가 vs 은/는 — the key distinction',
        content: `은/는 = topic marker ("as for X...")
이/가 = subject marker ("it is X who...")
When in doubt in everyday speech, 은/는 is more common for general statements about yourself.
이/가 appears when answering "who?" questions or emphasizing identity.`,
        quiz: [
          {
            id: 'ko-q-subj-1',
            type: 'multiple_choice',
            prompt: 'Someone asks "누가 선생님이에요?" (Who is the teacher?). The best answer is:',
            options: ['저는 선생님이에요.', '제가 선생님이에요.', '저를 선생님이에요.', '저에 선생님이에요.'],
            correctAnswer: '제가 선생님이에요.',
            grammarTopic: 'Subject particle 이/가',
            level: 'A1',
          },
          {
            id: 'ko-q-subj-2',
            type: 'fill_blank',
            prompt: '고양___  자요. (The cat sleeps.) — cat = 고양이',
            correctAnswer: '이가',
            grammarTopic: 'Subject particle 이/가',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-04',
    language: 'ko',
    level: 'A1',
    order: 4,
    title: 'Object Particles — 을/를',
    subtitle: 'Marking the direct object',
    explanation: `을/를 marks the direct object — what the action is done TO.
Use 을 after consonant-ending nouns: 밥을 (rice-object).
Use 를 after vowel-ending nouns: 물을 → 물을 still uses 을; 커피를 (coffee-object).
Rule: ends in consonant → 을 | ends in vowel → 를
Example: 저는 한국어를 공부해요. (I study Korean. — Korean is the object being studied.)`,
    examples: [
      { target: '저는 밥을 먹어요.', english: 'I eat rice. (rice = object)' },
      { target: '저는 커피를 마셔요.', english: 'I drink coffee. (coffee = object)' },
      { target: '저는 한국어를 공부해요.', english: 'I study Korean. (Korean = object)' },
    ],
    lessons: [
      {
        id: 'ko-g-04-l-01',
        unitId: 'ko-g-04',
        order: 1,
        title: '을 vs 를',
        content: `The object particle tells you WHAT receives the action.
을 after consonant endings (밥 → 밥을, 책 → 책을)
를 after vowel endings (커피 → 커피를, 나라 → 나라를)`,
        quiz: [
          {
            id: 'ko-q-obj-1',
            type: 'fill_blank',
            prompt: '저는 책___ 읽어요. (I read a book.)',
            correctAnswer: '을',
            grammarTopic: 'Object particle 을/를',
            level: 'A1',
          },
          {
            id: 'ko-q-obj-2',
            type: 'fill_blank',
            prompt: '저는 커피___ 마셔요. (I drink coffee.)',
            correctAnswer: '를',
            grammarTopic: 'Object particle 을/를',
            level: 'A1',
          },
          {
            id: 'ko-q-obj-3',
            type: 'multiple_choice',
            prompt: 'Which particle marks the direct object in 저는 밥을 먹어요?',
            audio: '',
            options: ['을/를', '은/는', '이/가', '에서'],
            correctAnswer: '을/를',
            grammarTopic: 'Object particle 을/를',
            level: 'A1',
          },
          {
            id: 'ko-q-obj-4',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 마셔요 / 커피를 / 저는',
            audio: '',
            correctAnswer: '저는 커피를 마셔요',
            grammarTopic: 'Object particle 을/를',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-05',
    language: 'ko',
    level: 'A1',
    order: 5,
    title: 'Speech Levels — 존댓말 vs 반말',
    subtitle: 'Formality is not optional in Korean',
    explanation: `Korean has distinct speech levels that change how EVERY verb is conjugated.
This is one of the most socially critical features of Korean — using the wrong level is a real faux pas.

존댓말 (jondaemal) = polite/formal speech. Used with strangers, elders, and in professional settings.
  - 요체 (polite): 먹어요, 가요, 해요 — the most common everyday polite form
  - 합쇼체 (formal): 먹습니다, 갑니다, 합니다 — used in news, speeches, official contexts

반말 (banmal) = informal speech. Used with close friends, younger people, children.
  - Remove 요 from 요체: 먹어요 → 먹어, 가요 → 가, 해요 → 해

As a learner, always default to 요체 (polite -요 form) until you know someone well.`,
    examples: [
      { target: '먹어요 / 먹어 / 먹습니다', english: 'eat (polite / casual / formal)' },
      { target: '안녕하세요 / 안녕 / 안녕하십니까', english: 'hello (polite / casual / formal)' },
      { target: '고마워요 / 고마워 / 감사합니다', english: 'thank you (polite / casual / formal)' },
    ],
    lessons: [
      {
        id: 'ko-g-05-l-01',
        unitId: 'ko-g-05',
        order: 1,
        title: 'The -요 polite ending',
        content: `The -요 ending is the most important thing to learn first. It makes any verb polite.
가다 (to go) → 가요 (polite) → 가 (casual)
먹다 (to eat) → 먹어요 (polite) → 먹어 (casual)
하다 (to do) → 해요 (polite) → 해 (casual)`,
        quiz: [
          {
            id: 'ko-q-speech-1',
            type: 'multiple_choice',
            prompt: 'You meet someone for the first time. Which form do you use?',
            options: ['반말 (casual)', '요체 (polite -요)', '합쇼체 (formal)', 'Either casual or formal'],
            correctAnswer: '요체 (polite -요)',
            grammarTopic: 'Speech levels',
            level: 'A1',
          },
          {
            id: 'ko-q-speech-2',
            type: 'multiple_choice',
            prompt: 'What is the polite (요체) form of 먹다 (to eat)?',
            options: ['먹다요', '먹습니다', '먹어요', '먹어'],
            correctAnswer: '먹어요',
            grammarTopic: 'Speech levels',
            level: 'A1',
          },
          {
            id: 'ko-q-speech-3',
            type: 'multiple_choice',
            prompt: 'What is the casual (반말) form of 가요 (to go, polite)?',
            options: ['가요', '갑니다', '가', '가서'],
            correctAnswer: '가',
            grammarTopic: 'Speech levels',
            level: 'A1',
          },
          {
            id: 'ko-q-speech-4',
            type: 'fill_blank',
            prompt: '먹어요 → casual form: 먹___ (drop the 요)',
            audio: '',
            correctAnswer: '어',
            grammarTopic: 'Speech levels',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-06',
    language: 'ko',
    level: 'A1',
    order: 6,
    title: 'To Be — 이에요/예요 and 아니에요',
    subtitle: 'Saying "A is B" and "A is not B"',
    explanation: `To say "A is B", attach 이에요 or 예요 to the noun B. There is no separate word for am / is / are that changes with the subject.
- Noun ends in a CONSONANT → 이에요: 학생이에요 (I am a student).
- Noun ends in a VOWEL → 예요: 의사예요 (I am a doctor), 커피예요 (it is coffee).
To say "A is not B", add 이 (after a consonant) or 가 (after a vowel) to the noun, then 아니에요: 학생이 아니에요 (not a student), 의사가 아니에요 (not a doctor).
These are polite (요체) endings. Casual: 학생이야 / 의사야. Formal: 학생입니다 / 의사입니다.`,
    examples: [
      { target: '저는 학생이에요.', english: 'I am a student.' },
      { target: '저는 의사예요.', english: 'I am a doctor.' },
      { target: '이것은 커피예요.', english: 'This is coffee.' },
      { target: '저는 선생님이 아니에요.', english: 'I am not a teacher.' },
    ],
    lessons: [
      {
        id: 'ko-g-06-l-01',
        unitId: 'ko-g-06',
        order: 1,
        title: '이에요 or 예요? And how to say "is not"',
        content: `Look at the last sound of the noun, just like with 은/는 and 을/를.
Consonant ending: 학생 → 학생이에요, 책 → 책이에요.
Vowel ending: 의사 → 의사예요, 커피 → 커피예요.
Negative: the noun gets 이/가, then 아니에요. 책이 아니에요 = it is not a book. The word order stays Subject – Complement – Verb.`,
        quiz: [
          {
            id: 'ko-q-cop-1',
            type: 'fill_blank',
            prompt: '저는 의사___. (I am a doctor.)',
            audio: '',
            correctAnswer: '예요',
            grammarTopic: 'Copula 이에요/예요',
            level: 'A1',
          },
          {
            id: 'ko-q-cop-2',
            type: 'fill_blank',
            prompt: '이것은 책___. (This is a book.)',
            audio: '',
            correctAnswer: '이에요',
            grammarTopic: 'Copula 이에요/예요',
            level: 'A1',
          },
          {
            id: 'ko-q-cop-3',
            type: 'multiple_choice',
            prompt: 'How do you say "I am not a teacher"?',
            audio: '',
            options: ['저는 선생님이 아니에요.', '저는 선생님이에요.', '저는 선생님을 아니에요.', '저는 선생님이 안이에요.'],
            correctAnswer: '저는 선생님이 아니에요.',
            grammarTopic: 'Negative copula 아니에요',
            level: 'A1',
          },
          {
            id: 'ko-q-cop-4',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 아니에요 / 이것은 / 책이',
            audio: '',
            correctAnswer: '이것은 책이 아니에요',
            grammarTopic: 'Negative copula 아니에요',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-07',
    language: 'ko',
    level: 'A1',
    order: 7,
    title: 'Present Tense — 아요/어요',
    subtitle: 'Turning any verb into polite speech',
    explanation: `Korean verbs are listed in the dictionary with 다 at the end (가다 = to go). Remove 다 to get the STEM, then add the polite ending:
- Last vowel of the stem is ㅏ or ㅗ → add 아요: 좋다 → 좋아요, 앉다 → 앉아요.
- Any other vowel → add 어요: 먹다 → 먹어요, 읽다 → 읽어요.
- 하다 verbs → 해요: 공부하다 → 공부해요.
When the stem ends in a vowel, the sounds merge: 가다 → 가요, 만나다 → 만나요, 마시다 → 마셔요, 오다 → 와요, 보다 → 봐요.
The same form means "I go", "I am going" and "I do go": Korean present tense covers all of them.`,
    examples: [
      { target: '저는 매일 커피를 마셔요.', english: 'I drink coffee every day.' },
      { target: '친구를 만나요.', english: 'I meet a friend.' },
      { target: '날씨가 좋아요.', english: 'The weather is good.' },
      { target: '저는 책을 읽어요.', english: 'I read a book.' },
    ],
    lessons: [
      {
        id: 'ko-g-07-l-01',
        unitId: 'ko-g-07',
        order: 1,
        title: '아요 or 어요? Vowel harmony',
        content: `Look at the LAST vowel in the stem:
ㅏ or ㅗ (bright vowels) → 아요: 좋다 → 좋아요, 앉다 → 앉아요, 많다 → 많아요.
everything else → 어요: 먹다 → 먹어요, 읽다 → 읽어요, 있다 → 있어요.
하다 is special: 하 + 여요 becomes 해요, so 공부하다 → 공부해요, 운동하다 → 운동해요.`,
        quiz: [
          {
            id: 'ko-q-pres-1',
            type: 'multiple_choice',
            prompt: 'What is the polite present form of 좋다 (to be good)?',
            audio: '',
            options: ['좋아요', '좋어요', '좋해요', '좋요'],
            correctAnswer: '좋아요',
            grammarTopic: 'Present tense 아요/어요',
            level: 'A1',
          },
          {
            id: 'ko-q-pres-2',
            type: 'multiple_choice',
            prompt: 'What is the polite present form of 읽다 (to read)?',
            audio: '',
            options: ['읽아요', '읽어요', '읽해요', '읽여요'],
            correctAnswer: '읽어요',
            grammarTopic: 'Present tense 아요/어요',
            level: 'A1',
          },
          {
            id: 'ko-q-pres-3',
            type: 'fill_blank',
            prompt: '저는 한국어를 공부___. (I study Korean.)',
            audio: '',
            correctAnswer: '해요',
            grammarTopic: 'Present tense 하다 → 해요',
            level: 'A1',
          },
        ],
      },
      {
        id: 'ko-g-07-l-02',
        unitId: 'ko-g-07',
        order: 2,
        title: 'When the sounds merge',
        content: `If the stem ends in a vowel, the vowel of the ending merges with it instead of being added next to it:
가다 → 가요 (not 가아요)  ·  만나다 → 만나요  ·  서다 → 서요
마시다 → 마셔요 (시 + 어 → 셔)  ·  오다 → 와요 (오 + 아 → 와)  ·  보다 → 봐요 (보 + 아 → 봐)
The merged forms are the ones you will hear and the ones to learn first.`,
        quiz: [
          {
            id: 'ko-q-pres-4',
            type: 'multiple_choice',
            prompt: 'What is the polite present form of 만나다 (to meet)?',
            audio: '',
            options: ['만나요', '만나아요', '만나어요', '만나해요'],
            correctAnswer: '만나요',
            grammarTopic: 'Present tense contractions',
            level: 'A1',
          },
          {
            id: 'ko-q-pres-5',
            type: 'fill_blank',
            prompt: '저는 물을 마___. (I drink water. 마시다)',
            audio: '',
            correctAnswer: '셔요',
            grammarTopic: 'Present tense contractions',
            level: 'A1',
          },
          {
            id: 'ko-q-pres-6',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 읽어요 / 저는 / 책을',
            audio: '',
            correctAnswer: '저는 책을 읽어요',
            grammarTopic: 'Present tense 아요/어요',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-08',
    language: 'ko',
    level: 'A1',
    order: 8,
    title: 'Where Things Are — 있어요/없어요, 에 and 에서',
    subtitle: 'Existing, having, and the two "at" particles',
    explanation: `있어요 means "there is / I have / I am (at a place)". 없어요 means "there is not / I do not have". The thing that exists takes 이/가: 돈이 없어요 (I have no money).
에 marks WHERE something is, or WHERE you are going or WHEN: 집에 있어요 (I am at home), 학교에 가요 (I go to school), 세 시에 만나요 (we meet at three).
에서 marks WHERE an action takes place: 도서관에서 공부해요 (I study at the library). It can also mean "from": 서울에서 왔어요 (I came from Seoul).
Quick test: if the verb is 있다/없다 or a verb of going or coming (가다, 오다), use 에. For any other action verb, use 에서 for the place.`,
    examples: [
      { target: '집에 있어요.', english: 'I am at home.' },
      { target: '방에 고양이가 있어요.', english: 'There is a cat in the room.' },
      { target: '저는 돈이 없어요.', english: 'I do not have any money.' },
      { target: '도서관에서 공부해요.', english: 'I study at the library.' },
      { target: '학교에 가요.', english: 'I go to school.' },
    ],
    lessons: [
      {
        id: 'ko-g-08-l-01',
        unitId: 'ko-g-08',
        order: 1,
        title: '있어요 and 없어요',
        content: `있어요 = there is / have / be (somewhere). 없어요 = there is not / do not have.
The thing that exists or is owned is the subject, so it takes 이/가: 책이 있어요 (there is a book), 커피가 없어요 (there is no coffee).
Add a place with 에: 방에 고양이가 있어요 (in the room there is a cat).`,
        quiz: [
          {
            id: 'ko-q-loc-1',
            type: 'multiple_choice',
            prompt: 'How do you say "There is no coffee"?',
            audio: '',
            options: ['커피가 없어요.', '커피가 있어요.', '커피를 없어요.', '커피는 아니에요.'],
            correctAnswer: '커피가 없어요.',
            grammarTopic: 'Existence 있다/없다',
            level: 'A1',
          },
          {
            id: 'ko-q-loc-2',
            type: 'fill_blank',
            prompt: '고양이가 방___ 있어요. (The cat is in the room.)',
            audio: '',
            correctAnswer: '에',
            grammarTopic: 'Location particle 에',
            level: 'A1',
          },
          {
            id: 'ko-q-loc-3',
            type: 'fill_blank',
            prompt: '저는 돈___ 없어요. (I have no money. Use the subject particle.)',
            audio: '',
            correctAnswer: '이',
            grammarTopic: 'Existence 있다/없다',
            level: 'A1',
          },
        ],
      },
      {
        id: 'ko-g-08-l-02',
        unitId: 'ko-g-08',
        order: 2,
        title: '에 vs 에서',
        content: `에 = a place where something IS, a destination, or a time: 집에 있어요 · 학교에 가요 · 두 시에 만나요.
에서 = a place where an ACTION happens: 식당에서 먹어요 (I eat at the restaurant), 도서관에서 공부해요 (I study at the library).
에서 can also mean "from": 서울에서 왔어요 (I came from Seoul; 왔어요 is the past of 오다, coming in Unit 11).`,
        quiz: [
          {
            id: 'ko-q-loc-4',
            type: 'multiple_choice',
            prompt: 'Which particle fits? 도서관___ 공부해요. (I study at the library.)',
            audio: '',
            options: ['에', '에서', '을', '가'],
            correctAnswer: '에서',
            grammarTopic: 'Place particles 에 vs 에서',
            level: 'A1',
          },
          {
            id: 'ko-q-loc-5',
            type: 'fill_blank',
            prompt: '저는 학교___ 가요. (I go to school.)',
            audio: '',
            correctAnswer: '에',
            grammarTopic: 'Place particles 에 vs 에서',
            level: 'A1',
          },
          {
            id: 'ko-q-loc-6',
            type: 'fill_blank',
            prompt: '식당___ 밥을 먹어요. (I eat at the restaurant.)',
            audio: '',
            correctAnswer: '에서',
            grammarTopic: 'Place particles 에 vs 에서',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-09',
    language: 'ko',
    level: 'A1',
    order: 9,
    title: 'Saying No — 안, 못 and -지 않아요',
    subtitle: 'Not doing something vs not being able to',
    explanation: `Korean has two everyday ways to negate a verb, and they mean different things.
안 + verb = "do not / will not" (a plain negative): 안 가요 (I'm not going), 안 먹어요 (I don't eat).
못 + verb = "cannot" (unable to, for any reason): 못 가요 (I can't go), 못 먹어요 (I can't eat it).
With 하다 verbs the word goes BEFORE 하다: 공부 안 해요 (I don't study), 운동 못 해요 (I can't exercise).
A third form, stem + 지 않아요, means the same as 안: 가지 않아요, 먹지 않아요. It sounds a bit more careful or written.`,
    examples: [
      { target: '저는 커피를 안 마셔요.', english: 'I do not drink coffee.' },
      { target: '오늘은 학교에 안 가요.', english: 'I am not going to school today.' },
      { target: '저는 한국어를 못 해요.', english: 'I cannot speak Korean.' },
      { target: '공부 안 해요.', english: 'I do not study.' },
      { target: '저는 가지 않아요.', english: 'I do not go.' },
    ],
    lessons: [
      {
        id: 'ko-g-09-l-01',
        unitId: 'ko-g-09',
        order: 1,
        title: '안 — "do not"',
        content: `Put 안 right before the verb: 안 가요, 안 먹어요, 안 마셔요.
For 하다 verbs, put 안 between the noun and 하다: 공부 안 해요 (not 안 공부해요).
안 is about choice or fact: "I don't drink coffee."`,
        quiz: [
          {
            id: 'ko-q-neg-1',
            type: 'fill_blank',
            prompt: '저는 학교에 ___ 가요. (I am not going to school.)',
            audio: '',
            correctAnswer: '안',
            grammarTopic: 'Negation 안',
            level: 'A1',
          },
          {
            id: 'ko-q-neg-2',
            type: 'fill_blank',
            prompt: '공부 ___ 해요. (I do not study.)',
            audio: '',
            correctAnswer: '안',
            grammarTopic: 'Negation 안',
            level: 'A1',
          },
          {
            id: 'ko-q-neg-3',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 가요 / 안 / 저는 / 학교에',
            audio: '',
            correctAnswer: '저는 학교에 안 가요',
            grammarTopic: 'Negation 안',
            level: 'A1',
          },
        ],
      },
      {
        id: 'ko-g-09-l-02',
        unitId: 'ko-g-09',
        order: 2,
        title: '못 — "cannot" — and -지 않아요',
        content: `못 + verb = you are unable to: 못 가요 (I can't go), 한국어를 못 해요 (I can't speak Korean).
안 = "I don't (want to / as a rule)"; 못 = "I can't (for some reason)".
Stem + 지 않아요 is another way to say "do not": 가지 않아요 = 안 가요.`,
        quiz: [
          {
            id: 'ko-q-neg-4',
            type: 'multiple_choice',
            prompt: 'Which one means "I CAN\'T go" (unable to)?',
            audio: '',
            options: ['못 가요', '안 가요', '가요', '가지요'],
            correctAnswer: '못 가요',
            grammarTopic: 'Negation 못',
            level: 'A1',
          },
          {
            id: 'ko-q-neg-5',
            type: 'multiple_choice',
            prompt: 'Which one means "I don\'t drink coffee" (a plain negative)?',
            audio: '',
            options: ['커피를 안 마셔요', '커피를 못 마셔요', '커피를 마셔요', '커피를 마시요'],
            correctAnswer: '커피를 안 마셔요',
            grammarTopic: 'Negation 안 vs 못',
            level: 'A1',
          },
          {
            id: 'ko-q-neg-6',
            type: 'multiple_choice',
            prompt: 'Which is another way to say 안 먹어요 (I do not eat)?',
            audio: '',
            options: ['먹지 않아요', '먹지 못해요', '먹고 싶어요', '먹었어요'],
            correctAnswer: '먹지 않아요',
            grammarTopic: 'Negation -지 않아요',
            level: 'A1',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-10',
    language: 'ko',
    level: 'A2',
    order: 10,
    title: 'Numbers & Counters',
    subtitle: 'Two number systems and when to use each',
    explanation: `Korean has TWO sets of numbers.
Native Korean: 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열 (10). Used for counting things and people, for age (살) and for the HOUR.
Sino-Korean: 일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십 (10). Used for money (원), minutes (분), dates, phone numbers and floors.
Before a counter, native numbers shorten: 한, 두, 세, 네 (and 스무 for 20): 한 개, 두 명, 세 잔, 네 시.
Telling time mixes both: 세 시 삼십 분 = 3:30 (native hour, Sino-Korean minutes).
Age: 스물다섯 살이에요 = I am 25 (스물 = 20, 다섯 = 5).`,
    examples: [
      { target: '저는 스물다섯 살이에요.', english: 'I am 25 years old.' },
      { target: '지금 세 시 삼십 분이에요.', english: 'It is 3:30 now.' },
      { target: '이거 오천 원이에요.', english: 'This is 5,000 won.' },
      { target: '학생이 세 명 있어요.', english: 'There are three students.' },
    ],
    lessons: [
      {
        id: 'ko-g-10-l-01',
        unitId: 'ko-g-10',
        order: 1,
        title: 'Native vs Sino-Korean',
        content: `Native numbers (하나, 둘, 셋...) count things, people and hours: 한 개, 두 명, 세 시.
Sino-Korean numbers (일, 이, 삼...) are for money, minutes, dates and phone numbers: 오천 원, 삼십 분.
The counter decides: 명 (people), 개 (things), 잔 (cups), 살 (years of age) all use native numbers; 원 (won) and 분 (minutes) use Sino-Korean.`,
        quiz: [
          {
            id: 'ko-q-num-1',
            type: 'multiple_choice',
            prompt: 'Which number system is used for money (원)?',
            audio: '',
            options: ['Sino-Korean (일, 이, 삼)', 'Native Korean (하나, 둘, 셋)', 'Either one', 'Neither'],
            correctAnswer: 'Sino-Korean (일, 이, 삼)',
            grammarTopic: 'Numbers: two systems',
            level: 'A2',
          },
          {
            id: 'ko-q-num-2',
            type: 'multiple_choice',
            prompt: 'Which form of "three" is used before a counter, as in "three people"?',
            audio: '',
            options: ['세', '삼', '셋', '네'],
            correctAnswer: '세',
            grammarTopic: 'Counters',
            level: 'A2',
          },
          {
            id: 'ko-q-num-3',
            type: 'multiple_choice',
            prompt: '저는 스물다섯 살이에요. How old is this person?',
            audio: '스물다섯',
            options: ['25', '20', '52', '35'],
            correctAnswer: '25',
            grammarTopic: 'Native numbers: age',
            level: 'A2',
          },
        ],
      },
      {
        id: 'ko-g-10-l-02',
        unitId: 'ko-g-10',
        order: 2,
        title: 'Telling time, paying, counting people',
        content: `Time: native number + 시 for the hour, Sino-Korean + 분 for the minutes. 세 시 = 3 o'clock, 세 시 삼십 분 = 3:30.
Price: Sino-Korean + 원: 오천 원 = 5,000 won, 만 원 = 10,000 won.
People: native number + 명: 한 명, 두 명, 세 명 (one, two, three people).
Counted things sit between the noun and the verb: 학생이 세 명 있어요.`,
        quiz: [
          {
            id: 'ko-q-num-4',
            type: 'fill_blank',
            prompt: '지금 ___ 시예요. (It is three o\'clock now.)',
            audio: '',
            correctAnswer: '세',
            grammarTopic: 'Telling time',
            level: 'A2',
          },
          {
            id: 'ko-q-num-5',
            type: 'fill_blank',
            prompt: '이 커피는 오천 ___이에요. (This coffee is 5,000 won.)',
            audio: '',
            correctAnswer: '원',
            grammarTopic: 'Prices',
            level: 'A2',
          },
          {
            id: 'ko-q-num-6',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 세 / 있어요 / 학생이 / 명',
            audio: '',
            correctAnswer: '학생이 세 명 있어요',
            grammarTopic: 'Counters',
            level: 'A2',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-11',
    language: 'ko',
    level: 'A2',
    order: 11,
    title: 'Past Tense — 았/었어요',
    subtitle: 'Talking about yesterday',
    explanation: `Add 았어요 or 었어요 to the verb stem, using the same vowel rule as the present tense:
- Last vowel ㅏ or ㅗ → 았어요: 좋다 → 좋았어요, 앉다 → 앉았어요.
- Any other vowel → 었어요: 먹다 → 먹었어요, 읽다 → 읽었어요.
- 하다 → 했어요: 공부하다 → 공부했어요.
Vowel-ending stems merge, as in the present: 가다 → 갔어요, 오다 → 왔어요, 보다 → 봤어요, 마시다 → 마셨어요, 만나다 → 만났어요.
The past of 이에요/예요 is 이었어요/였어요: 학생이었어요 (I was a student).
Time words that go with it: 어제 (yesterday), 아까 (a little while ago), 지난주 (last week).`,
    examples: [
      { target: '어제 친구를 만났어요.', english: 'I met a friend yesterday.' },
      { target: '어제 영화를 봤어요.', english: 'I watched a movie yesterday.' },
      { target: '저는 아침에 커피를 마셨어요.', english: 'I drank coffee in the morning.' },
      { target: '어제 공부했어요.', english: 'I studied yesterday.' },
    ],
    lessons: [
      {
        id: 'ko-g-11-l-01',
        unitId: 'ko-g-11',
        order: 1,
        title: 'Forming 았어요 / 었어요',
        content: `Start from the stem, pick 았 (after ㅏ, ㅗ) or 었 (everything else), and add 어요.
먹다 → 먹 + 었어요 = 먹었어요.  좋다 → 좋 + 았어요 = 좋았어요.
하다 is always 했어요.`,
        quiz: [
          {
            id: 'ko-q-past-1',
            type: 'multiple_choice',
            prompt: 'What is the past tense of 먹다 (to eat) in polite speech?',
            audio: '',
            options: ['먹었어요', '먹았어요', '먹해요', '먹겠어요'],
            correctAnswer: '먹었어요',
            grammarTopic: 'Past tense 았/었어요',
            level: 'A2',
          },
          {
            id: 'ko-q-past-2',
            type: 'fill_blank',
            prompt: '어제 한국어를 공부___. (I studied Korean yesterday.)',
            audio: '',
            correctAnswer: '했어요',
            grammarTopic: 'Past tense 하다 → 했어요',
            level: 'A2',
          },
          {
            id: 'ko-q-past-3',
            type: 'multiple_choice',
            prompt: 'Which word means "yesterday"?',
            audio: '',
            options: ['어제', '오늘', '내일', '매일'],
            correctAnswer: '어제',
            grammarTopic: 'Time words',
            level: 'A2',
          },
        ],
      },
      {
        id: 'ko-g-11-l-02',
        unitId: 'ko-g-11',
        order: 2,
        title: 'Merged past forms',
        content: `When the stem ends in a vowel, 았/었 merges with it: 가 + 았어요 = 갔어요, 오 + 았어요 = 왔어요, 보 + 았어요 = 봤어요, 마시 + 었어요 = 마셨어요, 만나 + 았어요 = 만났어요.
Say the merged forms: 갔어요, 왔어요, 봤어요 are what you will hear.`,
        quiz: [
          {
            id: 'ko-q-past-4',
            type: 'multiple_choice',
            prompt: 'What is the past tense of 가다 (to go) in polite speech?',
            audio: '',
            options: ['갔어요', '가었어요', '가았어요', '가어요'],
            correctAnswer: '갔어요',
            grammarTopic: 'Past tense contractions',
            level: 'A2',
          },
          {
            id: 'ko-q-past-5',
            type: 'multiple_choice',
            prompt: 'How do you say "I watched a movie yesterday"?',
            audio: '',
            options: ['어제 영화를 봤어요.', '어제 영화를 봤요.', '어제 영화를 보었어요.', '어제 영화를 보해요.'],
            correctAnswer: '어제 영화를 봤어요.',
            grammarTopic: 'Past tense contractions',
            level: 'A2',
          },
          {
            id: 'ko-q-past-6',
            type: 'fill_blank',
            prompt: '어제 친구를 ___. (I met a friend yesterday. 만나다)',
            audio: '',
            correctAnswer: '만났어요',
            grammarTopic: 'Past tense contractions',
            level: 'A2',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-12',
    language: 'ko',
    level: 'A2',
    order: 12,
    title: 'Plans & Wishes — -(으)ㄹ 거예요 and -고 싶어요',
    subtitle: 'Saying what you will do and what you want to do',
    explanation: `-(으)ㄹ 거예요 = "will / am going to". Add ㄹ 거예요 to a vowel-ending stem and 을 거예요 to a consonant-ending stem:
가다 → 갈 거예요  ·  마시다 → 마실 거예요  ·  보다 → 볼 거예요  ·  만나다 → 만날 거예요  ·  하다 → 할 거예요
먹다 → 먹을 거예요  ·  읽다 → 읽을 거예요
-고 싶어요 = "I want to". Just add 고 싶어요 to the stem, no changes: 가고 싶어요, 먹고 싶어요, 보고 싶어요.
Both attach to the verb stem and keep the polite 요 ending. Time words: 내일 (tomorrow), 주말에 (on the weekend).`,
    examples: [
      { target: '내일 친구를 만날 거예요.', english: 'I will meet a friend tomorrow.' },
      { target: '주말에 영화를 볼 거예요.', english: 'I am going to watch a movie on the weekend.' },
      { target: '저는 김치를 먹고 싶어요.', english: 'I want to eat kimchi.' },
      { target: '한국에 가고 싶어요.', english: 'I want to go to Korea.' },
    ],
    lessons: [
      {
        id: 'ko-g-12-l-01',
        unitId: 'ko-g-12',
        order: 1,
        title: 'Future plans: -(으)ㄹ 거예요',
        content: `Vowel-ending stem + ㄹ 거예요: 가다 → 갈 거예요, 하다 → 할 거예요, 만나다 → 만날 거예요.
Consonant-ending stem + 을 거예요: 먹다 → 먹을 거예요, 읽다 → 읽을 거예요.
Compare: 먹어요 (I eat), 먹었어요 (I ate), 먹을 거예요 (I will eat).`,
        quiz: [
          {
            id: 'ko-q-fut-1',
            type: 'multiple_choice',
            prompt: 'What is "I will go" in polite speech (verb: 가다)?',
            audio: '',
            options: ['갈 거예요', '가을 거예요', '간 거예요', '가는 거예요'],
            correctAnswer: '갈 거예요',
            grammarTopic: 'Future -(으)ㄹ 거예요',
            level: 'A2',
          },
          {
            id: 'ko-q-fut-2',
            type: 'multiple_choice',
            prompt: 'What is "I will eat" in polite speech (verb: 먹다)?',
            audio: '',
            options: ['먹을 거예요', '먹 거예요', '먹어 거예요', '먹은 거예요'],
            correctAnswer: '먹을 거예요',
            grammarTopic: 'Future -(으)ㄹ 거예요',
            level: 'A2',
          },
          {
            id: 'ko-q-fut-3',
            type: 'fill_blank',
            prompt: '저는 내일 친구를 만___ 거예요. (I will meet a friend tomorrow.)',
            audio: '',
            correctAnswer: '날',
            grammarTopic: 'Future -(으)ㄹ 거예요',
            level: 'A2',
          },
        ],
      },
      {
        id: 'ko-g-12-l-02',
        unitId: 'ko-g-12',
        order: 2,
        title: 'Wishes: -고 싶어요',
        content: `Stem + 고 싶어요 = "I want to ___". The stem never changes: 먹다 → 먹고 싶어요, 마시다 → 마시고 싶어요, 가다 → 가고 싶어요.
Use it for yourself. (To ask what someone else wants, put it in a question: 뭐 먹고 싶어요? = What do you want to eat?)`,
        quiz: [
          {
            id: 'ko-q-fut-4',
            type: 'fill_blank',
            prompt: '저는 한국에 가___ 싶어요. (I want to go to Korea.)',
            audio: '',
            correctAnswer: '고',
            grammarTopic: 'Desire -고 싶어요',
            level: 'A2',
          },
          {
            id: 'ko-q-fut-5',
            type: 'multiple_choice',
            prompt: 'Which sentence means "I want to eat kimchi"?',
            audio: '',
            options: ['김치를 먹고 싶어요.', '김치를 먹을 거예요.', '김치를 먹었어요.', '김치를 안 먹어요.'],
            correctAnswer: '김치를 먹고 싶어요.',
            grammarTopic: 'Desire -고 싶어요',
            level: 'A2',
          },
          {
            id: 'ko-q-fut-6',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 싶어요 / 저는 / 커피를 / 마시고',
            audio: '',
            correctAnswer: '저는 커피를 마시고 싶어요',
            grammarTopic: 'Desire -고 싶어요',
            level: 'A2',
          },
        ],
      },
    ],
  },
  {
    id: 'ko-g-13',
    language: 'ko',
    level: 'A2',
    order: 13,
    title: 'Polite Requests — -(으)세요 and 주세요',
    subtitle: 'Asking for things and asking people to do things',
    explanation: `-(으)세요 is the polite, respectful form used for requests and for talking to or about someone you respect. Vowel-ending stem + 세요, consonant-ending stem + 으세요:
가다 → 가세요 (please go / are you going?)  ·  하다 → 하세요  ·  앉다 → 앉으세요 (please sit)  ·  읽다 → 읽으세요
You already know it: 안녕하세요 is 안녕하다 + 세요.
주세요 = "please give me". With a noun: 물 주세요 (water, please). With a verb: -아/어 주세요 = "please do it for me": 도와주세요 (please help me), 말해 주세요 (please say it), 열어 주세요 (please open it).
Soften a request with 좀 ("a little / please"): 물 좀 주세요.`,
    examples: [
      { target: '여기 앉으세요.', english: 'Please sit here.' },
      { target: '물 좀 주세요.', english: 'Please give me some water.' },
      { target: '천천히 말해 주세요.', english: 'Please speak slowly.' },
      { target: '안녕히 가세요.', english: 'Goodbye (said to someone who is leaving).' },
    ],
    lessons: [
      {
        id: 'ko-g-13-l-01',
        unitId: 'ko-g-13',
        order: 1,
        title: '-(으)세요: polite requests',
        content: `Vowel-ending stem + 세요: 가세요, 하세요, 오세요.
Consonant-ending stem + 으세요: 앉으세요, 읽으세요, 먹으세요 (the very polite word for eating is 드세요).
It works as "please ___" and also shows respect to the person you are talking about.`,
        quiz: [
          {
            id: 'ko-q-req-1',
            type: 'multiple_choice',
            prompt: 'How do you say "Please sit" (verb: 앉다)?',
            audio: '',
            options: ['앉으세요', '앉세요', '앉아세요', '앉어요'],
            correctAnswer: '앉으세요',
            grammarTopic: 'Polite request -(으)세요',
            level: 'A2',
          },
          {
            id: 'ko-q-req-2',
            type: 'multiple_choice',
            prompt: 'How do you say "Please go" (verb: 가다)?',
            audio: '',
            options: ['가세요', '가으세요', '가어세요', '간세요'],
            correctAnswer: '가세요',
            grammarTopic: 'Polite request -(으)세요',
            level: 'A2',
          },
          {
            id: 'ko-q-req-3',
            type: 'fill_blank',
            prompt: '물 좀 ___. (Please give me some water.)',
            audio: '',
            correctAnswer: '주세요',
            grammarTopic: 'Requests with 주세요',
            level: 'A2',
          },
        ],
      },
      {
        id: 'ko-g-13-l-02',
        unitId: 'ko-g-13',
        order: 2,
        title: 'Asking for help: -아/어 주세요',
        content: `Noun + 주세요 = "please give me ___": 물 주세요, 커피 주세요.
Verb (-아/어 form) + 주세요 = "please ___ for me": 도와주세요, 말해 주세요, 열어 주세요.
Add 천천히 (slowly) or 다시 (again): 천천히 말해 주세요, 다시 말해 주세요.`,
        quiz: [
          {
            id: 'ko-q-req-4',
            type: 'fill_blank',
            prompt: '천천히 말해 ___. (Please speak slowly.)',
            audio: '',
            correctAnswer: '주세요',
            grammarTopic: 'Requests with 주세요',
            level: 'A2',
          },
          {
            id: 'ko-q-req-5',
            type: 'multiple_choice',
            prompt: 'What does 도와주세요 mean?',
            audio: '',
            options: ['Please help me', 'Thank you', 'Nice to meet you', "I'm sorry"],
            correctAnswer: 'Please help me',
            grammarTopic: 'Requests with 주세요',
            level: 'A2',
          },
          {
            id: 'ko-q-req-6',
            type: 'sentence_reorder',
            prompt: 'Arrange into the most natural Korean order: 말해 / 주세요 / 천천히',
            audio: '',
            correctAnswer: '천천히 말해 주세요',
            grammarTopic: 'Requests with 주세요',
            level: 'A2',
          },
        ],
      },
    ],
  },
]
