import { parseDialogues } from '../practiceParser'

// Italian dialogues. Each block: @dialogue header, lines (speaker | Italian | respelling | English),
// @glossary (every word that appears), @questions (prompt | right answer | wrong answers...).

export const italianDialogues = parseDialogues('it', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet at a party
Anna | Ciao! Come stai? | CHOW! KOH-meh STAH-ee | Hi! How are you?
Paolo | Bene, grazie. Mi chiamo Paolo. | BEH-neh, GRAHT-tsyeh. mee KYAH-moh PAH-oh-loh | Fine, thanks. My name is Paolo.
Anna | Piacere, Paolo. Sono Anna. | pyah-CHEH-reh, PAH-oh-loh. SOH-noh AHN-nah | Nice to meet you, Paolo. I'm Anna.
Paolo | Sei di Roma? | SEH-ee dee ROH-mah | Are you from Rome?
Anna | Sì, sono di Roma. E tu? | SEE, SOH-noh dee ROH-mah. eh TOO | Yes, I'm from Rome. And you?
Paolo | Io sono di Milano. | EE-oh SOH-noh dee mee-LAH-noh | I'm from Milan.
@glossary
ciao = hi, bye
come = how
stai = you are, you stay (tu form of stare: "come stai?" = how are you?)
bene = well, fine
grazie = thank you
mi = me, myself
chiamo = I call ("mi chiamo" = my name is)
paolo = Paolo
piacere = nice to meet you
sono = I am; they are
anna = Anna
sei = you are
di = of, from
roma = Rome
sì = yes
e = and
tu = you (informal)
io = I
milano = Milan
@questions
Where is Anna from? | Rome | Milan | Naples | Florence
Where is Paolo from? | Milan | Rome | Turin | Venice
What does Paolo ask Anna? | If she is from Rome | If she is a student | Where she lives | How old she is

@dialogue cafe | At the Café | ☕ | A1 | A customer orders a drink and a snack
Cameriere | Buongiorno. Che cosa desidera? | bwohn-JOR-noh. keh KOH-zah deh-ZEE-deh-rah | Good morning. What would you like?
Cliente | Un caffè e un cornetto, per favore. | oon kahf-FEH eh oon kohr-NEHT-toh, pehr fah-VOH-reh | A coffee and a croissant, please.
Cameriere | Va bene. Altro? | vah BEH-neh. AHL-troh | Very good. Anything else?
Cliente | No, grazie. Quanto costa? | NOH, GRAHT-tsyeh. KWAHN-toh KOH-stah | No, thank you. How much is it?
Cameriere | Sono tre euro. | SOH-noh TREH EH-oo-roh | That's three euros.
Cliente | Ecco. Grazie mille. | EHK-koh. GRAHT-tsyeh MEEL-leh | Here you are. Thank you very much.
@glossary
buongiorno = good morning, good day
che = what
cosa = thing ("che cosa" = what)
desidera = you would like (formal)
un = a, one (masculine)
caffè = coffee
e = and
cornetto = croissant
per = for
favore = favour ("per favore" = please)
va = goes ("va bene" = all right, very good)
bene = well, fine
altro = anything else, other
no = no
grazie = thank you
quanto = how much
costa = it costs
sono = I am; they are
tre = three
euro = euros (money)
ecco = here you are
mille = thousand ("grazie mille" = thank you very much)
@questions
What does the customer order? | A coffee and a croissant | A tea and a sandwich | A juice and a cake | Water and bread
How much is it? | Three euros | Ten euros | Thirteen euros | Thirty euros
What does the customer say when paying? | Ecco. | Arrivederci. | Buonanotte. | Scusi.

@dialogue directions | Asking for Directions | 🗺️ | A1 | A tourist asks how to get to the station
Turista | Scusi, dov'è la stazione? | SKOO-zee, doh-VEH lah staht-TSYOH-neh | Excuse me, where is the station?
Passante | È vicino. Vada sempre dritto. | EH vee-CHEE-noh. VAH-dah SEHM-preh DREET-toh | It's close. Keep going straight.
Turista | E poi? | eh POY | And then?
Passante | Giri a sinistra all'angolo. | JEE-ree ah see-NEE-strah ahl-LAHN-goh-loh | Turn left at the corner.
Turista | È lontano? | EH lohn-TAH-noh | Is it far?
Passante | No, sono due minuti a piedi. | NOH, SOH-noh DOO-eh mee-NOO-tee ah PYEH-dee | No, it's two minutes on foot.
@glossary
scusi = excuse me (formal)
dov'è = where is
la = the (feminine); also "it" before a verb (la prendo = I take it)
stazione = station
è = is
vicino = near, close
vada = go (formal command)
sempre = always
dritto = straight
e = and
poi = then
giri = turn (formal command)
a = to, at
sinistra = left
all'angolo = at the corner
lontano = far
no = no
sono = I am; they are
due = two
minuti = minutes
piedi = feet ("a piedi" = on foot)
@questions
What is the tourist looking for? | The station | The bank | The hotel | The market
Where does the person say to turn left? | At the corner | At the bank | At the park | At the hotel
How far away is it? | Two minutes on foot | Twenty minutes on foot | One minute by car | Ten minutes by bus

@dialogue shop | Buying a Shirt | 🛍️ | A1 | A customer asks about a shirt in a shop
Cliente | Buongiorno. Quanto costa questa camicia? | bwohn-JOR-noh. KWAHN-toh KOH-stah KWEH-stah kah-MEE-chah | Good morning. How much does this shirt cost?
Commessa | Costa cinquanta euro. | KOH-stah cheen-KWAHN-tah EH-oo-roh | It costs fifty euros.
Cliente | È un po' cara. Ne ha un'altra? | EH oon poh KAH-rah. neh ah oon-AHL-trah | It's a bit expensive. Do you have another one?
Commessa | Sì, questa blu costa trenta euro. | SEE, KWEH-stah BLOO KOH-stah TREHN-tah EH-oo-roh | Yes, this blue one costs thirty euros.
Cliente | Mi piace. La prendo. | mee PYAH-cheh. lah PREHN-doh | I like it. I'll take it.
Commessa | Benissimo. Paga con la carta? | beh-NEES-see-moh. PAH-gah kohn lah KAHR-tah | Very good. Are you paying by card?
@glossary
buongiorno = good morning, good day
quanto = how much
costa = it costs
questa = this (feminine)
camicia = shirt
cinquanta = fifty
euro = euros (money)
è = is
un = a, one (masculine)
po = a little ("un po'" = a bit)
cara = expensive (feminine)
ne = of it, of them
ha = has, you have (formal)
un'altra = another one (feminine)
sì = yes
blu = blue
trenta = thirty
mi = me, myself
piace = pleases ("mi piace" = I like it)
la = the (feminine); also "it" before a verb (la prendo = I take it)
prendo = I take
benissimo = very good
paga = you pay (formal)
con = with
carta = card
@questions
How much does the first shirt cost? | Fifty euros | Thirty euros | Twenty euros | One hundred euros
What colour is the cheaper shirt? | Blue | Red | White | Black
How is the customer asked to pay? | By card | In cash | With a check | By phone

@dialogue family | Talking About Family | 👨‍👩‍👧 | A1 | Two classmates talk about their families
Luca | Hai fratelli o sorelle? | AH-ee frah-TEHL-lee oh soh-REHL-leh | Do you have brothers or sisters?
Marta | Sì, ho un fratello e una sorella. | SEE, oh oon frah-TEHL-loh eh OO-nah soh-REHL-lah | Yes, I have a brother and a sister.
Luca | Quanti anni hanno? | KWAHN-tee AHN-nee AHN-noh | How old are they?
Marta | Mio fratello ha venti anni e mia sorella ha quindici anni. | MEE-oh frah-TEHL-loh ah VEHN-tee AHN-nee eh MEE-ah soh-REHL-lah ah KWEEN-dee-chee AHN-nee | My brother is twenty and my sister is fifteen.
Luca | Io sono figlio unico. | EE-oh SOH-noh FEE-lyoh OO-nee-koh | I'm an only child.
Marta | Che interessante! | keh een-teh-rehs-SAHN-teh | How interesting!
@glossary
hai = you have
fratelli = brothers, siblings
o = or
sorelle = sisters
sì = yes
ho = I have
un = a, one (masculine)
fratello = brother
e = and
una = a, one (feminine)
sorella = sister
quanti = how many
anni = years
hanno = they have
mio = my (masculine)
ha = has, you have (formal)
venti = twenty
mia = my (feminine)
quindici = fifteen
io = I
sono = I am; they are
figlio = son
unico = only, unique
che = what
interessante = interesting
@questions
How many siblings does Marta have? | Two | One | Three | None
How old is Marta's sister? | Fifteen | Twenty | Ten | Twelve
What does Luca say about himself? | He is an only child | He has two brothers | He has a sister | He is twenty

@dialogue plans | Making Plans | 📅 | A1 | Two friends decide what to do on Saturday
Sofia | Che cosa fai sabato? | keh KOH-zah FAH-ee SAH-bah-toh | What are you doing on Saturday?
Diego | Non ho programmi. E tu? | nohn oh proh-GRAHM-mee. eh TOO | I don't have plans. And you?
Sofia | Vado al cinema. Vuoi venire? | VAH-doh ahl CHEE-neh-mah. VWOH-ee veh-NEE-reh | I'm going to the movies. Do you want to come?
Diego | Sì, volentieri. A che ora? | SEE, voh-lehn-TYEH-ree. ah keh OH-rah | Yes, gladly. At what time?
Sofia | Alle otto di sera. | AHL-leh OHT-toh dee SEH-rah | At eight in the evening.
Diego | Perfetto. A sabato! | pehr-FEHT-toh. ah SAH-bah-toh | Perfect. See you Saturday!
@glossary
che = what
cosa = thing ("che cosa" = what)
fai = you do
sabato = Saturday
non = not
ho = I have
programmi = plans
e = and
tu = you (informal)
vado = I go
al = to the
cinema = cinema, movies
vuoi = you want
venire = to come
sì = yes
volentieri = gladly
a = to, at
ora = hour, time
alle = at (the)
otto = eight
di = of, from
sera = evening
perfetto = perfect
@questions
What is Sofia going to do on Saturday? | Go to the movies | Go to the beach | Study | Work
What time is the plan? | Eight in the evening | Six in the morning | Noon | Ten at night
What does Diego say about his plans? | He has no plans | He is busy | He is going to work | He is sick
`)
