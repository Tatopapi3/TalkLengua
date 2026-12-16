export interface PronunciationWord {
  korean: string
  romanization: string
  english: string
  tip?: string
}

export interface PronunciationQuest {
  id: string
  title: string
  emoji: string
  description: string
  xp: number
  words: PronunciationWord[]
}

export const pronunciationQuests: PronunciationQuest[] = [
  {
    id: 'vowel-sounds',
    title: 'Vowel Sounds',
    emoji: '🔤',
    description: 'Master the 10 core Korean vowel sounds',
    xp: 50,
    words: [
      { korean: '아', romanization: 'a', english: '"ah" sound', tip: 'Open wide like you\'re at the dentist' },
      { korean: '야', romanization: 'ya', english: '"ya" sound', tip: 'Like "yahoo" without the hoo' },
      { korean: '어', romanization: 'eo', english: '"uh" sound', tip: 'Like the "u" in "but"' },
      { korean: '오', romanization: 'o', english: '"oh" sound', tip: 'Round your lips' },
      { korean: '우', romanization: 'u', english: '"oo" sound', tip: 'Like "boo"' },
      { korean: '이', romanization: 'i', english: '"ee" sound', tip: 'Like "see"' },
      { korean: '으', romanization: 'eu', english: '"eu" sound', tip: 'No English equivalent — flatten tongue' },
    ],
  },
  {
    id: 'greetings',
    title: 'Greetings',
    emoji: '👋',
    description: 'Say hello the Korean way',
    xp: 75,
    words: [
      { korean: '안녕', romanization: 'an-nyeong', english: 'Hi (casual)', tip: 'First syllable is "an" — nasal n sound' },
      { korean: '안녕하세요', romanization: 'an-nyeong-ha-se-yo', english: 'Hello (polite)', tip: 'Flow it together, 5 syllables' },
      { korean: '감사합니다', romanization: 'gam-sa-ham-ni-da', english: 'Thank you', tip: '\'b\' in 합 becomes \'m\' before 니' },
      { korean: '죄송합니다', romanization: 'joe-song-ham-ni-da', english: 'I\'m sorry', tip: 'Joe-song — the oe vowel is like "we"' },
      { korean: '반갑습니다', romanization: 'ban-gap-seum-ni-da', english: 'Nice to meet you', tip: 'Formal greeting — 5 syllables' },
    ],
  },
  {
    id: 'numbers',
    title: 'Numbers 1–5',
    emoji: '🔢',
    description: 'Count in Korean (native numbers)',
    xp: 60,
    words: [
      { korean: '하나', romanization: 'ha-na', english: 'One', tip: 'Ha-na — two even syllables' },
      { korean: '둘', romanization: 'dul', english: 'Two', tip: 'One syllable: dul' },
      { korean: '셋', romanization: 'set', english: 'Three', tip: 'Like "set" in English' },
      { korean: '넷', romanization: 'net', english: 'Four', tip: 'Like "net" in English' },
      { korean: '다섯', romanization: 'da-seot', english: 'Five', tip: 'da-SEOT — final t is unreleased' },
    ],
  },
  {
    id: 'food',
    title: 'Food & Drinks',
    emoji: '🍜',
    description: 'Order like a local',
    xp: 80,
    words: [
      { korean: '물', romanization: 'mul', english: 'Water', tip: 'One syllable — like "mool"' },
      { korean: '밥', romanization: 'bap', english: 'Rice / meal', tip: 'Final p is unreleased, not popped' },
      { korean: '김치', romanization: 'gim-chi', english: 'Kimchi', tip: 'g is softer than English g' },
      { korean: '삼겹살', romanization: 'sam-gyeop-sal', english: 'Korean BBQ pork', tip: 'sam-GYEOP-sal — 3 syllables' },
      { korean: '맛있어요', romanization: 'ma-si-sseo-yo', english: 'It\'s delicious', tip: 'The 있 + 어 merge: ma-SI-sseo-yo' },
    ],
  },
  {
    id: 'daily-phrases',
    title: 'Daily Phrases',
    emoji: '💬',
    description: 'Phrases you\'ll use every day',
    xp: 100,
    words: [
      { korean: '네', romanization: 'ne', english: 'Yes', tip: 'Short, like "neh"' },
      { korean: '아니요', romanization: 'a-ni-yo', english: 'No (polite)', tip: '3 smooth syllables' },
      { korean: '괜찮아요', romanization: 'gwaen-chan-a-yo', english: 'It\'s okay', tip: '괜 is one syllable: gwaen' },
      { korean: '모르겠어요', romanization: 'mo-reu-ge-sseo-yo', english: 'I don\'t know', tip: '5 syllables — practice slowly first' },
      { korean: '도와주세요', romanization: 'do-wa-ju-se-yo', english: 'Please help me', tip: 'Smooth 5-syllable flow' },
    ],
  },
  {
    id: 'consonant-contrasts',
    title: 'Plain, Aspirated, Tense',
    emoji: '💨',
    description: 'Hear and say the three-way contrast that English speakers find hardest',
    xp: 90,
    words: [
      { korean: '달', romanization: 'dal', english: 'Moon', tip: 'Plain ㄷ: soft, little air, relaxed throat' },
      { korean: '딸', romanization: 'ttal', english: 'Daughter', tip: 'Tense ㄸ: tighten your throat, no puff of air' },
      { korean: '탈', romanization: 'tal', english: 'Mask', tip: 'Aspirated ㅌ: a strong puff of air, hold your hand in front of your mouth' },
      { korean: '불', romanization: 'bul', english: 'Fire', tip: 'Plain ㅂ: gentle, between English b and p' },
      { korean: '풀', romanization: 'pul', english: 'Grass', tip: 'Aspirated ㅍ: a clear burst of air' },
      { korean: '뿔', romanization: 'ppul', english: 'Horn', tip: 'Tense ㅃ: squeeze the lips, no air' },
    ],
  },
  {
    id: 'final-consonants',
    title: 'Final Consonants (받침)',
    emoji: '🔚',
    description: 'Say the sound at the end of a syllable: it is short and closed',
    xp: 90,
    words: [
      { korean: '집', romanization: 'jip', english: 'House', tip: 'Final ㅂ: close your lips, do not release a puff' },
      { korean: '책', romanization: 'chaek', english: 'Book', tip: 'Final ㄱ: stop the sound at the back of the throat' },
      { korean: '꽃', romanization: 'kkot', english: 'Flower', tip: 'The final ㅊ sounds like a short t: say "kkot"' },
      { korean: '밖', romanization: 'bak', english: 'Outside', tip: 'ㄲ at the end also sounds like a plain k: "bak"' },
      { korean: '앞', romanization: 'ap', english: 'Front', tip: 'Final ㅍ sounds like p: "ap"' },
      { korean: '부엌', romanization: 'bu-eok', english: 'Kitchen', tip: 'Final ㅋ sounds like k: "bu-eok"' },
    ],
  },
  {
    id: 'numbers-two-systems',
    title: 'Numbers 6–10 and Money',
    emoji: '💴',
    description: 'Finish the native numbers, then say a Sino-Korean price',
    xp: 90,
    words: [
      { korean: '여섯', romanization: 'yeo-seot', english: 'Six', tip: 'Two syllables, final t is unreleased' },
      { korean: '일곱', romanization: 'il-gop', english: 'Seven', tip: 'The final ㅂ is a closed p: il-gop' },
      { korean: '여덟', romanization: 'yeo-deol', english: 'Eight', tip: 'Spelled 여덟 but said "yeo-deol"' },
      { korean: '아홉', romanization: 'a-hop', english: 'Nine', tip: 'Three smooth sounds: a-hop' },
      { korean: '열', romanization: 'yeol', english: 'Ten (native)', tip: 'One syllable, like "yeol"' },
      { korean: '십', romanization: 'sip', english: 'Ten (Sino-Korean)', tip: 'Used for money and dates: sip' },
      { korean: '오천 원', romanization: 'o-cheon won', english: '5,000 won', tip: 'Run it together: o-cheo-nwon' },
    ],
  },
]
