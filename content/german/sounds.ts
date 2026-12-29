import { parseSoundLessons } from '../courseParser'

// Standard German (Hochdeutsch). Respelling key: syllables joined by hyphens, STRESSED syllable in CAPITALS;
// ü = say "ee" with rounded lips; ö = say "ay" with rounded lips; kh = the scratchy ach sound (like Scottish "loch");
// hy = the soft ich sound (like the "h" in "huge"); ts = z; sh = sch; v = w; f = v; y = j.

export const germanSoundLessons = parseSoundLessons('de', `
# vowels | 🔤 | Vowels & Umlauts | Long and short vowels, ä ö ü, and the diphthongs ei, ie, eu, au
intro: German vowels are pure and clear. A vowel is usually LONG before one consonant (Name) and SHORT before a double consonant (Mann). The umlauts ä, ö and ü are different sounds: ä is like "eh", ö is "ay" with rounded lips, and ü is "ee" with rounded lips. Watch the diphthongs: ei sounds like English "eye", ie like "ee", eu and äu like "oy", and au like "ow".
a | FAH-ter | Vater | father | Long "ah", as in "father".
a | MAHN | Mann | man | Short "ah" before a double consonant.
e | ZAY-en | sehen | to see | Long "ay" without the English glide.
e | BEHT | Bett | bed | Short "eh", as in "bed".
i | MIHT | mit | with | Short "ih" as in "sit".
ie | BREEF | Brief | letter | ie is always a long "ee".
o | BOH-den | Boden | floor | Long "oh" without the English glide.
u | GOOT | gut | good | Long "oo" as in "food".
ä | BEHR | Bär | bear | Sounds like "eh": usually the same as e.
ö | SHÖHN | schön | beautiful | Say "ay" with rounded lips.
ü | TÜR | Tür | door | Say "ee" with rounded lips.
ei | NINE | nein | no | ei sounds like English "eye". (ie is "ee": do not mix them up.)
eu, äu | HOY-teh | heute | today | Like "oy" in "boy".
au | HOWS | Haus | house | Like "ow" in "cow".
## quiz
mc | German diphthongs | How is "ei" pronounced in "nein"? | Like English "eye" | Like "ee" | Like "ay" | Like "ih"
mc | German diphthongs | How is "ie" pronounced in "Brief"? | A long "ee" | Like English "eye" | Like "ay" | Like "ih-eh"
mca | German umlauts | Which respelling matches "Tür" (door)? | Tür | TÜR | TOOR | TIR | TAIR
mc | Long and short vowels | What does a double consonant, as in "Mann", tell you about the vowel? | It is short | It is long | It is silent | It is an umlaut
mc | German diphthongs | How is "eu" pronounced in "heute"? | Like "oy" in "boy" | Like "ew" in "few" | Like "ay" | Like "oo"

# ch | 🔡 | ch, sch & Friends | The two ch sounds, sch, and sp / st at the start of a word
intro: German ch has two sounds. After e, i, ä, ö, ü and after consonants it is the soft ich-sound (hy), made by pushing air between your tongue and the roof of your mouth. After a, o, u and au it is the scratchy ach-sound (kh) from the back of the throat. The letters sch are "sh". At the start of a word, sp and st are "shp" and "sht": sprechen = SHPREH-hyen.
ch (after e, i, ä, ö, ü) | IHHY | ich | I | The soft ich-sound: air over the middle of your tongue, like the "h" in "huge".
ch (after a, o, u, au) | BOOKH | Buch | book | The scratchy ach-sound, like Scottish "loch".
sch | SHOO-leh | Schule | school | Always "sh".
st, sp (word start) | SHTRAH-seh | Straße | street | At the start of a word, st = "sht" and sp = "shp".
tsch | DOYTSH | Deutsch | German | Like "ch" in "chip".
ck | BRÜ-keh | Brücke | bridge | A hard "k" after a short vowel.
pf | PFEHRT | Pferd | horse | Say p and f together in one quick sound.
qu | beh-KVEHM | bequem | comfortable | qu is "kv".
## quiz
mc | German ch | How is the ch in "Buch" pronounced? | A scratchy "kh" from the back of the throat | Like "ch" in "chip" | Like "k" | Like "sh"
mc | German ch | How is the ch in "ich" pronounced? | A soft "hy", like the h in "huge" | A scratchy "kh" from the throat | Like "ch" in "chip" | Like "k"
mc | German sp and st | How is "sprechen" (to speak) pronounced? | SHPREH-hyen | SPREH-hyen | SHPREH-khen | SPREH-shen
mc | German sch | How is "sch" pronounced in "Schule"? | Like "sh" | Like "s" plus "ch" | Like "k" | Like "ch" in "chip"
mc | German pf | How do you say the pf in "Pferd" (horse)? | Both letters together: p then f | Only the f | Only the p | Like "b"

# letters | 🔀 | Letters That Change Sound | w, v, z, j, s and ß: the ones that look English but are not
intro: Some German letters look English but sound different. W is "v" (Wasser = VAH-ser). V is usually "f" (Vater = FAH-ter). Z is "ts" (Zucker = TSOO-ker). J is "y" (ja = YAH). S before a vowel is "z" (sehen = ZAY-en). The letter ß is "ss" and appears after long vowels and diphthongs (Straße). The German r is made in the throat, and at the end of a word -er sounds like a short "ah".
w | VAH-ser | Wasser | water | w = "v".
v | FAH-ter | Vater | father | v is usually "f" in German words.
z | TSOO-ker | Zucker | sugar | z = "ts".
j | YAH | ja | yes | j = "y".
s (before a vowel) | ZAY-en | sehen | to see | s before a vowel = "z". At the end of a word it is "s": Haus = HOWS.
ß | SHTRAH-seh | Straße | street | ß = "ss".
r | ROHT | rot | red | Made in the throat, like the French r, or a light roll.
-er (word end) | BROO-dah | Bruder | brother | A short "ah" sound.
## quiz
mc | German w | How is "w" pronounced in "Wasser"? | Like English "v" | Like English "w" | Like "f" | Like "b"
mc | German z | How is "z" pronounced in "Zucker"? | "ts" | "z" as in zoo | "s" | "sh"
mc | German v | How is "v" pronounced in "Vater"? | Like "f" | Like English "v" | Like "w" | Like "b"
mc | German j | How is "j" pronounced in "ja"? | Like "y" in "yes" | Like "j" in "jam" | Like "zh" | Like "h"
mc | German ß | What does the letter ß sound like? | "ss" | "sh" | "z" | "b"

# rhythm | 🥁 | Length, Endings & Stress | Why Tag sounds like TAHK, and which syllable to stress
intro: A vowel followed by one consonant is usually long (Name = NAH-meh) and one followed by a double consonant is short (Mann = MAHN). An h after a vowel is silent and makes the vowel long (sehen). At the end of a word (or syllable), b, d and g sound like p, t and k: Tag = TAHK, Hund = HOONT, ob = OHP. This is called final devoicing. Stress usually falls on the first syllable (AR-bite), except after the prefixes be-, ge-, er- and ver-, which are never stressed (beh-ZOO-khen).
long vowel | NAH-meh | Name | name | One consonant after the vowel: long.
short vowel | MAHN | Mann | man | Double consonant after the vowel: short.
silent h | ZAY-en | sehen | to see | The h is silent and the vowel is long.
final g | TAHK | Tag | day | g at the end of a word sounds like "k".
final d | HOONT | Hund | dog | d at the end of a word sounds like "t".
final b | OHP | ob | whether | b at the end of a word sounds like "p".
stress on the first syllable | AR-bite | Arbeit | work | German words are usually stressed on the first syllable.
unstressed be-, ge-, ver- | beh-ZOO-khen | besuchen | to visit | These prefixes are never stressed.
## quiz
mc | Final devoicing | How is "Tag" (day) pronounced? | TAHK | TAHG | TAHZH | TAH
mc | Final devoicing | How is the d in "Hund" (dog) pronounced? | Like "t" | Like "d" | Like "th" | It is silent
mc | Long and short | What does an h after a vowel (as in "sehen") do? | It is silent and makes the vowel long | It is pronounced like English h | It makes the vowel short | It changes the vowel to an umlaut
mc | Word stress | Which syllable is stressed in "Arbeit"? | The first (AR-bite) | The last (ar-BITE) | Both | None
mc | Word stress | Is the prefix be- stressed in "besuchen"? | No: beh-ZOO-khen | Yes: BEH-zoo-khen | Yes: beh-ZOO-KHEN | It depends
`)
