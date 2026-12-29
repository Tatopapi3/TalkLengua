import { parseSoundLessons } from '../courseParser'

// Standard Italian. Respelling key: syllables joined by hyphens, STRESSED syllable in CAPITALS; ch = "ch" in "chip";
// k = hard c; j = "j" in "jam"; sh = "sh"; ny = "ny" in "canyon"; ly = "lli" in "million"; ts and dz = z; kw = qu.
// Italian vowels are pure; e and o can be open or closed depending on the word, but this course writes eh and oh.

export const italianSoundLessons = parseSoundLessons('it', `
# vowels | 🔤 | Vowels & Stress | Five pure vowels, and where the stress goes
intro: Italian has five pure vowels (a, e, i, o, u) that never glide like English "day" or "go". Every vowel is pronounced, including the one at the end of a word. Stress usually falls on the next-to-last syllable (CA-sa, PA-sta). A written accent on the last vowel means "stress the last syllable": città, caffè, perché. A few common words are stressed on the third syllable from the end and have no written mark: telefono, macchina, musica.
a | KAH-zah | casa | house | Like "ah" in "father". The s between vowels sounds like z.
e | MEH-seh | mese | month | A pure "eh" or "ay" with no glide.
i | VEE-noh | vino | wine | Always "ee" as in "see".
o | SOH-loh | solo | alone | A pure "oh" with no glide.
u | OO-noh | uno | one | Always "oo" as in "moon".
final vowels | BEHL-lah | bella | beautiful | Every vowel is sounded, even the last: bella, not "bell".
next-to-last stress | PAH-stah | pasta | pasta | The stress usually falls on the second-to-last syllable.
accent mark | cheet-TAH | città | city | A written accent on the final vowel: stress the last syllable (caffè = kahf-FEH).
third-from-last stress | teh-LEH-foh-noh | telefono | telephone | A few words are stressed earlier and nothing in the spelling tells you.
## quiz
mc | Italian vowels | How is the final -a in "casa" pronounced? | It is pronounced clearly as "ah" | It is silent | Like the "a" in "cat" | Like "uh"
mc | Italian stress | Where is the stress in "pasta"? | On the first syllable (PAH-sta) | On the last syllable (pa-STA) | On both | There is no stress
mca | Accent marks | Which syllable is stressed in "città"? | città | The last (cit-TÀ) | The first (CIT-ta) | Both | None
mc | Italian vowels | How is "i" always pronounced in Italian? | "ee" as in "see" | "eye" as in "ice" | "ih" as in "sit" | "ay"
mc | Italian vowels | How many vowels are pronounced in "bella"? | Both: BEHL-lah, a final vowel is never silent | Only the e | Only the a | None

# soft-hard | 🔡 | Soft and Hard C and G | ci, ce, gi, ge, ch, gh, sc: the spelling rules that decide the sound
intro: The letters c and g have a hard and a soft sound. Before a, o, u they are hard: c = "k", g = "g" (casa, gusto). Before e or i they are soft: c = "ch", g = "j" (cena, gelato). To keep a hard sound before e or i, Italian adds an h: ch = "k" (che), gh = "g" (spaghetti). The letters sc work the same way: before e or i it is "sh" (pesce), and sch is "sk" (schiena). An i after c, g or sc is often silent and only softens the letter: ciao = CHOW, giorno = JOR-noh.
c (before a, o, u) | KAH-zah | casa | house | A hard "k".
c (before e, i) | CHEH-nah | cena | dinner | Soft: "ch" as in "chip".
ch (before e, i) | KEH | che | what, that | Hard: the h keeps the sound a "k".
ci + vowel | CHOW | ciao | hi, bye | The i is silent: it only softens the c.
g (before a, o, u) | GOO-stoh | gusto | taste | A hard "g".
g (before e, i) | jeh-LAH-toh | gelato | ice cream | Soft: "j" as in "jam".
gh (before e, i) | spah-GHET-tee | spaghetti | spaghetti | Hard: the h keeps the sound a hard "g".
sc (before e, i) | PEH-sheh | pesce | fish | Soft: "sh" as in "shoe".
sch (before e, i) | SKYEH-nah | schiena | back | Hard: "sk".
## quiz
mc | Italian c | How is the c in "cena" pronounced? | Like "ch" in "chip" | Like "k" | Like "s" | Like "sh"
mc | Italian c | How is "ch" pronounced in "che"? | Like "k" | Like "ch" in "chip" | Like "sh" | It is silent
mc | Italian g | How is the g in "gelato" pronounced? | Like "j" in "jam" | Like "g" in "go" | Like "zh" | Like "h"
mca | Italian ci | How is "ciao" pronounced? | ciao | CHOW | KEE-ow | SEE-ow | CHEE-ah-oh
mc | Italian sc | How is "sc" pronounced in "pesce" (fish)? | Like "sh" | Like "sk" | Like "s" | Like "ch" in "chip"

# letters | 🔀 | gn, gl, z, h and qu | Letters and pairs that do not sound the way English readers expect
intro: A few letters and pairs need to be learned: gn is "ny" (gnocchi, bagno), gl before i is "ly" like the "lli" in "million" (famiglia, figlio), z is "ts" or "dz" (pizza, zero), h is always silent (ho, hotel), qu is "kw" (quattro), and r is tapped or rolled. Between two vowels, s usually sounds like z (casa = KAH-zah), but at the start of a word it is a plain "s" (sole).
gn | NYOHK-kee | gnocchi | gnocchi | "ny" as in "canyon". bagno = BAH-nyoh.
gl (before i) | FEE-lyoh | figlio | son | Like "lli" in "million". famiglia = fah-MEE-lyah.
z | PEET-tsah | pizza | pizza | Usually "ts". Sometimes "dz": zero = DZEH-roh.
h | OH | ho | I have | Always silent: ho = oh, hotel = oh-TEHL.
qu | KWAHT-troh | quattro | four | "kw" as in "quick".
r | ROH-mah | Roma | Rome | Tapped or rolled, never the English r.
s (between vowels) | KAH-zah | casa | house | Sounds like "z" between vowels. At the start of a word it is "s": sole.
## quiz
mc | Italian gn | How is "gn" pronounced in "gnocchi"? | Like "ny" in "canyon" | Like "g" plus "n" | Like "n" | Like "ng"
mc | Italian gl | How is "gl" pronounced in "figlio" (son)? | Like "lli" in "million" | Like "gl" in "glue" | Like "g" | Like "l"
mc | Italian h | What does the letter h do in "ho" (I have)? | It is silent | It sounds like English h | It sounds like "k" | It sounds like "g"
mc | Italian z | How is "z" usually pronounced in "pizza"? | "ts" | "z" as in zoo | "s" | "sh"
mc | Italian qu | How is "qu" pronounced in "quattro"? | "kw" | "k" | "ku" | "qu" as in "unique"

# doubles | ✌️ | Double Consonants | Hold the sound: one letter can change a word
intro: Italian double consonants are real: you hold the consonant for a beat before the next vowel. Not doing so changes the word: nono (ninth) and nonno (grandfather) are different words, as are pala (shovel) and palla (ball), caro (dear, expensive) and carro (cart), sete (thirst) and sette (seven). Say the first half of the double letter, pause for an instant, then release: PAHL-lah.
nono | NOH-noh | nono | ninth | A single n: short.
nonno | NOHN-noh | nonno | grandfather | A double nn: hold it.
pala | PAH-lah | pala | shovel | A single l: short.
palla | PAHL-lah | palla | ball | A double ll: hold it.
caro | KAH-roh | caro | dear, expensive | A single r: one tap.
carro | KAHR-roh | carro | cart | A double rr: a longer roll.
sete | SEH-teh | sete | thirst | A single t: short.
sette | SEHT-teh | sette | seven | A double tt: hold it.
## quiz
mc | Double consonants | What is the difference between "nono" and "nonno"? | nonno has a held, double n and means grandfather | They sound identical | nono is longer | nonno means ninth
mca | Double consonants | Which word means "seven"? | sette | sette | sete | seti | setta
mc | Double consonants | How do you pronounce a double consonant such as the ll in "palla"? | Hold the sound a little longer | Say it twice with a vowel between | Skip the second letter | Say it louder
mc | Double consonants | Which word means "ball"? | palla | pala | pallo | palle
`)
