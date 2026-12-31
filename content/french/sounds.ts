import { parseSoundLessons } from '../courseParser'

// French (France). Respelling key: syllables joined by hyphens; the LAST syllable of each word is in CAPITALS (French
// puts the stress on the last syllable of a phrase); ~ = nasal vowel (let the air go through your nose, no full n or m);
// ü = the French u (say "ee" with rounded lips); zh = the "s" in "measure"; sh = "ch" in "chef"; euh = the vowel of "her"
// without the r. The French r is a soft sound made in the throat and is written r.

export const frenchSoundLessons = parseSoundLessons('fr', `
# vowels | 🔤 | Vowels & Accents | The vowels, the accents, and the three hard ones: u, eu and oi
intro: French vowels are pure and tight, with no glide like the English "day" or "go". Accents change the sound: é is a closed "ay", è and ê are an open "eh", and ç is always "s". The vowels that take practice are u (say "ee" with rounded lips), eu (like "her" without the r) and oi ("wah").
é | ay-TAY | été | summer | Closed "ay" with no glide.
è, ê | PEHR | père | father | Open "eh" as in "bed".
a | SHAH | chat | cat | Like "ah" in "father", but short.
i | VEE | vie | life | Always "ee" as in "see".
o, au, eau | BOH | beau | beautiful | Closed "oh" with no glide. au and eau sound the same.
ou | TOO | tout | all | Like "oo" in "food".
u | TÜ | tu | you (informal) | Say "ee" but round your lips as if for "oo". It is different from ou: tu (TÜ) is "you", tout (TOO) is "all".
eu, œu | PEUH | peu | little | Like "uh" in "fur" but without the r, lips rounded.
oi | MWAH | moi | me | Like "wah": moi = MWAH, toi = TWAH.
ai, ei | meh-ZOH~ | maison | house | ai sounds like open "eh".
ç | frah~-SEH | français | French | Always "s". The cedilla only appears before a, o, u.
## quiz
mc | French accents | How is the é in "été" pronounced? | A closed "ay" with no glide | Like "ee" in "see" | Like "uh" in "fur" | It is silent
mca | French u | Which respelling matches "tu" (you)? | tu | TÜ | TOO | TYOO | TUH
mc | French ou vs u | Which word means "all" and is said with "oo"? | tout | tu | tue | toi
mc | French oi | How is "oi" pronounced in "moi"? | wah | oy as in "boy" | oh-ee | ee
mc | French ç | How does the ç in "français" sound? | Like "s" | Like "k" | Like "sh" | Like "ts"

# nasal | 👃 | Nasal Vowels | an, on, in, un: vowels through the nose with no n or m
intro: French has four nasal vowels. Before an n or m that closes the syllable, the vowel is pronounced through the nose and the n or m itself is NOT pronounced: bon = BOH~, not "bonn". If the n or m is doubled or followed by a vowel, the vowel is not nasal: bon is BOH~, but bonne is BAWN.
an, en | frah~-SEH | français | French | A wide open nasal "ah~". en is the same: enfant = ah~-FAH~.
on | BOH~ | bon | good | A rounded nasal "oh~". Do not close your lips on the m.
in, ain, ein | VA~ | vin | wine | A nasal vowel like "a" in "cat" through the nose. pain = PA~ (bread).
un | UH~ | un | one | A nasal "uh~". Many speakers now say it like in.
nn, mm, n + vowel | BAWN | bonne | good (feminine) | No nasal vowel here: the n is pronounced.
## quiz
mc | Nasal vowels | How is "bon" pronounced? | BOH~, a nasal vowel and no n | BOHN with a clear n | BAWN | BOH-nuh
mca | Nasal vowels | Which word has a nasal vowel? | vin | vin | vie | vite | vive
mc | Nasal vs not | What is the difference between "bon" and "bonne"? | bon is nasal (BOH~), bonne has a clear n (BAWN) | They sound identical | bonne is nasal and bon is not | bon is silent
mc | Nasal vowels | What happens to the n in "pain" (bread)? | It is not pronounced; the vowel is nasal | It is pronounced like English n | It is pronounced like ng | It turns into m

# consonants | 🔡 | Consonants & the French R | Silent h, ch, j, gn, qu, and the throat r
intro: Most French consonants are close to English. The ones to learn: r is made softly at the back of the throat, h is always silent, ch is "sh", j is "zh", gn is "ny", qu is "k", and s between two vowels is "z" (poisson, fish, is pwah-SOH~; poison, poison, is pwah-ZOH~).
r | ROOZH | rouge | red | Made at the back of the throat, like a soft gargle. Not an English r.
h | oh-TEHL | hôtel | hotel | h is always silent.
ch | SHOH | chaud | hot | Like "sh" in "shoe".
j, g (e, i) | ZHUH | je | I | Like the "s" in "measure". g before e or i sounds the same: manger = mah~-ZHAY.
g (a, o, u) | GAHR | gare | station | A hard g, as in "go".
gn | moh~-TAHNY | montagne | mountain | Like "ny" in "canyon".
qu | KWAH | quoi | what | A "k" sound. qui = KEE, que = KUH.
th | TAY | thé | tea | th is just t in French.
s (between vowels) | ROHZ | rose | pink, rose | Between two vowels s is "z". A double ss is "s".
## quiz
mc | French h | How is the h in "hôtel" pronounced? | It is silent | Like English h | Like "k" | Like "sh"
mc | French j | How does the j in "je" sound? | Like the s in "measure" | Like j in "jam" | Like "y" in "yes" | Like "h"
mc | French gn | Which respelling matches "montagne"? | moh~-TAHNY | moh~-TAHG-nuh | moh~-TAHN | MOH-tag
mc | French s | Why is "poisson" (fish) said with an s but "poison" with a z? | A double ss is "s"; a single s between vowels is "z" | Both are said with "s" | Both are said with "z" | The letter o changes the s
mc | French ch | How is "ch" pronounced in "chaud" (hot)? | Like "sh" in "shoe" | Like "ch" in "chip" | Like "k" | Like "h"

# linking | 🔗 | Silent Letters & Liaison | Why final letters vanish, and why they sometimes come back
intro: Most final consonants in French are silent: petit = puh-TEE, grand = GRAH~, Paris = pah-REE. Exceptions: c, r, f and l at the end are usually pronounced (bonjour, neuf, animal). Liaison: a silent final consonant is pronounced before a vowel when the two words belong together, so les amis is lay-zah-MEE (the s sounds like z). Elision: le, la, je, ne, de and que lose their vowel before another vowel: l'ami, j'aime, n'est.
final consonant silent | GRAH~ | grand | big | The d is silent. The same goes for petit, Paris, trop, vous.
c, r, f, l pronounced | boh~-ZHOOR | bonjour | hello | The letters of CaReFuL are often pronounced at the end of a word.
liaison (s → z) | lay-zah-MEE | les amis | the friends | The silent s of les becomes z before a vowel.
liaison (z) | voo-zah-VAY | vous avez | you have | The s of vous sounds like z before avez.
liaison (n) | uh~-nah~-FAH~ | un enfant | a child | The n of un is pronounced in liaison.
elision | lah-MEE | l'ami | the friend | le and la become l' before a vowel or a silent h.
no liaison after et | ay EHL | et elle | and she | Never link after the word et.
## quiz
mc | Silent letters | How is "grand" (big) pronounced? | GRAH~, with a silent d | GRAHND with a clear d | GRAN-duh | GRAD
mc | Liaison | How is "les amis" pronounced? | lay-zah-MEE, with the s sounding like z | lay-ah-MEE | lehs-ah-MEE | lay-sah-MEE
mc | Silent letters | Which final letters are usually pronounced (c, r, f, l)? | bonjour, neuf, animal | petit, grand, Paris | tout, trop, vous | beaucoup, nous, vous
mc | Elision | What does "le ami" become? | l'ami | la ami | le'ami | lami
mc | Liaison | Do you link the word "et" to the next word? | No: et elle is ay EHL | Yes: et elle is ay-TEHL | Yes: et elle is ay-ZEHL | It depends on the speaker
`)
