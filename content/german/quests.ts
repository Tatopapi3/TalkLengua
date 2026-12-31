import { parseQuests } from '../courseParser'

// Respelling: syllables joined by hyphens, STRESSED syllable in CAPITALS; ü, ö = rounded-lip vowels; kh = ach-sound; hy = ich-sound.
export const germanQuests = parseQuests('de', `
# vowels | 🔤 | Vowels & Umlauts | Long, short, ä ö ü and the diphthongs | 50
Vater | FAH-ter | Father | Long "ah"
Bett | BEHT | Bed | Short "eh"
schön | SHÖHN | Beautiful | ö is "ay" with rounded lips
Tür | TÜR | Door | ü is "ee" with rounded lips
nein | NINE | No | ei is "eye"
Haus | HOWS | House | au is "ow"

# ch | 🔡 | ch & sch | The two ch sounds and sch | 75
ich | IHHY | I | The soft ich-sound
Buch | BOOKH | Book | The scratchy ach-sound
Schule | SHOO-leh | School | sch is "sh"
sprechen | SHPREH-hyen | To speak | sp is "shp" at the start
Straße | SHTRAH-seh | Street | st is "sht" at the start
Deutsch | DOYTSH | German | tsch is "ch" as in "chip"

# letters | 🔀 | w, v, z, j, s | Letters that sound different from English | 75
Wasser | VAH-ser | Water | w is "v"
Vater | FAH-ter | Father | v is "f"
Zucker | TSOO-ker | Sugar | z is "ts"
ja | YAH | Yes | j is "y"
sehen | ZAY-en | To see | s before a vowel is "z"
Bruder | BROO-dah | Brother | -er at the end is a short "ah"

# endings | 🥁 | Endings & Stress | Final devoicing and word stress | 75
Tag | TAHK | Day | Final g sounds like "k"
Hund | HOONT | Dog | Final d sounds like "t"
Arbeit | AR-bite | Work | Stress the first syllable
besuchen | beh-ZOO-khen | To visit | be- is never stressed
Name | NAH-meh | Name | One consonant: long vowel
Mann | MAHN | Man | Double consonant: short vowel

# everyday | 💬 | Everyday Words | Real words you will use today | 100
Guten Tag | GOO-ten TAHK | Good day | Final g sounds like k
Danke | DAHN-keh | Thank you | Stress the first syllable
Bitte | BIH-teh | Please, you're welcome | Short i before double t
Entschuldigung | ent-SHUL-dee-goong | Excuse me, sorry | Stress the second syllable
Auf Wiedersehen | owf VEE-der-zay-en | Goodbye | ie is "ee", w is "v"
Tschüss | TSHÜSS | Bye | tsch is "ch" in "chip"

# phrases | 🗣️ | Useful Phrases | Short sentences to say out loud | 100
Ich heiße Anna | ihhy HY-seh AH-nah | My name is Anna | ei is "eye", ß is "ss"
Ich komme aus Deutschland | ihhy KOH-meh ows DOYTSH-lant | I come from Germany | Final d sounds like "t"
Wie geht es Ihnen? | vee GAYT ehs EE-nen | How are you? (formal) | w is "v"
Ich verstehe nicht | ihhy fer-SHTAY-eh NIHHYT | I don't understand | ver- is never stressed
Wo ist die Toilette? | voh ist dee toh-ah-LEH-teh | Where is the toilet? | w is "v"
Ich möchte einen Kaffee | ihhy MÖHY-teh I-nen KAH-fay | I would like a coffee | ö is "ay" with rounded lips
`)
