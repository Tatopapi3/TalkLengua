import { parseDialogues } from '../practiceParser'

// Latin American Spanish dialogues. Each block: @dialogue header, lines (speaker | Spanish | respelling | English),
// @glossary (every word that appears), @questions (prompt | right answer | wrong answers...).

export const spanishDialogues = parseDialogues('es', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet at a party
Ana | ¡Hola! ¿Cómo estás? | OH-lah! KOH-moh ehs-TAHS | Hi! How are you?
Pedro | Bien, gracias. Me llamo Pedro. | BYEN, GRAH-syahs. meh YAH-moh PEH-droh | Fine, thanks. My name is Pedro.
Ana | Mucho gusto, Pedro. Yo soy Ana. | MOO-choh GOOS-toh, PEH-droh. yoh soy AH-nah | Nice to meet you, Pedro. I'm Ana.
Pedro | ¿Eres de México? | EH-rehs deh MEH-khee-koh | Are you from Mexico?
Ana | Sí, soy de Puebla. ¿Y tú? | SEE, soy deh PWEH-blah. ee TOO | Yes, I'm from Puebla. And you?
Pedro | Yo soy de Lima. | yoh soy deh LEE-mah | I'm from Lima.
@glossary
hola = hello
cómo = how
estás = you are (estar)
bien = well, fine
gracias = thank you
me = me, myself
llamo = I call (me llamo = my name is)
pedro = Pedro
mucho = much, very
gusto = pleasure ("mucho gusto" = nice to meet you)
yo = I
soy = I am (ser)
ana = Ana
eres = you are (ser)
de = from, of
méxico = Mexico
sí = yes
puebla = Puebla, a city in Mexico
y = and
tú = you (informal)
lima = Lima, the capital of Peru
@questions
Where is Ana from? | Puebla | Lima | Bogotá | Madrid
Where is Pedro from? | Lima | Puebla | Quito | Santiago
What does Pedro ask Ana? | If she is from Mexico | If she is a student | Where she lives | How old she is

@dialogue cafe | At the Café | ☕ | A1 | A customer orders a drink and a snack
Mesero | Buenas tardes. ¿Qué desea? | BWEH-nahs TAHR-dehs. keh deh-SEH-ah | Good afternoon. What would you like?
Cliente | Un café con leche, por favor. | oon kah-FEH kohn LEH-cheh, pohr fah-BOHR | A coffee with milk, please.
Mesero | ¿Algo más? | AHL-goh MAHS | Anything else?
Cliente | Sí, un pan con queso. | SEE, oon PAHN kohn KEH-soh | Yes, a bread roll with cheese.
Mesero | Muy bien. Son cinco pesos. | MOO-ee BYEN. sohn SEEN-koh PEH-sohs | Very good. That's five pesos.
Cliente | Aquí tiene. Gracias. | ah-KEE TYEH-neh. GRAH-syahs | Here you are. Thank you.
@glossary
buenas = good (feminine plural)
tardes = afternoons
qué = what
desea = you would like (formal)
un = a, one (masculine)
café = coffee
con = with
leche = milk
por = for
favor = favour ("por favor" = please)
algo = something
más = more
sí = yes
pan = bread
queso = cheese
muy = very
bien = well, fine
son = they are, it is (plural of ser)
cinco = five
pesos = pesos (money)
aquí = here
tiene = he, she or you (formal) has
gracias = thank you
@questions
What does the customer order to drink? | Coffee with milk | Tea | Orange juice | Water
How much is it? | Five pesos | Ten pesos | Fifteen pesos | Twenty pesos
What else does the customer order? | Bread with cheese | A salad | Soup | Eggs

@dialogue directions | Asking for Directions | 🗺️ | A1 | A tourist asks how to get to the station
Turista | Perdón, ¿dónde está la estación? | pehr-DOHN, DOHN-deh ehs-TAH lah ehs-tah-SYOHN | Excuse me, where is the station?
Persona | Está cerca. Siga recto. | ehs-TAH SEHR-kah. SEE-gah RREHK-toh | It's close. Keep going straight.
Turista | ¿Y después? | ee dehs-PWEHS | And then?
Persona | Gire a la izquierda en la esquina. | KHEE-reh ah lah ees-KYEHR-dah ehn lah ehs-KEE-nah | Turn left at the corner.
Turista | ¿Está lejos? | ehs-TAH LEH-khohs | Is it far?
Persona | No, está a dos cuadras. | noh, ehs-TAH ah dohs KWAH-drahs | No, it's two blocks away.
@glossary
perdón = sorry, excuse me
dónde = where
está = is (estar)
la = the (feminine); also "it" before a verb (la quiero = I want it)
estación = station
cerca = near
siga = keep going (formal command)
recto = straight
y = and
después = then, afterwards
gire = turn (formal command)
a = to, at
izquierda = left
en = in, at, on
esquina = corner
lejos = far
no = no, not
dos = two
cuadras = blocks
@questions
What is the tourist looking for? | The station | The bank | The hotel | The market
Where does the person say to turn left? | At the corner | At the bank | At the park | At the hotel
How far away is it? | Two blocks | Ten blocks | One block | Five blocks

@dialogue shop | Buying a Shirt | 🛍️ | A1 | A customer asks about a shirt in a shop
Cliente | Buenos días. ¿Cuánto cuesta esta camisa? | BWEH-nohs DEE-ahs. KWAHN-toh KWEHS-tah EHS-tah kah-MEE-sah | Good morning. How much does this shirt cost?
Vendedora | Cuesta cincuenta pesos. | KWEHS-tah seen-KWEHN-tah PEH-sohs | It costs fifty pesos.
Cliente | Es un poco cara. ¿Tiene otra? | ehs oon POH-koh KAH-rah. TYEH-neh OH-trah | It's a little expensive. Do you have another one?
Vendedora | Sí, esta azul cuesta treinta pesos. | SEE, EHS-tah ah-SOOL KWEHS-tah TRAYN-tah PEH-sohs | Yes, this blue one costs thirty pesos.
Cliente | Me gusta. La quiero. | meh GOOS-tah. lah KYEH-roh | I like it. I want it.
Vendedora | Muy bien. ¿Paga con tarjeta? | MOO-ee BYEN. PAH-gah kohn tahr-KHEH-tah | Very good. Do you pay by card?
@glossary
buenos = good (masculine plural)
días = days
cuánto = how much
cuesta = it costs
esta = this (feminine)
camisa = shirt
cincuenta = fifty
pesos = pesos (money)
es = is (ser)
un = a, one (masculine)
poco = a little
cara = expensive (feminine)
tiene = he, she or you (formal) has
otra = another one (feminine)
sí = yes
azul = blue
treinta = thirty
me = me, myself
gusta = is pleasing ("me gusta" = I like it)
la = the (feminine); also "it" before a verb (la quiero = I want it)
quiero = I want
muy = very
bien = well, fine
paga = you pay (formal)
con = with
tarjeta = card
@questions
How much does the first shirt cost? | Fifty pesos | Thirty pesos | Twenty pesos | One hundred pesos
What colour is the cheaper shirt? | Blue | Red | White | Black
How is the customer asked to pay? | By card | In cash | With a check | By phone

@dialogue family | Talking About Family | 👨‍👩‍👧 | A1 | Two classmates talk about their families
Luis | ¿Tienes hermanos? | TYEH-nehs ehr-MAH-nohs | Do you have siblings?
Marta | Sí, tengo un hermano y una hermana. | SEE, TEHN-goh oon ehr-MAH-noh ee OO-nah ehr-MAH-nah | Yes, I have a brother and a sister.
Luis | ¿Cuántos años tienen? | KWAHN-tohs AH-nyohs TYEH-nehn | How old are they?
Marta | Mi hermano tiene veinte años y mi hermana tiene quince. | mee ehr-MAH-noh TYEH-neh BAYN-teh AH-nyohs ee mee ehr-MAH-nah TYEH-neh KEEN-seh | My brother is twenty years old and my sister is fifteen.
Luis | Yo soy hijo único. | yoh soy EE-khoh OO-nee-koh | I am an only child.
Marta | ¡Qué interesante! | keh een-teh-reh-SAHN-teh | How interesting!
@glossary
tienes = you have
hermanos = siblings, brothers
sí = yes
tengo = I have
un = a, one (masculine)
hermano = brother
y = and
una = a, one (feminine)
hermana = sister
cuántos = how many
años = years
tienen = they have
mi = my
tiene = he, she or you (formal) has
veinte = twenty
quince = fifteen
yo = I
soy = I am (ser)
hijo = son
único = only, unique
qué = what
interesante = interesting
@questions
How many siblings does Marta have? | Two | One | Three | None
How old is Marta's sister? | Fifteen | Twenty | Ten | Twelve
What does Luis say about himself? | He is an only child | He has two brothers | He has a sister | He is twenty

@dialogue plans | Making Plans | 📅 | A1 | Two friends decide what to do on Saturday
Sofía | ¿Qué haces el sábado? | keh AH-sehs ehl SAH-bah-doh | What are you doing on Saturday?
Diego | No tengo planes. ¿Y tú? | noh TEHN-goh PLAH-nehs. ee TOO | I don't have plans. And you?
Sofía | Voy a ir al cine. ¿Quieres venir? | boy ah eer ahl SEE-neh. KYEH-rehs beh-NEER | I'm going to go to the movies. Do you want to come?
Diego | Sí, claro. ¿A qué hora es? | SEE, KLAH-roh. ah keh OH-rah EHS | Yes, of course. What time is it?
Sofía | A las ocho de la noche. | ah lahs OH-choh deh lah NOH-cheh | At eight in the evening.
Diego | Perfecto. Nos vemos allí. | pehr-FEHK-toh. nohs BEH-mohs ah-YEE | Perfect. See you there.
@glossary
qué = what
haces = you do
el = the (masculine)
sábado = Saturday
no = no, not
tengo = I have
planes = plans
y = and
tú = you (informal)
voy = I go (ir)
a = to, at
ir = to go
al = to the
cine = cinema, movies
quieres = you want
venir = to come
sí = yes
claro = of course
hora = hour, time
es = is (ser)
las = the (feminine plural)
ocho = eight
de = from, of
la = the (feminine); also "it" before a verb (la quiero = I want it)
noche = night, evening
perfecto = perfect
nos = us (nos vemos = see you)
vemos = we see
allí = there
@questions
What is Sofía going to do on Saturday? | Go to the movies | Go to the beach | Study | Work
What time is the plan? | Eight in the evening | Six in the morning | Noon | Ten at night
What does Diego say about his plans? | He has no plans | He is busy | He is going to work | He is sick
`)
