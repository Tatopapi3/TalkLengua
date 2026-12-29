import { parseQuests } from '../courseParser'

// Respelling: syllables joined by hyphens, STRESSED syllable in CAPITALS; ch = "ch" in "chip"; k = hard c; j = "j" in "jam"; ny, ly, ts, kw.
export const italianQuests = parseQuests('it', `
# vowels | 🔤 | Pure Vowels & Stress | Five clean vowels and the right syllable | 50
casa | KAH-zah | House | Keep the final a clear
mese | MEH-seh | Month | Pure "eh"
vino | VEE-noh | Wine | "ee" as in "see"
solo | SOH-loh | Alone | "oh" without a glide
città | cheet-TAH | City | The accent: stress the last syllable
caffè | kahf-FEH | Coffee | Accent on the last syllable

# soft-hard | 🔡 | Soft and Hard C and G | ch, gh, sc and friends | 75
cena | CHEH-nah | Dinner | c before e is "ch"
che | KEH | What | ch is a hard "k"
gelato | jeh-LAH-toh | Ice cream | g before e is "j"
spaghetti | spah-GET-tee | Spaghetti | gh is a hard "g"
pesce | PEH-sheh | Fish | sc before e is "sh"
ciao | CHOW | Hi, bye | The i is silent

# letters | 🔀 | gn, gl, z and qu | Letters that sound different from English | 75
gnocchi | NYOHK-kee | Gnocchi | gn is "ny"
figlio | FEE-lyoh | Son | gl is "ly"
pizza | PEET-tsah | Pizza | zz is "ts"
quattro | KWAHT-troh | Four | qu is "kw"
ho | OH | I have | The h is silent
Roma | ROH-mah | Rome | A tapped r

# doubles | ✌️ | Double Consonants | Hold the double letter | 75
nonno | NOHN-noh | Grandfather | Hold the nn
palla | PAHL-lah | Ball | Hold the ll
sette | SEHT-teh | Seven | Hold the tt
carro | KAHR-roh | Cart | A longer rr
anno | AHN-noh | Year | Hold the nn
bello | BEHL-loh | Beautiful | Hold the ll

# everyday | 💬 | Everyday Words | Real words you will use today | 100
buongiorno | bwohn-JOR-noh | Good morning | g before i is "j"
grazie | GRAHT-tsyeh | Thank you | zi is "ts" plus "yeh"
prego | PREH-goh | You're welcome | Stress the first syllable
scusi | SKOO-zee | Excuse me | s between vowels is "z"
arrivederci | ahr-ree-veh-DEHR-chee | Goodbye | ci is "chee"
per favore | pehr fah-VOH-reh | Please | Say every vowel

# phrases | 🗣️ | Useful Phrases | Short sentences to say out loud | 100
mi chiamo Anna | mee KYAH-moh AHN-nah | My name is Anna | chi is "kee"
sono americano | SOH-noh ah-meh-ree-KAH-noh | I am American | Say every vowel clearly
come sta? | KOH-meh STAH | How are you? (formal) | Rise slightly at the end
non capisco | nohn kah-PEE-skoh | I don't understand | sc before o is "sk"
dov'è il bagno? | doh-VEH eel BAH-nyoh | Where is the bathroom? | gn is "ny"
vorrei un caffè | vohr-RAY oon kahf-FEH | I would like a coffee | Hold the rr and ff
`)
