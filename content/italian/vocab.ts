import { parseDecks } from '../practiceParser'

// Standard Italian vocabulary decks. One card per line: target | respelling | English | example | example in English.
// Nouns are listed with their article. Respelling: syllables joined by hyphens, STRESSED syllable in CAPITALS;
// ch = "ch" in "chip", k = hard c, j = "j" in "jam", sh, ny, ly, ts / dz, kw. Double consonants are written twice and held.
// Verbs are listed in the infinitive; the examples show them conjugated.

export const italianDecks = parseDecks('it', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you use every day
ciao | CHOW | Hi, bye (informal) | Ciao! Come stai? | Hi! How are you?
buongiorno | bwohn-JOR-noh | Good morning, good day | Buongiorno, signora. | Good morning, ma'am.
buonasera | bwoh-nah-SEH-rah | Good evening | Buonasera a tutti. | Good evening, everyone.
buonanotte | bwoh-nah-NOHT-teh | Good night | Buonanotte, a domani. | Good night, see you tomorrow.
come stai? | KOH-meh STAH-ee | How are you? (informal) | Ciao Anna, come stai? | Hi Anna, how are you?
come sta? | KOH-meh STAH | How are you? (formal) | Buongiorno, come sta? | Good morning, how are you?
sto bene | stoh BEH-neh | I'm fine | Sto bene, grazie. | I'm fine, thank you.
grazie | GRAHT-tsyeh | Thank you | Grazie mille! | Thank you very much!
prego | PREH-goh | You're welcome | Prego, di niente. | You're welcome, it was nothing.
per favore | pehr fah-VOH-reh | Please | Un caffè, per favore. | A coffee, please.
scusi | SKOO-zee | Excuse me (formal) | Scusi, dov'è la stazione? | Excuse me, where is the station?
scusa | SKOO-zah | Sorry (informal) | Scusa, non ho capito. | Sorry, I didn't understand.
mi dispiace | mee dees-PYAH-cheh | I'm sorry | Mi dispiace, non capisco. | I'm sorry, I don't understand.
arrivederci | ahr-ree-veh-DEHR-chee | Goodbye | Arrivederci, a presto. | Goodbye, see you soon.
a presto | ah PREH-stoh | See you soon | A presto, amici! | See you soon, friends!
a domani | ah doh-MAH-nee | See you tomorrow | Buonanotte, a domani. | Good night, see you tomorrow.
piacere | pyah-CHEH-reh | Nice to meet you | Piacere, Marco. | Nice to meet you, Marco.
sì | SEE | Yes | Sì, certo. | Yes, of course.
no | NOH | No | No, grazie. | No, thank you.
mi chiamo | mee KYAH-moh | My name is | Mi chiamo Paolo. | My name is Paolo.

## numbers | Numbers | 🔢 | A1 | Count from zero to a hundred for prices, ages and phone numbers
zero | DZEH-roh | Zero | Il punteggio è zero a zero. | The score is zero to zero.
uno | OO-noh | One | Ho un fratello. | I have one brother.
due | DOO-eh | Two | Ho due gatti. | I have two cats.
tre | TREH | Three | Sono le tre. | It is three o'clock.
quattro | KWAHT-troh | Four | Siamo in quattro. | There are four of us.
cinque | CHEEN-kweh | Five | Ho cinque euro. | I have five euros.
sei | SEH-ee | Six | Mi sveglio alle sei. | I wake up at six.
sette | SEHT-teh | Seven | Lei ha sette anni. | She is seven years old.
otto | OHT-toh | Eight | La partita è alle otto. | The match is at eight.
nove | NOH-veh | Nine | La lezione finisce alle nove. | The class ends at nine.
dieci | DYEH-chee | Ten | Costa dieci euro. | It costs ten euros.
undici | OON-dee-chee | Eleven | Abito al numero undici. | I live at number eleven.
dodici | DOH-dee-chee | Twelve | Ho dodici libri. | I have twelve books.
quindici | KWEEN-dee-chee | Fifteen | La classe ha quindici studenti. | The class has fifteen students.
venti | VEHN-tee | Twenty | Ho venti anni. | I am twenty years old.
trenta | TREHN-tah | Thirty | Lui ha trenta anni. | He is thirty years old.
quaranta | kwah-RAHN-tah | Forty | Mio padre ha quarant'anni. | My father is forty years old.
cinquanta | cheen-KWAHN-tah | Fifty | La camicia costa cinquanta euro. | The shirt costs fifty euros.
cento | CHEHN-toh | One hundred | Costa cento euro. | It costs one hundred euros.
mille | MEEL-leh | One thousand | Il telefono costa mille euro. | The phone costs a thousand euros.

## family | Family & People | 👨‍👩‍👧 | A1 | The people closest to you
la famiglia | lah fah-MEE-lyah | Family | La mia famiglia è grande. | My family is big.
il padre | eel PAH-dreh | Father | Mio padre lavora in banca. | My father works in a bank.
la madre | lah MAH-dreh | Mother | Mia madre cucina molto bene. | My mother cooks very well.
i genitori | ee jeh-nee-TOH-ree | Parents | I miei genitori abitano a Roma. | My parents live in Rome.
il fratello | eel frah-TEHL-loh | Brother | Ho un fratello minore. | I have a younger brother.
la sorella | lah soh-REHL-lah | Sister | Mia sorella è medico. | My sister is a doctor.
il figlio | eel FEE-lyoh | Son | Hanno un figlio. | They have a son.
la figlia | lah FEE-lyah | Daughter | Mia figlia ha cinque anni. | My daughter is five years old.
il nonno | eel NOHN-noh | Grandfather | Mio nonno abita a Napoli. | My grandfather lives in Naples.
la nonna | lah NOHN-nah | Grandmother | Mia nonna cucina bene. | My grandmother cooks well.
lo zio | loh DZEE-oh | Uncle | Mio zio abita a Milano. | My uncle lives in Milan.
la zia | lah DZEE-ah | Aunt | Mia zia è insegnante. | My aunt is a teacher.
il cugino | eel koo-JEE-noh | Cousin (male) | Mio cugino studia medicina. | My cousin studies medicine.
la cugina | lah koo-JEE-nah | Cousin (female) | Mia cugina ha un cane. | My cousin has a dog.
il marito | eel mah-REE-toh | Husband | Suo marito è ingegnere. | Her husband is an engineer.
la moglie | lah MOH-lyeh | Wife | Mia moglie è di Torino. | My wife is from Turin.
l'amico | lah-MEE-koh | Friend (male) | È il mio migliore amico. | He is my best friend.
l'amica | lah-MEE-kah | Friend (female) | Lei è la mia amica. | She is my friend.
il ragazzo | eel rah-GAHT-tsoh | Boy; boyfriend | Il ragazzo gioca nel parco. | The boy plays in the park.
il bambino | eel bahm-BEE-noh | Child (boy) | Il bambino legge un libro. | The child reads a book.

## food | Food & Drink | 🍽️ | A1 | What to order and what to eat
l'acqua | LAHK-kwah | Water | Vorrei un bicchiere d'acqua. | I would like a glass of water.
il caffè | eel kahf-FEH | Coffee | Un caffè, per favore. | A coffee, please.
il tè | eel TEH | Tea | Preferisco il tè. | I prefer tea.
il latte | eel LAHT-teh | Milk | Il latte è freddo. | The milk is cold.
il succo | eel SOOK-koh | Juice | Vorrei un succo d'arancia. | I would like an orange juice.
il pane | eel PAH-neh | Bread | Mangio il pane con il burro. | I eat bread with butter.
il riso | eel REE-zoh | Rice | Il riso è buono. | The rice is good.
la carne | lah KAHR-neh | Meat | Non mangio carne. | I don't eat meat.
il pollo | eel POHL-loh | Chicken | Il pollo con il riso è il mio piatto preferito. | Chicken with rice is my favourite dish.
il pesce | eel PEH-sheh | Fish | Oggi mangiamo pesce. | Today we eat fish.
l'uovo | LWOH-voh | Egg | Mangio un uovo a colazione. | I eat an egg for breakfast.
il formaggio | eel fohr-MAHD-joh | Cheese | Mi piace il formaggio. | I like cheese.
la frutta | lah FROOT-tah | Fruit | Mangio frutta ogni giorno. | I eat fruit every day.
la mela | lah MEH-lah | Apple | La mela è rossa. | The apple is red.
la zuppa | lah DZOOP-pah | Soup | La zuppa è calda. | The soup is hot.
l'insalata | leen-sah-LAH-tah | Salad | Vorrei un'insalata. | I would like a salad.
la colazione | lah koh-laht-TSYOH-neh | Breakfast | La colazione è alle sette. | Breakfast is at seven.
il pranzo | eel PRAHN-dzoh | Lunch | Il pranzo è a mezzogiorno. | Lunch is at noon.
la cena | lah CHEH-nah | Dinner | La cena è pronta. | Dinner is ready.
il conto | eel KOHN-toh | The bill | Il conto, per favore. | The bill, please.

## places | Places & Travel | 🧭 | A1 | Get around town and ask where things are
la casa | lah KAH-zah | House, home | La mia casa è grande. | My house is big.
la città | lah cheet-TAH | City | La città è bella. | The city is beautiful.
la strada | lah STRAH-dah | Street | La strada è lunga. | The street is long.
la scuola | lah SKWOH-lah | School | Vado a scuola. | I go to school.
il negozio | eel neh-GOHT-tsyoh | Shop | Il negozio apre alle nove. | The shop opens at nine.
il ristorante | eel ree-stoh-RAHN-teh | Restaurant | Mangiamo al ristorante. | We eat at the restaurant.
la banca | lah BAHN-kah | Bank | La banca è vicina. | The bank is close.
l'ospedale | loh-speh-DAH-leh | Hospital | L'ospedale è lontano. | The hospital is far.
l'aeroporto | lah-eh-roh-POHR-toh | Airport | Vado all'aeroporto. | I am going to the airport.
la stazione | lah staht-TSYOH-neh | Station | Dov'è la stazione? | Where is the station?
l'albergo | lahl-BEHR-goh | Hotel | L'albergo è nuovo. | The hotel is new.
la spiaggia | lah SPYAHD-jah | Beach | Mi piace la spiaggia. | I like the beach.
il parco | eel PAHR-koh | Park | Camminiamo nel parco. | We walk in the park.
il bagno | eel BAH-nyoh | Bathroom | Dov'è il bagno? | Where is the bathroom?
l'autobus | LOW-toh-boos | Bus | L'autobus arriva alle otto. | The bus arrives at eight.
il treno | eel TREH-noh | Train | Il treno parte alle dieci. | The train leaves at ten.
l'aereo | lah-EH-reh-oh | Airplane | L'aereo è in ritardo. | The plane is late.
la mappa | lah MAHP-pah | Map | Ho bisogno di una mappa. | I need a map.

## directions | Directions | 🗺️ | A1 | Say where something is and how to get there
a destra | ah DEH-strah | To the right | Giri a destra. | Turn right.
a sinistra | ah see-NEE-strah | To the left | Giri a sinistra. | Turn left.
dritto | DREET-toh | Straight ahead | Vada sempre dritto. | Keep going straight.
vicino | vee-CHEE-noh | Near | La banca è vicino. | The bank is nearby.
lontano | lohn-TAH-noh | Far | La spiaggia è lontana. | The beach is far.
qui | KWEE | Here | Sono qui. | I am here.
lì | LEE | There | Il bagno è lì. | The bathroom is over there.
accanto a | ahk-KAHN-toh ah | Next to | La banca è accanto al negozio. | The bank is next to the shop.
di fronte a | dee FROHN-teh ah | Opposite | L'albergo è di fronte al parco. | The hotel is across from the park.
dietro | DYEH-troh | Behind | Il cane è dietro la casa. | The dog is behind the house.
in | EEN | In | Sono in casa. | I am at home.
davanti a | dah-VAHN-tee ah | In front of | Il bar è davanti alla stazione. | The café is in front of the station.
tra | TRAH | Between | Il negozio è tra la banca e l'albergo. | The shop is between the bank and the hotel.
l'angolo | LAHN-goh-loh | Corner | Il bar è all'angolo. | The café is on the corner.
il nord | eel NOHRD | North | La città è a nord. | The city is in the north.
il sud | eel SOOD | South | Abito al sud. | I live in the south.
dov'è...? | doh-VEH | Where is...? | Dov'è la stazione? | Where is the station?
perso | PEHR-soh | Lost | Sono perso. | I am lost.

## time | Days & Time | 🕒 | A1 | The week, the day and the clock
lunedì | loo-neh-DEE | Monday | Il lunedì lavoro. | On Mondays I work.
martedì | mahr-teh-DEE | Tuesday | Il martedì studio. | On Tuesdays I study.
mercoledì | mehr-koh-leh-DEE | Wednesday | Il mercoledì ho lezione. | On Wednesdays I have class.
giovedì | joh-veh-DEE | Thursday | Il giovedì vado in palestra. | On Thursdays I go to the gym.
venerdì | veh-nehr-DEE | Friday | Il venerdì esco con gli amici. | On Fridays I go out with friends.
sabato | SAH-bah-toh | Saturday | Il sabato mi riposo. | On Saturdays I rest.
domenica | doh-MEH-nee-kah | Sunday | La domenica vedo la famiglia. | On Sundays I see my family.
oggi | OHD-jee | Today | Oggi è lunedì. | Today is Monday.
domani | doh-MAH-nee | Tomorrow | Domani lavoro. | Tomorrow I work.
ieri | YEH-ree | Yesterday | Ieri ha piovuto. | Yesterday it rained.
adesso | ah-DEHS-soh | Now | Adesso sono a casa. | Now I am at home.
il pomeriggio | eel poh-meh-REED-joh | Afternoon | Il pomeriggio lavoro. | In the afternoon I work.
la sera | lah SEH-rah | Evening | La sera leggo. | In the evening I read.
l'ora | LOH-rah | Hour, time | Che ora è? | What time is it?
la settimana | lah seht-tee-MAH-nah | Week | Questa settimana lavoro molto. | This week I work a lot.
il mese | eel MEH-zeh | Month | Il mese prossimo viaggio. | Next month I travel.
l'anno | LAHN-noh | Year | Quest'anno studio italiano. | This year I study Italian.
sempre | SEHM-preh | Always | Faccio sempre colazione alle sette. | I always have breakfast at seven.

## colors | Colours & Describing | 🎨 | A1 | Say what things look like
rosso | ROHS-soh | Red | La mela è rossa. | The apple is red.
blu | BLOO | Blue | Il cielo è blu. | The sky is blue.
verde | VEHR-deh | Green | L'albero è verde. | The tree is green.
giallo | JAHL-loh | Yellow | Il sole è giallo. | The sun is yellow.
nero | NEH-roh | Black | Ho un gatto nero. | I have a black cat.
bianco | BYAHN-koh | White | La casa è bianca. | The house is white.
grande | GRAHN-deh | Big | La città è grande. | The city is big.
piccolo | PEEK-koh-loh | Small | È un cane piccolo. | It is a small dog.
nuovo | NWOH-voh | New | Ho un telefono nuovo. | I have a new phone.
vecchio | VEHK-kyoh | Old | La macchina è vecchia. | The car is old.
bello | BEHL-loh | Beautiful | È una bella spiaggia. | It is a beautiful beach.
buono | BWOH-noh | Good | È un buon libro. | It is a good book.
cattivo | kaht-TEE-voh | Bad | Il tempo è cattivo. | The weather is bad.
caro | KAH-roh | Expensive, dear | L'albergo è caro. | The hotel is expensive.
economico | eh-koh-NOH-mee-koh | Cheap | Il cibo è economico. | The food is cheap.
facile | FAH-chee-leh | Easy | L'esame è facile. | The exam is easy.
difficile | deef-FEE-chee-leh | Difficult | L'italiano è difficile. | Italian is difficult.
carino | kah-REE-noh | Pretty, cute | È una città carina. | It is a pretty town.

## verbs | Everyday Verbs | 🏃 | A1 | The verbs you use all day
essere | EHS-seh-reh | To be | Sono studente. | I am a student.
avere | ah-VEH-reh | To have | Ho due fratelli. | I have two brothers.
andare | ahn-DAH-reh | To go | Vado a scuola. | I go to school.
fare | FAH-reh | To do, to make | Faccio i compiti. | I do my homework.
volere | voh-LEH-reh | To want | Voglio un caffè. | I want a coffee.
potere | poh-TEH-reh | To be able to, can | Puoi aiutarmi? | Can you help me?
parlare | pahr-LAH-reh | To speak | Parlo un po' d'italiano. | I speak a little Italian.
mangiare | mahn-JAH-reh | To eat | Mangio a mezzogiorno. | I eat at noon.
bere | BEH-reh | To drink | Bevo acqua. | I drink water.
abitare | ah-bee-TAH-reh | To live | Abito a Roma. | I live in Rome.
lavorare | lah-voh-RAH-reh | To work | Lavoro in una banca. | I work in a bank.
studiare | stoo-DYAH-reh | To study | Studio italiano. | I study Italian.
comprare | kohm-PRAH-reh | To buy | Compro il pane. | I buy bread.
vedere | veh-DEH-reh | To see | Vedo la televisione. | I watch television.
leggere | LEHD-jeh-reh | To read | Leggo un libro. | I read a book.
scrivere | SKREE-veh-reh | To write | Scrivo un'email. | I write an email.
capire | kah-PEE-reh | To understand | Non capisco. | I don't understand.
prendere | PREHN-deh-reh | To take | Prendo il treno. | I take the train.

## feelings | Feelings & Health | 😊 | A1 | Say how you are and what hurts
contento | kohn-TEHN-toh | Happy | Sono contento. | I am happy.
triste | TREE-steh | Sad | Lei è triste. | She is sad.
stanco | STAHN-koh | Tired | Sono molto stanco. | I am very tired.
malato | mah-LAH-toh | Sick | Mio figlio è malato. | My son is sick.
avere fame | ah-VEH-reh FAH-meh | To be hungry | Ho fame. | I am hungry.
avere sete | ah-VEH-reh SEH-teh | To be thirsty | Ho sete. | I am thirsty.
avere freddo | ah-VEH-reh FREHD-doh | To be cold | Ho freddo. | I am cold.
avere caldo | ah-VEH-reh KAHL-doh | To be hot | Ho caldo. | I am hot.
avere sonno | ah-VEH-reh SOHN-noh | To be sleepy | Ho sonno. | I am sleepy.
avere paura | ah-VEH-reh pah-OO-rah | To be afraid | Ho paura. | I am afraid.
il dolore | eel doh-LOH-reh | Pain | Ho un dolore alla schiena. | I have a pain in my back.
la testa | lah TEH-stah | Head | Mi fa male la testa. | My head hurts.
la pancia | lah PAHN-chah | Stomach, belly | Mi fa male la pancia. | My stomach hurts.
il medico | eel MEH-dee-koh | Doctor | Ho bisogno di un medico. | I need a doctor.
la medicina | lah meh-dee-CHEE-nah | Medicine | Prendo la medicina. | I take the medicine.
la farmacia | lah fahr-mah-CHEE-ah | Pharmacy | La farmacia è vicina. | The pharmacy is close.
l'aiuto | lah-YOO-toh | Help | Ho bisogno di aiuto. | I need help.
sano | SAH-noh | Healthy | Sono sano. | I am healthy.

## shopping | Shopping & Money | 🛍️ | A1 | Ask for things and pay for them
i soldi | ee SOHL-dee | Money | Non ho soldi. | I don't have money.
il prezzo | eel PREHT-tsoh | Price | Qual è il prezzo? | What is the price?
quanto costa? | KWAHN-toh KOH-stah | How much does it cost? | Quanto costa questa camicia? | How much does this shirt cost?
comprare | kohm-PRAH-reh | To buy | Voglio comprare un regalo. | I want to buy a gift.
pagare | pah-GAH-reh | To pay | Pago con la carta. | I pay by card.
la carta | lah KAHR-tah | Card | Accettate carte? | Do you accept cards?
i contanti | ee kohn-TAHN-tee | Cash | Pago in contanti. | I pay in cash.
economico | eh-koh-NOH-mee-koh | Cheap | È molto economico. | It is very cheap.
caro | KAH-roh | Expensive | È molto caro. | It is very expensive.
la camicia | lah kah-MEE-chah | Shirt | La camicia è blu. | The shirt is blue.
le scarpe | leh SKAHR-peh | Shoes | Ho bisogno di scarpe nuove. | I need new shoes.
i vestiti | ee veh-STEE-tee | Clothes | Compro dei vestiti. | I buy clothes.
la borsa | lah BOHR-sah | Bag | La mia borsa è nera. | My bag is black.
la taglia | lah TAH-lyah | Size | Che taglia porti? | What size do you wear?
il regalo | eel reh-GAH-loh | Gift | È un regalo per mia madre. | It is a gift for my mother.
il mercato | eel mehr-KAH-toh | Market | Vado al mercato. | I go to the market.
lo sconto | loh SKOHN-toh | Discount | Oggi c'è uno sconto. | There is a discount today.
il resto | eel REH-stoh | Change | Ha il resto? | Do you have change?

## work | Work & School | 💼 | A1 | Jobs, classes and the office
il lavoro | eel lah-VOH-roh | Job, work | Ho un nuovo lavoro. | I have a new job.
l'ufficio | loof-FEE-choh | Office | Lavoro in un ufficio. | I work in an office.
il capo | eel KAH-poh | Boss | Il mio capo è gentile. | My boss is kind.
il collega | eel kohl-LEH-gah | Colleague | Il mio collega mi aiuta. | My colleague helps me.
la riunione | lah ree-oo-NYOH-neh | Meeting | La riunione è alle dieci. | The meeting is at ten.
il professore | eel proh-fehs-SOH-reh | Teacher (male) | Il professore è simpatico. | The teacher is friendly.
la professoressa | lah proh-fehs-soh-REHS-sah | Teacher (female) | La professoressa parla italiano. | The teacher speaks Italian.
lo studente | loh stoo-DEHN-teh | Student (male) | Sono studente. | I am a student.
la studentessa | lah stoo-dehn-TEHS-sah | Student (female) | Lei è studentessa. | She is a student.
la lezione | lah leht-TSYOH-neh | Class | La lezione inizia alle otto. | The class starts at eight.
il libro | eel LEE-broh | Book | Leggo un libro. | I read a book.
il quaderno | eel kwah-DEHR-noh | Notebook | Scrivo nel quaderno. | I write in my notebook.
i compiti | ee KOHM-pee-tee | Homework | Ho molti compiti. | I have a lot of homework.
l'esame | leh-ZAH-meh | Exam | L'esame è domani. | The exam is tomorrow.
il computer | eel kohm-PYOO-tehr | Computer | Lavoro con il computer. | I work with the computer.
l'email | lee-MAYL | Email | Scrivo un'email. | I write an email.
l'ingegnere | leen-jeh-NYEH-reh | Engineer | Mio padre è ingegnere. | My father is an engineer.
il cuoco | eel KWOH-koh | Cook, chef | Lui è cuoco. | He is a chef.

## home | Home & Things | 🏠 | A1 | Rooms, furniture and everyday objects
la cucina | lah koo-CHEE-nah | Kitchen | La cucina è piccola. | The kitchen is small.
il soggiorno | eel sohd-JOR-noh | Living room | Guardo la tv in soggiorno. | I watch TV in the living room.
la camera da letto | lah KAH-meh-rah dah LEHT-toh | Bedroom | La mia camera da letto è blu. | My bedroom is blue.
il bagno | eel BAH-nyoh | Bathroom | Il bagno è di sopra. | The bathroom is upstairs.
la porta | lah POHR-tah | Door | Apro la porta. | I open the door.
la finestra | lah fee-NEH-strah | Window | La finestra è aperta. | The window is open.
il tavolo | eel TAH-voh-loh | Table | Il libro è sul tavolo. | The book is on the table.
la sedia | lah SEH-dyah | Chair | Ci sono quattro sedie. | There are four chairs.
il letto | eel LEHT-toh | Bed | Il letto è grande. | The bed is big.
la televisione | lah teh-leh-vee-ZYOH-neh | Television | Guardo la televisione. | I watch television.
il telefono | eel teh-LEH-foh-noh | Telephone | Il mio telefono è nuovo. | My phone is new.
la chiave | lah KYAH-veh | Key | Non trovo la mia chiave. | I can't find my key.
la luce | lah LOO-cheh | Light | Accendo la luce. | I turn on the light.
il giardino | eel jahr-DEE-noh | Garden | Il giardino è bello. | The garden is pretty.
il cane | eel KAH-neh | Dog | Ho un cane. | I have a dog.
il gatto | eel GAHT-toh | Cat | Il gatto dorme. | The cat sleeps.
la macchina | lah MAHK-kee-nah | Car | La mia macchina è rossa. | My car is red.
l'appartamento | lahp-pahr-tah-MEHN-toh | Apartment | Abito in un appartamento. | I live in an apartment.
`)
