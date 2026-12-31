import { parseSoundLessons } from '../courseParser'

// Latin American Spanish (neutral). Respelling key: syllables joined by hyphens, STRESSED syllable in CAPITALS.
// Latin American sounds used here: z and c (before e/i) = "s" (seseo), ll and y = "y", b and v sound the same, h is silent.

export const spanishSoundLessons = parseSoundLessons('es', `
# vowels | 🔤 | Five Pure Vowels | Spanish has only five vowel sounds, and they never change
intro: Spanish vowels are short and pure. A, e, i, o and u always sound the same, with no glide like the English "day" or "go". Hold your mouth steady while you say each one.
a | KAH-sah | casa | house | Like "ah" in "father", but shorter.
e | MEH-sah | mesa | table | Like "eh" in "bed". Never a gliding "ay".
i | BEE-noh | vino | wine | Always "ee" as in "see".
o | SOH-loh | solo | alone | A clean "oh" without the English "ow" glide.
u | OO-noh | uno | one | Always "oo" as in "moon".
ie | BYEN | bien | well | Two vowels in one syllable: "yeh".
ue | BWEH-noh | bueno | good | Two vowels in one syllable: "weh".
que, qui | KEH-soh | queso | cheese | The u is silent here: que = "keh", qui = "kee".
## quiz
mc | Spanish vowels | How is the e in "mesa" pronounced? | Like "eh" in "bed", with no glide | Like "ay" in "say" | Like "ee" in "see" | It is silent
mc | Spanish vowels | Which respelling matches "uno" (one)? | OO-noh | YOO-noh | UH-noh | oo-NOH
mca | Silent u | What does the u do in "queso"? | queso | It is silent | It sounds like "oo" | It sounds like "w" | It sounds like "v"
mc | Spanish vowels | Which word has two vowels in ONE syllable? | bien | casa | mesa | uno
mc | Spanish vowels | How many different vowel sounds does Spanish have? | Five | Three | Seven | Twelve

# consonants | 🔡 | Consonants That Surprise | h, j, ll, ñ, ch and a few letters that do not sound like English
intro: Most Spanish consonants are close to English. A few are not: h is silent, j is a throaty "h", ñ is "ny", and b and v sound the same. This course uses Latin American Spanish, where z and c before e or i are "s".
h | OH-lah | hola | hello | Always silent.
j | KHOH-behn | joven | young | A scratchy "h", like clearing your throat softly. g before e/i sounds the same: gente = KHEN-teh.
g | GAH-toh | gato | cat | Before a, o, u it is a hard "g" as in "go". Before e/i it is the scratchy "h".
ñ | AH-nyoh | año | year | Like "ny" in "canyon".
ll / y | YAH-beh | llave | key | Like "y" in "yes" in Latin America.
ch | CHEE-koh | chico | boy | Like "ch" in "chip".
z | SOO-moh | zumo | juice | Like "s" in "sun" in Latin America. c before e/i is also "s": cena = SEH-nah.
b / v | BAH-kah | vaca | cow | The letters b and v sound the same: a soft "b".
qu | KEH-soh | queso | cheese | "k" sound; the u is silent.
## quiz
mc | Spanish h | How is the h in "hola" pronounced? | It is silent | Like English "h" | Like "k" | Like "j" in "jam"
mc | Spanish j and g | How does the j in "joven" sound? | A scratchy "h" from the throat | Like "j" in "jam" | Like "y" in "yes" | Like "ch" in "chip"
mc | Spanish ñ | Which respelling matches "año" (year)? | AH-nyoh | AH-noh | AHN-yoh-oh | AH-hoh
mc | Latin American Spanish | How is the z in "zumo" pronounced in Latin America? | Like "s" in "sun" | Like "z" in "zoo" | Like "th" in "think" | Like "ts"
mc | Spanish b and v | Which two letters sound the same in Spanish? | b and v | p and b | l and r | j and y

# rr | 🌀 | The Rolled R | One tap for r, a roll for rr: the sound that decides the word
intro: Spanish has two r sounds. A single r between vowels is one quick tap of the tongue, like the "tt" in the American "butter". Double rr, and r at the start of a word, is rolled. The difference changes meaning: pero (but) and perro (dog) are different words.
r (between vowels) | PEH-roh | pero | but | One quick tap of the tongue behind your top teeth.
r (start of word) | RROH-khoh | rojo | red | Rolled: let the tongue vibrate.
rr | PEH-rroh | perro | dog | Always rolled. Never at the start of a word, only between vowels.
r (after l, n, s) | ehn-RREE-keh | Enrique | Henry | Rolled after l, n or s, just like rr.
r (end of word) | ah-MOHR | amor | love | A light tap, or a soft roll.
## quiz
mc | Spanish r | What is the difference between "pero" and "perro"? | pero has a single tap, perro has a roll | They sound identical | pero is rolled, perro is a tap | perro has a silent r
mc | Spanish rr | Which word means "dog"? | perro | pero | pelo | pera
mc | Spanish rr | Where is rr written? | Between vowels | At the start of a word | At the end of a word | Before a consonant
mc | Spanish r | How is a single r between vowels pronounced? | One quick tap of the tongue | A long roll | Like English "r" in "red" | It is silent

# stress | 📍 | Stress & Accent Marks | Where to put the stress, and what the little mark ´ tells you
intro: Spanish spelling tells you where to stress a word. Rule 1: if a word ends in a vowel, n or s, the stress falls on the next-to-last syllable (ca-sa, ha-blan). Rule 2: if it ends in any other consonant, the stress falls on the last syllable (ha-blar, ciu-dad). Rule 3: an accent mark ´ shows a word that breaks these rules, and the stress is on the marked vowel (ca-FÉ, ár-bol).
casa | KAH-sah | casa | house | Ends in a vowel, so the stress is on the next-to-last syllable.
hablan | AH-blahn | hablan | they speak | Ends in n: stress on the next-to-last syllable.
hablar | ah-BLAHR | hablar | to speak | Ends in r: stress on the last syllable.
ciudad | syoo-DAHD | ciudad | city | Ends in d: stress on the last syllable.
café | kah-FEH | café | coffee | Accent mark: stress on the last syllable, which the rules would not give.
árbol | AHR-bohl | árbol | tree | Accent mark: stress on the first syllable.
## quiz
mc | Spanish stress | Where is the stress in "hablar"? | On the last syllable (ha-BLAR) | On the first syllable (HA-blar) | On both syllables | There is no stress
mc | Spanish stress | Where is the stress in "casa"? | On the first syllable (CA-sa) | On the last syllable (ca-SA) | On both syllables | There is no stress
mca | Accent marks | Which syllable is stressed in "café"? | café | The last (ca-FÉ) | The first (CA-fe) | The first and last | None
mc | Accent marks | What does the accent mark in "árbol" tell you? | The stress is on that vowel | The vowel is silent | The vowel is long | The word is a question
`)
