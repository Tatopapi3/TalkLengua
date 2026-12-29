import { parseDialogues } from '../practiceParser'

// French dialogues. Each block: @dialogue header, lines (speaker | French | respelling | English),
// @glossary (every word that appears), @questions (prompt | right answer | wrong answers...).
// Question marks are attached to the last word (no space before them).

export const frenchDialogues = parseDialogues('fr', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet at a party
Anna | Bonjour! Comment ça va? | boh~-ZHOOR! koh-MAH~ sah VAH | Hello! How are you?
Paul | Ça va bien, merci. Je m'appelle Paul. | sah vah BYA~, mehr-SEE. zhuh mah-PEHL POHL | Fine, thanks. My name is Paul.
Anna | Enchantée, Paul. Je suis Anna. | ah~-shah~-TAY, POHL. zhuh swee AH-nah | Nice to meet you, Paul. I'm Anna.
Paul | Tu es française? | tü eh frah~-SEHZ | Are you French?
Anna | Oui, je suis de Lyon. Et toi? | WEE, zhuh swee duh lee-OH~. ay TWAH | Yes, I'm from Lyon. And you?
Paul | Moi, je suis de Marseille. | MWAH, zhuh swee duh mahr-SEHY | I'm from Marseille.
@glossary
bonjour = hello, good day
comment = how
ça = it, that
va = goes ("ça va?" = how are you?)
bien = well, fine
merci = thank you
je = I
m'appelle = call myself ("je m'appelle" = my name is)
paul = Paul
enchantée = nice to meet you (said by a woman)
suis = am
anna = Anna
tu = you (informal)
es = are
française = French (woman)
oui = yes
de = from, of
lyon = Lyon, a city in France
et = and
toi = you (after a preposition or for emphasis)
moi = me (for emphasis)
marseille = Marseille, a city in France
@questions
Where is Anna from? | Lyon | Marseille | Paris | Nice
Where is Paul from? | Marseille | Lyon | Bordeaux | Toulouse
What does Paul ask Anna? | If she is French | If she is a student | Where she lives | How old she is

@dialogue cafe | At the Café | ☕ | A1 | A customer orders a drink and a snack
Serveur | Bonjour, madame. Vous désirez? | boh~-ZHOOR, mah-DAHM. voo day-zee-RAY | Hello, madam. What would you like?
Cliente | Un café et un croissant, s'il vous plaît. | uh~ kah-FAY ay uh~ krwah-SAH~, seel voo PLEH | A coffee and a croissant, please.
Serveur | Très bien. Autre chose? | treh BYA~. OH-truh SHOHZ | Very good. Anything else?
Cliente | Non, merci. C'est combien? | NOH~, mehr-SEE. seh koh~-BYA~ | No, thank you. How much is it?
Serveur | Cela fait cinq euros. | suh-LAH feh sa~-KEUH-roh | That's five euros.
Cliente | Voilà. Merci beaucoup. | vwah-LAH. mehr-SEE boh-KOO | Here you are. Thank you very much.
@glossary
bonjour = hello, good day
madame = madam, ma'am
vous = you (formal or plural)
désirez = would like, want (formal)
un = a, one (masculine)
café = coffee
et = and
croissant = croissant, a crescent-shaped pastry
s'il = if it (in "s'il vous plaît" = please)
plaît = pleases
très = very
bien = well, fine
autre = other
chose = thing ("autre chose?" = anything else?)
non = no
merci = thank you
c'est = it is
combien = how much
cela = that
fait = makes, comes to
cinq = five
euros = euros (money)
voilà = here you are, there it is
beaucoup = a lot, very much
@questions
What does the customer order? | A coffee and a croissant | A tea and a sandwich | A juice and a cake | Water and bread
How much is it? | Five euros | Ten euros | Fifteen euros | Twenty euros
What does the customer say when she pays? | Voilà. | Au revoir. | Bonne nuit. | Pardon.

@dialogue directions | Asking for Directions | 🗺️ | A1 | A tourist asks how to get to the station
Touriste | Excusez-moi, où est la gare? | ehks-kü-zay-MWAH, oo eh lah GAHR | Excuse me, where is the station?
Passant | Elle est près d'ici. Continuez tout droit. | ehl eh preh dee-SEE. koh~-tee-nü-AY too DRWAH | It's near here. Keep going straight.
Touriste | Et ensuite? | ay ah~-SWEET | And then?
Passant | Tournez à gauche au coin de la rue. | toor-NAY ah GOHSH oh KWA~ duh lah RÜ | Turn left at the corner of the street.
Touriste | C'est loin? | seh LWA~ | Is it far?
Passant | Non, c'est à deux cents mètres. | NOH~, seh tah deuh sah~ MEHTR | No, it's two hundred metres away.
@glossary
excusez-moi = excuse me
où = where
est = is
la = the (feminine); also "it" before a verb (je la prends = I take it)
gare = station
elle = she, it (feminine)
près = near
d'ici = from here
continuez = keep going (formal command)
tout = all, very
droit = straight
et = and
ensuite = then, next
tournez = turn (formal command)
à = to, at
gauche = left
au = to the, at the
coin = corner
de = from, of
rue = street
c'est = it is
loin = far
non = no
deux = two
cents = hundred (in "deux cents" = two hundred)
mètres = metres
@questions
What is the tourist looking for? | The station | The bank | The hotel | The market
Where does the person say to turn left? | At the corner | At the bank | At the park | At the hotel
How far away is it? | Two hundred metres | Two kilometres | Twenty metres | Five hundred metres

@dialogue shop | Buying a Shirt | 🛍️ | A1 | A customer asks about a shirt in a shop
Client | Bonjour. Combien coûte cette chemise? | boh~-ZHOOR. koh~-BYA~ KOOT seht shuh-MEEZ | Hello. How much does this shirt cost?
Vendeuse | Elle coûte cinquante euros. | ehl KOOT sa~-KAH~T euh-ROH | It costs fifty euros.
Client | C'est un peu cher. Vous avez une autre? | seh tuh~ PEUH SHEHR. voo zah-vay ün OH-truh | It's a little expensive. Do you have another one?
Vendeuse | Oui, celle-ci est bleue et coûte trente euros. | WEE, sehl-SEE eh BLEUH ay KOOT trah~t euh-ROH | Yes, this one is blue and costs thirty euros.
Client | Elle me plaît. Je la prends. | ehl muh PLEH. zhuh lah PRAH~ | I like it. I'll take it.
Vendeuse | Très bien. Vous payez par carte? | treh BYA~. voo peh-yay pahr KAHRT | Very good. Do you pay by card?
@glossary
bonjour = hello, good day
combien = how much
coûte = costs
cette = this (feminine)
chemise = shirt
elle = she, it (feminine)
cinquante = fifty
euros = euros (money)
c'est = it is
un = a, one (masculine)
peu = a little
cher = expensive
vous = you (formal or plural)
avez = have (formal or plural)
une = a, one (feminine)
autre = other
oui = yes
celle-ci = this one (feminine)
est = is
bleue = blue (feminine)
et = and
trente = thirty
me = me, to me
plaît = pleases
je = I
la = the (feminine); also "it" before a verb (je la prends = I take it)
prends = take
très = very
bien = well, fine
payez = pay (formal)
par = by
carte = card
@questions
How much does the first shirt cost? | Fifty euros | Thirty euros | Twenty euros | One hundred euros
What colour is the cheaper shirt? | Blue | Red | White | Black
How is the customer asked to pay? | By card | In cash | With a check | By phone

@dialogue family | Talking About Family | 👨‍👩‍👧 | A1 | Two classmates talk about their families
Luc | Tu as des frères et soeurs? | tü ah day FREHR ay SEUHR | Do you have brothers and sisters?
Marie | Oui, j'ai un frère et une soeur. | WEE, zhay uh~ FREHR ay ün SEUHR | Yes, I have a brother and a sister.
Luc | Ils ont quel âge? | eel zoh~ kehl AHZH | How old are they?
Marie | Mon frère a vingt ans et ma soeur a quinze ans. | moh~ FREHR ah va~-TAH~ ay mah SEUHR ah ka~-ZAH~ | My brother is twenty and my sister is fifteen.
Luc | Moi, je suis fils unique. | MWAH, zhuh swee FEES ü-NEEK | I'm an only child.
Marie | Ah, c'est intéressant! | AH, seh ta~-tay-reh-SAH~ | Ah, that's interesting!
@glossary
tu = you (informal)
as = have (tu form)
des = some
frères = brothers
et = and
soeurs = sisters
oui = yes
j'ai = I have
un = a, one (masculine)
frère = brother
une = a, one (feminine)
soeur = sister
ils = they (masculine)
ont = have (they)
quel = what, which
âge = age ("quel âge?" = how old?)
mon = my (masculine)
a = has
vingt = twenty
ans = years
ma = my (feminine)
quinze = fifteen
moi = me (for emphasis)
je = I
suis = am
fils = son
unique = only, unique
ah = ah
c'est = it is
intéressant = interesting
@questions
How many siblings does Marie have? | Two | One | Three | None
How old is Marie's sister? | Fifteen | Twenty | Ten | Twelve
What does Luc say about himself? | He is an only child | He has two brothers | He has a sister | He is twenty

@dialogue plans | Making Plans | 📅 | A1 | Two friends decide what to do on Saturday
Sophie | Qu'est-ce que tu fais samedi? | kehs kuh tü FEH sahm-DEE | What are you doing on Saturday?
Hugo | Je n'ai pas de projets. Et toi? | zhuh nay pah duh proh-ZHEH. ay TWAH | I don't have plans. And you?
Sophie | Je vais au cinéma. Tu veux venir? | zhuh veh zoh see-nay-MAH. tü VEUH vuh-NEER | I'm going to the movies. Do you want to come?
Hugo | Oui, avec plaisir. À quelle heure? | WEE, ah-vehk pleh-ZEER. ah kehl EUR | Yes, gladly. At what time?
Sophie | À huit heures du soir. | ah wee TEUR dü SWAHR | At eight in the evening.
Hugo | Parfait. À samedi! | pahr-FEH. ah sahm-DEE | Perfect. See you Saturday!
@glossary
qu'est-ce = what (in "qu'est-ce que" = what)
que = that, what (in "qu'est-ce que")
tu = you (informal)
fais = do (tu form)
samedi = Saturday
je = I
n'ai = have (negative: "je n'ai pas")
pas = not
de = from, of
projets = plans
et = and
toi = you (after a preposition or for emphasis)
vais = go (je form)
au = to the, at the
cinéma = cinema, movies
veux = want (tu form)
venir = to come
oui = yes
avec = with
plaisir = pleasure ("avec plaisir" = gladly)
à = to, at
quelle = what, which (feminine)
heure = hour, time
huit = eight
heures = hours, o'clock
du = of the
soir = evening
parfait = perfect
@questions
What is Sophie going to do on Saturday? | Go to the movies | Go to the beach | Study | Work
What time is the plan? | Eight in the evening | Six in the morning | Noon | Ten at night
What does Hugo say about his plans? | He has no plans | He is busy | He is going to work | He is sick
`)
