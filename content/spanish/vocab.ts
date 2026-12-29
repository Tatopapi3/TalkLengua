import { parseDecks } from '../practiceParser'

// Latin American Spanish vocabulary decks. One card per line: target | respelling | English | example | example in English.
// Respelling: syllables joined by hyphens, STRESSED syllable in CAPITALS. b and v are both "b", j (and g before e/i) = "kh",
// ll and y = "y", ñ = "ny", z and c before e/i = "s" (Latin American seseo), h is silent, rr is rolled.
// Verbs are listed in the infinitive; the examples show them conjugated.

export const spanishDecks = parseDecks('es', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you use every day
hola | OH-lah | Hello | ¡Hola! ¿Cómo estás? | Hello! How are you?
buenos días | BWEH-nohs DEE-ahs | Good morning | Buenos días, señora. | Good morning, ma'am.
buenas tardes | BWEH-nahs TAHR-dehs | Good afternoon | Buenas tardes a todos. | Good afternoon, everyone.
buenas noches | BWEH-nahs NOH-chehs | Good evening, good night | Buenas noches, hasta mañana. | Good night, see you tomorrow.
¿cómo estás? | KOH-moh ehs-TAHS | How are you? | Hola, ¿cómo estás? | Hi, how are you?
bien | BYEN | Well, fine | Estoy bien, gracias. | I'm fine, thank you.
gracias | GRAH-syahs | Thank you | Muchas gracias por todo. | Thank you very much for everything.
de nada | deh NAH-dah | You're welcome | De nada, fue un placer. | You're welcome, it was a pleasure.
por favor | pohr fah-BOHR | Please | Un café, por favor. | A coffee, please.
perdón | pehr-DOHN | Sorry, excuse me | Perdón, no entendí. | Sorry, I didn't understand.
con permiso | kohn pehr-MEE-soh | Excuse me (to pass by) | Con permiso, voy a pasar. | Excuse me, I am going to pass.
adiós | ah-DYOHS | Goodbye | Adiós, hasta pronto. | Goodbye, see you soon.
hasta luego | AHS-tah LWEH-goh | See you later | Hasta luego, amigos. | See you later, friends.
hasta mañana | AHS-tah mah-NYAH-nah | See you tomorrow | Adiós, hasta mañana. | Goodbye, see you tomorrow.
mucho gusto | MOO-choh GOOS-toh | Nice to meet you | Mucho gusto, Ana. | Nice to meet you, Ana.
sí | SEE | Yes | Sí, claro. | Yes, of course.
no | NOH | No | No, gracias. | No, thank you.
me llamo | meh YAH-moh | My name is | Me llamo Carlos. | My name is Carlos.
¿cómo te llamas? | KOH-moh teh YAH-mahs | What is your name? | Hola, ¿cómo te llamas? | Hi, what is your name?

## numbers | Numbers | 🔢 | A1 | Count from zero to a hundred for prices, ages and phone numbers
cero | SEH-roh | Zero | El marcador está cero a cero. | The score is zero to zero.
uno | OO-noh | One | Tengo un hermano. | I have one brother.
dos | DOHS | Two | Tengo dos gatos. | I have two cats.
tres | TREHS | Three | Son las tres. | It is three o'clock.
cuatro | KWAH-troh | Four | Somos cuatro personas. | There are four of us.
cinco | SEEN-koh | Five | Tengo cinco pesos. | I have five pesos.
seis | SEHS | Six | Me despierto a las seis. | I wake up at six.
siete | SYEH-teh | Seven | Ella tiene siete años. | She is seven years old.
ocho | OH-choh | Eight | El partido es a las ocho. | The game is at eight.
nueve | NWEH-beh | Nine | La clase termina a las nueve. | The class ends at nine.
diez | DYEHS | Ten | Son diez pesos. | It is ten pesos.
once | OHN-seh | Eleven | Vivo en el apartamento once. | I live in apartment eleven.
doce | DOH-seh | Twelve | Tengo doce libros. | I have twelve books.
quince | KEEN-seh | Fifteen | La clase tiene quince alumnos. | The class has fifteen students.
veinte | BAYN-teh | Twenty | Tengo veinte años. | I am twenty years old.
treinta | TRAYN-tah | Thirty | Él tiene treinta años. | He is thirty years old.
cuarenta | kwah-REHN-tah | Forty | Mi padre tiene cuarenta años. | My father is forty years old.
cincuenta | seen-KWEHN-tah | Fifty | La camisa cuesta cincuenta pesos. | The shirt costs fifty pesos.
cien | SYEHN | One hundred | Esto cuesta cien pesos. | This costs one hundred pesos.
mil | MEEL | One thousand | El teléfono cuesta mil pesos. | The phone costs one thousand pesos.

## family | Family & People | 👨‍👩‍👧 | A1 | The people closest to you
familia | fah-MEE-lyah | Family | Mi familia es grande. | My family is big.
padre | PAH-dreh | Father | Mi padre trabaja en un banco. | My father works at a bank.
madre | MAH-dreh | Mother | Mi madre cocina muy bien. | My mother cooks very well.
padres | PAH-drehs | Parents | Mis padres viven en Lima. | My parents live in Lima.
hermano | ehr-MAH-noh | Brother | Tengo un hermano menor. | I have a younger brother.
hermana | ehr-MAH-nah | Sister | Mi hermana es médica. | My sister is a doctor.
hijo | EE-khoh | Son | Tienen un hijo. | They have a son.
hija | EE-khah | Daughter | Mi hija tiene cinco años. | My daughter is five years old.
abuelo | ah-BWEH-loh | Grandfather | Mi abuelo vive en Cuba. | My grandfather lives in Cuba.
abuela | ah-BWEH-lah | Grandmother | Mi abuela cocina muy bien. | My grandmother cooks very well.
tío | TEE-oh | Uncle | Mi tío vive en Chile. | My uncle lives in Chile.
tía | TEE-ah | Aunt | Mi tía es profesora. | My aunt is a teacher.
primo | PREE-moh | Cousin (male) | Mi primo estudia medicina. | My cousin studies medicine.
prima | PREE-mah | Cousin (female) | Mi prima tiene un perro. | My cousin has a dog.
esposo | ehs-POH-soh | Husband | Su esposo es ingeniero. | Her husband is an engineer.
esposa | ehs-POH-sah | Wife | Mi esposa es de Perú. | My wife is from Peru.
amigo | ah-MEE-goh | Friend (male) | Él es mi mejor amigo. | He is my best friend.
amiga | ah-MEE-gah | Friend (female) | Ella es mi amiga. | She is my friend.
niño | NEE-nyoh | Boy, child | El niño juega en el parque. | The boy plays in the park.
niña | NEE-nyah | Girl | La niña lee un libro. | The girl reads a book.

## food | Food & Drink | 🍽️ | A1 | What to order and what to eat
agua | AH-gwah | Water | Quiero un vaso de agua. | I want a glass of water.
café | kah-FEH | Coffee | Un café con leche, por favor. | A coffee with milk, please.
té | TEH | Tea | Prefiero el té. | I prefer tea.
leche | LEH-cheh | Milk | La leche está fría. | The milk is cold.
jugo | KHOO-goh | Juice | Quiero un jugo de naranja. | I want an orange juice.
pan | PAHN | Bread | Como pan con mantequilla. | I eat bread with butter.
arroz | ah-RROHS | Rice | El arroz está rico. | The rice is tasty.
carne | KAHR-neh | Meat | No como carne. | I don't eat meat.
pollo | POH-yoh | Chicken | El pollo con arroz es mi plato favorito. | Chicken with rice is my favourite dish.
pescado | pehs-KAH-doh | Fish | Hoy comemos pescado. | Today we eat fish.
huevo | WEH-boh | Egg | Desayuno un huevo. | I have an egg for breakfast.
queso | KEH-soh | Cheese | Me gusta el queso. | I like cheese.
fruta | FROO-tah | Fruit | Como fruta todos los días. | I eat fruit every day.
manzana | mahn-SAH-nah | Apple | La manzana es roja. | The apple is red.
sopa | SOH-pah | Soup | La sopa está caliente. | The soup is hot.
ensalada | ehn-sah-LAH-dah | Salad | Quiero una ensalada. | I want a salad.
desayuno | deh-sah-YOO-noh | Breakfast | El desayuno es a las siete. | Breakfast is at seven.
almuerzo | ahl-MWEHR-soh | Lunch | Almuerzo a las doce. | I have lunch at twelve.
cena | SEH-nah | Dinner | La cena está lista. | Dinner is ready.
la cuenta | lah KWEHN-tah | The bill | La cuenta, por favor. | The bill, please.

## places | Places & Travel | 🧭 | A1 | Get around town and ask where things are
casa | KAH-sah | House, home | Mi casa es grande. | My house is big.
ciudad | syoo-DAHD | City | La ciudad es bonita. | The city is pretty.
calle | KAH-yeh | Street | La calle es larga. | The street is long.
escuela | ehs-KWEH-lah | School | Voy a la escuela. | I go to school.
tienda | TYEHN-dah | Shop | La tienda abre a las nueve. | The shop opens at nine.
restaurante | rrehs-tow-RAHN-teh | Restaurant | Cenamos en un restaurante. | We have dinner at a restaurant.
banco | BAHN-koh | Bank | El banco está cerca. | The bank is close.
hospital | ohs-pee-TAHL | Hospital | El hospital está lejos. | The hospital is far.
aeropuerto | ah-eh-roh-PWEHR-toh | Airport | Voy al aeropuerto. | I am going to the airport.
estación | ehs-tah-SYOHN | Station | ¿Dónde está la estación? | Where is the station?
hotel | oh-TEHL | Hotel | El hotel es nuevo. | The hotel is new.
playa | PLAH-yah | Beach | Me gusta la playa. | I like the beach.
parque | PAHR-keh | Park | Caminamos por el parque. | We walk through the park.
baño | BAH-nyoh | Bathroom | ¿Dónde está el baño? | Where is the bathroom?
autobús | ow-toh-BOOS | Bus | El autobús llega a las ocho. | The bus arrives at eight.
tren | TREHN | Train | El tren sale a las diez. | The train leaves at ten.
avión | ah-BYOHN | Airplane | El avión llega tarde. | The plane arrives late.
mapa | MAH-pah | Map | Necesito un mapa. | I need a map.

## directions | Directions | 🗺️ | A1 | Say where something is and how to get there
derecha | deh-REH-chah | Right | Gire a la derecha. | Turn right.
izquierda | ees-KYEHR-dah | Left | Gire a la izquierda. | Turn left.
recto | RREHK-toh | Straight | Siga recto. | Keep going straight.
cerca | SEHR-kah | Near | El banco está cerca. | The bank is near.
lejos | LEH-khohs | Far | La playa está lejos. | The beach is far.
aquí | ah-KEE | Here | Estoy aquí. | I am here.
allí | ah-YEE | There | El baño está allí. | The bathroom is over there.
al lado de | ahl LAH-doh deh | Next to | El banco está al lado de la tienda. | The bank is next to the shop.
enfrente de | ehn-FREHN-teh deh | In front of, opposite | El hotel está enfrente del parque. | The hotel is across from the park.
detrás de | deh-TRAHS deh | Behind | El perro está detrás de la casa. | The dog is behind the house.
en | EHN | In, on, at | Estoy en casa. | I am at home.
entre | EHN-treh | Between | La tienda está entre el banco y el hotel. | The shop is between the bank and the hotel.
esquina | ehs-KEE-nah | Corner | El café está en la esquina. | The café is on the corner.
cuadra | KWAH-drah | Block | Camine dos cuadras. | Walk two blocks.
norte | NOHR-teh | North | La ciudad está al norte. | The city is to the north.
sur | SOOR | South | Vivo en el sur. | I live in the south.
¿dónde está...? | DOHN-deh ehs-TAH | Where is...? | ¿Dónde está la estación? | Where is the station?
perdido | pehr-DEE-doh | Lost | Estoy perdido. | I am lost.

## time | Days & Time | 🕒 | A1 | The week, the day and the clock
lunes | LOO-nehs | Monday | El lunes trabajo. | On Monday I work.
martes | MAHR-tehs | Tuesday | El martes estudio. | On Tuesday I study.
miércoles | MYEHR-koh-lehs | Wednesday | El miércoles tengo clase. | On Wednesday I have class.
jueves | KHWEH-behs | Thursday | El jueves voy al gimnasio. | On Thursday I go to the gym.
viernes | BYEHR-nehs | Friday | El viernes salgo con amigos. | On Friday I go out with friends.
sábado | SAH-bah-doh | Saturday | El sábado descanso. | On Saturday I rest.
domingo | doh-MEEN-goh | Sunday | El domingo visito a mi familia. | On Sunday I visit my family.
hoy | OY | Today | Hoy es lunes. | Today is Monday.
mañana | mah-NYAH-nah | Tomorrow; morning | Mañana trabajo. | Tomorrow I work.
ayer | ah-YEHR | Yesterday | Ayer llovió. | Yesterday it rained.
ahora | ah-OH-rah | Now | Ahora estoy en casa. | Now I am at home.
tarde | TAHR-deh | Afternoon; late | Llego tarde. | I arrive late.
noche | NOH-cheh | Night | Por la noche leo. | At night I read.
hora | OH-rah | Hour, time | ¿Qué hora es? | What time is it?
semana | seh-MAH-nah | Week | Esta semana trabajo mucho. | This week I work a lot.
mes | MEHS | Month | El mes que viene viajo. | Next month I travel.
año | AH-nyoh | Year | Este año estudio español. | This year I study Spanish.
siempre | SYEHM-preh | Always | Siempre desayuno a las siete. | I always have breakfast at seven.

## colors | Colours & Describing | 🎨 | A1 | Say what things look like
rojo | RROH-khoh | Red | La manzana es roja. | The apple is red.
azul | ah-SOOL | Blue | El cielo es azul. | The sky is blue.
verde | BEHR-deh | Green | El árbol es verde. | The tree is green.
amarillo | ah-mah-REE-yoh | Yellow | El sol es amarillo. | The sun is yellow.
negro | NEH-groh | Black | Tengo un gato negro. | I have a black cat.
blanco | BLAHN-koh | White | La casa es blanca. | The house is white.
grande | GRAHN-deh | Big | La ciudad es grande. | The city is big.
pequeño | peh-KEH-nyoh | Small | Es un perro pequeño. | It is a small dog.
nuevo | NWEH-boh | New | Tengo un teléfono nuevo. | I have a new phone.
viejo | BYEH-khoh | Old | El carro es viejo. | The car is old.
bonito | boh-NEE-toh | Pretty | Es una playa bonita. | It is a pretty beach.
bueno | BWEH-noh | Good | Es un libro bueno. | It is a good book.
malo | MAH-loh | Bad | El tiempo es malo. | The weather is bad.
caro | KAH-roh | Expensive | El hotel es caro. | The hotel is expensive.
barato | bah-RAH-toh | Cheap | La comida es barata. | The food is cheap.
fácil | FAH-seel | Easy | El examen es fácil. | The exam is easy.
difícil | dee-FEE-seel | Difficult | El español es difícil. | Spanish is difficult.
alto | AHL-toh | Tall | Mi hermano es alto. | My brother is tall.

## verbs | Everyday Verbs | 🏃 | A1 | The verbs you use all day
ser | SEHR | To be (identity) | Soy estudiante. | I am a student.
estar | ehs-TAHR | To be (location, state) | Estoy en casa. | I am at home.
tener | teh-NEHR | To have | Tengo dos hermanos. | I have two siblings.
hacer | ah-SEHR | To do, to make | Hago la tarea. | I do the homework.
ir | EER | To go | Voy a la escuela. | I go to school.
querer | keh-REHR | To want | Quiero un café. | I want a coffee.
poder | poh-DEHR | To be able to, can | ¿Puedes ayudarme? | Can you help me?
hablar | ah-BLAHR | To speak | Hablo un poco de español. | I speak a little Spanish.
comer | koh-MEHR | To eat | Como a las doce. | I eat at twelve.
beber | beh-BEHR | To drink | Bebo agua. | I drink water.
vivir | bee-BEER | To live | Vivo en Bogotá. | I live in Bogotá.
trabajar | trah-bah-KHAHR | To work | Trabajo en un banco. | I work at a bank.
estudiar | ehs-too-DYAHR | To study | Estudio español. | I study Spanish.
comprar | kohm-PRAHR | To buy | Compro pan. | I buy bread.
ver | BEHR | To see, to watch | Veo la televisión. | I watch television.
leer | leh-EHR | To read | Leo un libro. | I read a book.
escribir | ehs-kree-BEER | To write | Escribo un correo. | I write an email.
necesitar | neh-seh-see-TAHR | To need | Necesito ayuda. | I need help.

## feelings | Feelings & Health | 😊 | A1 | Say how you are and what hurts
contento | kohn-TEHN-toh | Happy | Estoy contento. | I am happy.
triste | TREES-teh | Sad | Ella está triste. | She is sad.
cansado | kahn-SAH-doh | Tired | Estoy muy cansado. | I am very tired.
enfermo | ehn-FEHR-moh | Sick | Mi hijo está enfermo. | My son is sick.
hambre | AHM-breh | Hunger | Tengo hambre. | I am hungry.
sed | SEHD | Thirst | Tengo sed. | I am thirsty.
frío | FREE-oh | Cold | Tengo frío. | I am cold.
calor | kah-LOHR | Heat | Tengo calor. | I am hot.
sueño | SWEH-nyoh | Sleepiness | Tengo sueño. | I am sleepy.
miedo | MYEH-doh | Fear | Tengo miedo. | I am afraid.
dolor | doh-LOHR | Pain | Tengo dolor de cabeza. | I have a headache.
cabeza | kah-BEH-sah | Head | Me duele la cabeza. | My head hurts.
estómago | ehs-TOH-mah-goh | Stomach | Me duele el estómago. | My stomach hurts.
médico | MEH-dee-koh | Doctor | Necesito un médico. | I need a doctor.
medicina | meh-dee-SEE-nah | Medicine | Tomo la medicina. | I take the medicine.
farmacia | fahr-MAH-syah | Pharmacy | La farmacia está cerca. | The pharmacy is near.
ayuda | ah-YOO-dah | Help | Necesito ayuda. | I need help.
bien | BYEN | Well | Me siento bien. | I feel well.

## shopping | Shopping & Money | 🛍️ | A1 | Ask for things and pay for them
dinero | dee-NEH-roh | Money | No tengo dinero. | I don't have money.
precio | PREH-syoh | Price | ¿Cuál es el precio? | What is the price?
¿cuánto cuesta? | KWAHN-toh KWEHS-tah | How much does it cost? | ¿Cuánto cuesta esta camisa? | How much does this shirt cost?
comprar | kohm-PRAHR | To buy | Quiero comprar un regalo. | I want to buy a gift.
pagar | pah-GAHR | To pay | Voy a pagar con tarjeta. | I am going to pay by card.
tarjeta | tahr-KHEH-tah | Card | ¿Aceptan tarjeta? | Do you accept cards?
efectivo | eh-fehk-TEE-boh | Cash | Pago en efectivo. | I pay in cash.
barato | bah-RAH-toh | Cheap | Es muy barato. | It is very cheap.
caro | KAH-roh | Expensive | Es muy caro. | It is very expensive.
camisa | kah-MEE-sah | Shirt | La camisa es azul. | The shirt is blue.
zapatos | sah-PAH-tohs | Shoes | Necesito zapatos nuevos. | I need new shoes.
ropa | RROH-pah | Clothes | Compro ropa. | I buy clothes.
bolsa | BOHL-sah | Bag | Mi bolsa es negra. | My bag is black.
talla | TAH-yah | Size | ¿Qué talla usas? | What size do you wear?
regalo | rreh-GAH-loh | Gift | Es un regalo para mi madre. | It is a gift for my mother.
mercado | mehr-KAH-doh | Market | Voy al mercado. | I go to the market.
descuento | dehs-KWEHN-toh | Discount | Hay un descuento hoy. | There is a discount today.
cambio | KAHM-byoh | Change | ¿Tiene cambio? | Do you have change?

## work | Work & School | 💼 | A1 | Jobs, classes and the office
trabajo | trah-BAH-khoh | Job, work | Tengo un trabajo nuevo. | I have a new job.
oficina | oh-fee-SEE-nah | Office | Trabajo en una oficina. | I work in an office.
jefe | KHEH-feh | Boss | Mi jefe es amable. | My boss is kind.
compañero | kohm-pah-NYEH-roh | Colleague | Mi compañero me ayuda. | My colleague helps me.
reunión | rreh-oo-NYOHN | Meeting | La reunión es a las diez. | The meeting is at ten.
profesor | proh-feh-SOHR | Teacher (male) | El profesor es simpático. | The teacher is friendly.
profesora | proh-feh-SOH-rah | Teacher (female) | La profesora habla español. | The teacher speaks Spanish.
estudiante | ehs-too-DYAHN-teh | Student | Soy estudiante. | I am a student.
clase | KLAH-seh | Class | La clase empieza a las ocho. | The class starts at eight.
libro | LEE-broh | Book | Leo un libro. | I read a book.
cuaderno | kwah-DEHR-noh | Notebook | Escribo en mi cuaderno. | I write in my notebook.
tarea | tah-REH-ah | Homework, task | Tengo mucha tarea. | I have a lot of homework.
examen | ehk-SAH-mehn | Exam | El examen es mañana. | The exam is tomorrow.
computadora | kohm-poo-tah-DOH-rah | Computer | Trabajo con la computadora. | I work with the computer.
correo | koh-RREH-oh | Email, mail | Escribo un correo. | I write an email.
médico | MEH-dee-koh | Doctor | Mi hermana es médica. | My sister is a doctor.
ingeniero | een-khen-YEH-roh | Engineer | Mi padre es ingeniero. | My father is an engineer.
cocinero | koh-see-NEH-roh | Cook, chef | Él es cocinero. | He is a chef.

## home | Home & Things | 🏠 | A1 | Rooms, furniture and everyday objects
cocina | koh-SEE-nah | Kitchen | La cocina es pequeña. | The kitchen is small.
sala | SAH-lah | Living room | Veo la tele en la sala. | I watch TV in the living room.
dormitorio | dohr-mee-TOH-ryoh | Bedroom | Mi dormitorio es azul. | My bedroom is blue.
baño | BAH-nyoh | Bathroom | El baño está arriba. | The bathroom is upstairs.
puerta | PWEHR-tah | Door | Abro la puerta. | I open the door.
ventana | behn-TAH-nah | Window | La ventana está abierta. | The window is open.
mesa | MEH-sah | Table | El libro está en la mesa. | The book is on the table.
silla | SEE-yah | Chair | Hay cuatro sillas. | There are four chairs.
cama | KAH-mah | Bed | La cama es grande. | The bed is big.
televisión | teh-leh-bee-SYOHN | Television | Veo la televisión. | I watch television.
teléfono | teh-LEH-foh-noh | Telephone | Mi teléfono es nuevo. | My phone is new.
llave | YAH-beh | Key | No encuentro mi llave. | I can't find my key.
agua | AH-gwah | Water | El agua está fría. | The water is cold.
luz | LOOS | Light | Enciendo la luz. | I turn on the light.
jardín | khahr-DEEN | Garden | El jardín es bonito. | The garden is pretty.
perro | PEH-rroh | Dog | Tengo un perro. | I have a dog.
gato | GAH-toh | Cat | El gato duerme. | The cat sleeps.
carro | KAH-rroh | Car | Mi carro es rojo. | My car is red.
`)
