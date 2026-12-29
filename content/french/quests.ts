import { parseQuests } from '../courseParser'

// Respelling: syllables joined by hyphens; the last syllable of each word in CAPITALS; ~ = nasal vowel; ü = French u.
export const frenchQuests = parseQuests('fr', `
# vowels | 🔤 | Vowels & Accents | Closed and open e, u, ou, eu and oi | 50
été | ay-TAY | Summer | é is a closed "ay"
père | PEHR | Father | è is an open "eh"
tu | TÜ | You (informal) | Say "ee" with rounded lips
tout | TOO | All | ou is "oo"
peu | PEUH | Little | "uh" in "fur", no r
moi | MWAH | Me | oi is "wah"

# nasal | 👃 | Nasal Vowels | Say an, on, in and un through the nose | 75
bon | BOH~ | Good | Do not say the n
vin | VA~ | Wine | A nasal vowel, no n
pain | PA~ | Bread | Same sound as vin
enfant | ah~-FAH~ | Child | Two nasal vowels
français | frah~-SEH | French | an is a nasal "ah~"
bonne | BAWN | Good (feminine) | Here the n IS pronounced

# consonants | 🔡 | Consonants & R | The throat r, silent h, j, ch and gn | 75
rouge | ROOZH | Red | A soft throat r
hôtel | oh-TEHL | Hotel | The h is silent
chaud | SHOH | Hot | ch is "sh"
je | ZHUH | I | j is "zh"
montagne | moh~-TAHNY | Mountain | gn is "ny"
quoi | KWAH | What | qu is "k"

# liaison | 🔗 | Liaison & Silent Letters | Link words and drop final letters | 75
grand | GRAH~ | Big | The d is silent
petit | puh-TEE | Small | The t is silent
bonjour | boh~-ZHOOR | Hello | The r is pronounced
les amis | lay-zah-MEE | The friends | s links as z
vous avez | voo-zah-VAY | You have | s links as z
un enfant | uh~-nah~-FAH~ | A child | n links to the next vowel

# everyday | 💬 | Everyday Words | Real words you will use today | 100
bonjour | boh~-ZHOOR | Hello, good day | Say it as one smooth word
merci | mehr-SEE | Thank you | Last syllable is stressed
s'il vous plaît | seel voo PLEH | Please | Smooth and polite
excusez-moi | ehks-kü-zay-MWAH | Excuse me | Say ü with rounded lips
au revoir | oh ruh-VWAHR | Goodbye | The final r is a soft throat sound
à bientôt | ah bya~-TOH | See you soon | bien has a nasal vowel

# phrases | 🗣️ | Useful Phrases | Short sentences to say out loud | 100
je m'appelle Anna | zhuh mah-PEHL AH-nah | My name is Anna | j is "zh"
je suis américain | zhuh swee zah-may-ree-KA~ | I am American | Link suis and américain
comment allez-vous? | koh-MAH~ tah-lay-VOO | How are you? | Link comment and allez
je ne comprends pas | zhuh nuh koh~-PRAH~ pah | I don't understand | Two nasal vowels
où est la gare? | oo eh lah GAHR | Where is the station? | ou is "oo"
je voudrais un café | zhuh voo-DREH zuh~ kah-FAY | I would like a coffee | Link un and café softly
`)
