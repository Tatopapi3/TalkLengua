import { parseQuests } from '../courseParser'

// Respelling: syllables joined by hyphens, STRESSED syllable in CAPITALS. Latin American pronunciation.
export const spanishQuests = parseQuests('es', `
# vowels | 🔤 | Pure Vowels | Five clean vowels, no glide | 50
casa | KAH-sah | House | Short, clean "ah" sounds
mesa | MEH-sah | Table | "eh", never "ay"
vino | BEE-noh | Wine | v sounds like b
solo | SOH-loh | Alone | "oh" without the "ow" glide
uno | OO-noh | One | "oo" as in "moon"
bueno | BWEH-noh | Good | Glide quickly from "oo" to "eh"

# consonants | 🔡 | Tricky Consonants | h, j, ñ, ll and friends | 75
hola | OH-lah | Hello | The h is silent
joven | KHOH-ben | Young | A scratchy "h" from the throat
año | AH-nyoh | Year | ñ is "ny"
llave | YAH-beh | Key | ll sounds like "y" in "yes"
queso | KEH-soh | Cheese | The u is silent
gracias | GRAH-syahs | Thank you | The c is "s" in Latin America

# rolled-r | 🌀 | The Rolled R | Tap for r, roll for rr | 75
pero | PEH-roh | But | One quick tap
perro | PEH-rroh | Dog | A rolled rr
rojo | RROH-khoh | Red | Roll the r at the start
carro | KAH-rroh | Car | Roll the rr
tres | TRES | Three | A tapped r after t
ahora | ah-OH-rah | Now | A single tap between vowels

# stress | 📍 | Stress & Accents | Put the stress where the spelling says | 75
café | kah-FEH | Coffee | The accent mark means: stress the last syllable
hablar | ah-BLAHR | To speak | Ends in r: last syllable
ciudad | syoo-DAHD | City | Ends in d: last syllable
teléfono | teh-LEH-foh-noh | Telephone | Accent mark on the second syllable
estudiante | ehs-too-DYAHN-teh | Student | Ends in a vowel: stress next to last
español | ehs-pah-NYOHL | Spanish | Ends in l: stress the last syllable

# everyday | 💬 | Everyday Words | Real words you will use today | 100
buenos días | BWEH-nohs DEE-ahs | Good morning | Stress DÍ-as
por favor | pohr fah-BOHR | Please | Stress the last syllable of favor
mucho gusto | MOO-choh GOOS-toh | Nice to meet you | Smooth and friendly
¿cómo estás? | KOH-moh ehs-TAHS | How are you? | Rise slightly at the end
no entiendo | noh ehn-TYEHN-doh | I don't understand | Say it slowly: ie = "yeh"
hasta luego | AHS-tah LWEH-goh | See you later | ue = "weh"

# phrases | 🗣️ | Useful Phrases | Short sentences to say out loud | 100
me llamo Ana | meh YAH-moh AH-nah | My name is Ana | ll sounds like "y"
soy de México | soy deh MEH-khee-koh | I am from Mexico | x in México is the scratchy "h"
tengo hambre | TEN-goh AHM-breh | I am hungry | g before o is hard
quiero un café | KYEH-roh oon kah-FEH | I want a coffee | Keep the vowels short
¿dónde está el baño? | DOHN-deh ehs-TAH ehl BAH-nyoh | Where is the bathroom? | ñ is "ny"
muchas gracias | MOO-chahs GRAH-syahs | Thank you very much | ch like "chip"
`)
