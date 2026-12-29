import { parseDecks } from '../practiceParser'

// Standard German vocabulary decks. One card per line: target | respelling | English | example | example in English.
// Nouns are listed with their article (der / die / das). Respelling: syllables joined by hyphens, STRESSED syllable in
// CAPITALS; ü = "ee" with rounded lips; ö = "ay" with rounded lips; kh = the scratchy ach sound; hy = the soft ich sound;
// w is "v", v is usually "f", z is "ts", final b/d/g sound like p/t/k. Verbs are listed in the infinitive.

export const germanDecks = parseDecks('de', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you use every day
Hallo | HAH-loh | Hello | Hallo! Wie geht's? | Hello! How are you?
Guten Morgen | GOO-ten MOR-gen | Good morning | Guten Morgen, Frau Müller. | Good morning, Mrs. Müller.
Guten Tag | GOO-ten TAHK | Good day, hello | Guten Tag! Wie geht es Ihnen? | Hello! How are you?
Guten Abend | GOO-ten AH-bent | Good evening | Guten Abend, meine Damen und Herren. | Good evening, ladies and gentlemen.
Gute Nacht | GOO-teh NAHKHT | Good night | Gute Nacht, bis morgen. | Good night, see you tomorrow.
Wie geht's? | vee GAYTS | How are you? (informal) | Hallo Anna, wie geht's? | Hi Anna, how are you?
Wie geht es Ihnen? | vee GAYT ehs EE-nen | How are you? (formal) | Guten Tag, wie geht es Ihnen? | Hello, how are you?
Danke | DAHN-keh | Thank you | Danke schön! | Thank you very much!
Bitte | BIH-teh | Please; you're welcome | Einen Kaffee, bitte. | A coffee, please.
Entschuldigung | ent-SHUL-dee-goong | Excuse me, sorry | Entschuldigung, wo ist der Bahnhof? | Excuse me, where is the station?
Es tut mir leid | ehs TOOT meer LITE | I'm sorry | Es tut mir leid, ich verstehe nicht. | I'm sorry, I don't understand.
Auf Wiedersehen | owf VEE-der-zay-en | Goodbye (formal) | Auf Wiedersehen, bis bald. | Goodbye, see you soon.
Tschüss | TSHÜSS | Bye (informal) | Tschüss, bis morgen! | Bye, see you tomorrow!
Bis bald | bis BAHLT | See you soon | Tschüss, bis bald! | Bye, see you soon!
Bis morgen | bis MOR-gen | See you tomorrow | Gute Nacht, bis morgen. | Good night, see you tomorrow.
Freut mich | FROYT mihhy | Nice to meet you | Freut mich, Anna. | Nice to meet you, Anna.
ja | YAH | Yes | Ja, natürlich. | Yes, of course.
nein | NINE | No | Nein, danke. | No, thank you.
Ich heiße | ihhy HY-seh | My name is | Ich heiße Paul. | My name is Paul.

## numbers | Numbers | 🔢 | A1 | Count from zero to a hundred for prices, ages and phone numbers
null | NOOL | Zero | Der Spielstand ist null zu null. | The score is zero to zero.
eins | INES | One | Eins plus eins ist zwei. | One plus one is two.
zwei | TSVY | Two | Ich habe zwei Katzen. | I have two cats.
drei | DRY | Three | Es ist drei Uhr. | It is three o'clock.
vier | FEER | Four | Wir sind vier Personen. | There are four of us.
fünf | FÜNF | Five | Ich habe fünf Euro. | I have five euros.
sechs | ZEKS | Six | Ich stehe um sechs Uhr auf. | I get up at six.
sieben | ZEE-ben | Seven | Sie ist sieben Jahre alt. | She is seven years old.
acht | AHKHT | Eight | Das Spiel beginnt um acht. | The game starts at eight.
neun | NOYN | Nine | Der Kurs endet um neun. | The class ends at nine.
zehn | TSAYN | Ten | Das kostet zehn Euro. | That costs ten euros.
elf | ELF | Eleven | Ich wohne in Nummer elf. | I live at number eleven.
zwölf | TSVÖLF | Twelve | Ich habe zwölf Bücher. | I have twelve books.
fünfzehn | FÜNF-tsayn | Fifteen | Die Klasse hat fünfzehn Schüler. | The class has fifteen students.
zwanzig | TSVAN-tsihhy | Twenty | Ich bin zwanzig Jahre alt. | I am twenty years old.
dreißig | DRY-sihhy | Thirty | Er ist dreißig Jahre alt. | He is thirty years old.
vierzig | FEER-tsihhy | Forty | Mein Vater ist vierzig. | My father is forty.
fünfzig | FÜNF-tsihhy | Fifty | Das Hemd kostet fünfzig Euro. | The shirt costs fifty euros.
hundert | HUN-dert | One hundred | Das kostet hundert Euro. | That costs one hundred euros.
tausend | TOW-zent | One thousand | Das Handy kostet tausend Euro. | The phone costs a thousand euros.

## family | Family & People | 👨‍👩‍👧 | A1 | The people closest to you
die Familie | dee fah-MEEL-yeh | Family | Meine Familie ist groß. | My family is big.
der Vater | dair FAH-ter | Father | Mein Vater arbeitet in einer Bank. | My father works in a bank.
die Mutter | dee MUT-ter | Mother | Meine Mutter kocht sehr gut. | My mother cooks very well.
die Eltern | dee EL-tern | Parents | Meine Eltern wohnen in Wien. | My parents live in Vienna.
der Bruder | dair BROO-dah | Brother | Ich habe einen kleinen Bruder. | I have a younger brother.
die Schwester | dee SHVES-ter | Sister | Meine Schwester ist Ärztin. | My sister is a doctor.
der Sohn | dair ZOHN | Son | Sie haben einen Sohn. | They have a son.
die Tochter | dee TOKH-ter | Daughter | Meine Tochter ist fünf Jahre alt. | My daughter is five years old.
der Großvater | dair GROHS-fah-ter | Grandfather | Mein Großvater wohnt in Köln. | My grandfather lives in Cologne.
die Großmutter | dee GROHS-mut-ter | Grandmother | Meine Großmutter kocht gut. | My grandmother cooks well.
der Onkel | dair ON-kel | Uncle | Mein Onkel wohnt in der Schweiz. | My uncle lives in Switzerland.
die Tante | dee TAHN-teh | Aunt | Meine Tante ist Lehrerin. | My aunt is a teacher.
der Cousin | dair koo-ZA~ | Cousin (male) | Mein Cousin studiert Medizin. | My cousin studies medicine.
die Cousine | dee koo-ZEE-neh | Cousin (female) | Meine Cousine hat einen Hund. | My cousin has a dog.
der Mann | dair MAHN | Man, husband | Ihr Mann ist Ingenieur. | Her husband is an engineer.
die Frau | dee FROW | Woman, wife | Meine Frau kommt aus Hamburg. | My wife is from Hamburg.
der Freund | dair FROYNT | Friend (male) | Er ist mein bester Freund. | He is my best friend.
die Freundin | dee FROYN-din | Friend (female) | Sie ist meine Freundin. | She is my friend.
der Junge | dair YUNG-eh | Boy | Der Junge spielt im Park. | The boy plays in the park.
das Kind | das KINT | Child | Das Kind liest ein Buch. | The child reads a book.

## food | Food & Drink | 🍽️ | A1 | What to order and what to eat
das Wasser | das VAH-ser | Water | Ich möchte ein Glas Wasser. | I would like a glass of water.
der Kaffee | dair KAH-fay | Coffee | Einen Kaffee, bitte. | A coffee, please.
der Tee | dair TAY | Tea | Ich trinke lieber Tee. | I prefer tea.
die Milch | dee MILHY | Milk | Die Milch ist kalt. | The milk is cold.
der Saft | dair ZAHFT | Juice | Ich möchte einen Orangensaft. | I would like an orange juice.
das Brot | das BROHT | Bread | Ich esse Brot mit Butter. | I eat bread with butter.
der Reis | dair RICE | Rice | Der Reis ist lecker. | The rice is tasty.
das Fleisch | das FLYSH | Meat | Ich esse kein Fleisch. | I don't eat meat.
das Hähnchen | das HAYN-hyen | Chicken | Das Hähnchen mit Reis ist mein Lieblingsessen. | Chicken with rice is my favourite meal.
der Fisch | dair FISH | Fish | Heute essen wir Fisch. | Today we eat fish.
das Ei | das EYE | Egg | Ich esse ein Ei zum Frühstück. | I eat an egg for breakfast.
der Käse | dair KAY-zeh | Cheese | Ich mag Käse. | I like cheese.
das Obst | das OHPST | Fruit | Ich esse jeden Tag Obst. | I eat fruit every day.
der Apfel | dair AP-fel | Apple | Der Apfel ist rot. | The apple is red.
die Suppe | dee ZUP-peh | Soup | Die Suppe ist heiß. | The soup is hot.
der Salat | dair zah-LAHT | Salad | Ich möchte einen Salat. | I would like a salad.
das Frühstück | das FRÜ-shtük | Breakfast | Das Frühstück ist um sieben. | Breakfast is at seven.
das Mittagessen | das MIT-tahk-es-sen | Lunch | Das Mittagessen ist um zwölf. | Lunch is at twelve.
das Abendessen | das AH-bent-es-sen | Dinner | Das Abendessen ist fertig. | Dinner is ready.
die Rechnung | dee REHHY-noong | The bill | Die Rechnung, bitte. | The bill, please.

## places | Places & Travel | 🧭 | A1 | Get around town and ask where things are
das Haus | das HOWS | House | Mein Haus ist groß. | My house is big.
die Stadt | dee SHTAHT | City, town | Die Stadt ist schön. | The city is beautiful.
die Straße | dee SHTRAH-seh | Street | Die Straße ist lang. | The street is long.
die Schule | dee SHOO-leh | School | Ich gehe in die Schule. | I go to school.
der Laden | dair LAH-den | Shop | Der Laden öffnet um neun. | The shop opens at nine.
das Restaurant | das res-toh-RAHNG | Restaurant | Wir essen im Restaurant. | We eat at the restaurant.
die Bank | dee BAHNK | Bank | Die Bank ist in der Nähe. | The bank is nearby.
das Krankenhaus | das KRAHN-ken-hows | Hospital | Das Krankenhaus ist weit weg. | The hospital is far away.
der Flughafen | dair FLOOK-hah-fen | Airport | Ich fahre zum Flughafen. | I am going to the airport.
der Bahnhof | dair BAHN-hohf | Station | Wo ist der Bahnhof? | Where is the station?
das Hotel | das hoh-TEL | Hotel | Das Hotel ist neu. | The hotel is new.
der Strand | dair SHTRAHNT | Beach | Ich mag den Strand. | I like the beach.
der Park | dair PARK | Park | Wir gehen im Park spazieren. | We walk in the park.
die Toilette | dee toh-ah-LEH-teh | Toilet | Wo ist die Toilette? | Where is the toilet?
der Bus | dair BUS | Bus | Der Bus kommt um acht. | The bus comes at eight.
der Zug | dair TSOOK | Train | Der Zug fährt um zehn. | The train leaves at ten.
das Flugzeug | das FLOOK-tsoyk | Airplane | Das Flugzeug hat Verspätung. | The plane is late.
der Stadtplan | dair SHTAHT-plahn | City map | Ich brauche einen Stadtplan. | I need a city map.

## directions | Directions | 🗺️ | A1 | Say where something is and how to get there
rechts | REHHYTS | Right | Biegen Sie rechts ab. | Turn right.
links | LINKS | Left | Biegen Sie links ab. | Turn left.
geradeaus | geh-RAH-deh-ows | Straight ahead | Gehen Sie geradeaus. | Keep going straight.
in der Nähe | in dair NAY-heh | Nearby | Die Bank ist in der Nähe. | The bank is nearby.
weit weg | VITE VEK | Far away | Der Strand ist weit weg. | The beach is far away.
hier | HEER | Here | Ich bin hier. | I am here.
dort | DORT | There | Die Toilette ist dort. | The toilet is over there.
neben | NAY-ben | Next to | Die Bank ist neben dem Laden. | The bank is next to the shop.
gegenüber | gay-gen-Ü-ber | Opposite | Das Hotel ist gegenüber dem Park. | The hotel is across from the park.
hinter | HIN-ter | Behind | Der Hund ist hinter dem Haus. | The dog is behind the house.
in | IN | In | Ich bin im Haus. | I am in the house.
vor | FOHR | In front of | Das Café ist vor dem Bahnhof. | The café is in front of the station.
zwischen | TSVI-shen | Between | Der Laden ist zwischen der Bank und dem Hotel. | The shop is between the bank and the hotel.
die Ecke | dee EK-keh | Corner | Das Café ist an der Ecke. | The café is on the corner.
der Norden | dair NOR-den | North | Die Stadt liegt im Norden. | The city is in the north.
der Süden | dair ZÜ-den | South | Ich wohne im Süden. | I live in the south.
Wo ist...? | VOH ist | Where is...? | Wo ist der Bahnhof? | Where is the station?
verloren | fer-LOH-ren | Lost | Ich habe mich verlaufen. | I am lost.

## time | Days & Time | 🕒 | A1 | The week, the day and the clock
der Montag | dair MOHN-tahk | Monday | Am Montag arbeite ich. | On Monday I work.
der Dienstag | dair DEENS-tahk | Tuesday | Am Dienstag lerne ich. | On Tuesday I study.
der Mittwoch | dair MIT-vokh | Wednesday | Am Mittwoch habe ich Unterricht. | On Wednesday I have class.
der Donnerstag | dair DON-ners-tahk | Thursday | Am Donnerstag gehe ich ins Fitnessstudio. | On Thursday I go to the gym.
der Freitag | dair FRY-tahk | Friday | Am Freitag gehe ich mit Freunden aus. | On Friday I go out with friends.
der Samstag | dair ZAHMS-tahk | Saturday | Am Samstag ruhe ich mich aus. | On Saturday I rest.
der Sonntag | dair ZON-tahk | Sunday | Am Sonntag besuche ich meine Familie. | On Sunday I visit my family.
heute | HOY-teh | Today | Heute ist Montag. | Today is Monday.
morgen | MOR-gen | Tomorrow | Morgen arbeite ich. | Tomorrow I work.
gestern | GES-tern | Yesterday | Gestern hat es geregnet. | Yesterday it rained.
jetzt | YETST | Now | Jetzt bin ich zu Hause. | Now I am at home.
der Nachmittag | dair NAHKH-mit-tahk | Afternoon | Am Nachmittag arbeite ich. | In the afternoon I work.
der Abend | dair AH-bent | Evening | Am Abend lese ich. | In the evening I read.
die Uhr | dee OOR | Clock, o'clock | Wie viel Uhr ist es? | What time is it?
die Woche | dee VOH-kheh | Week | Diese Woche arbeite ich viel. | This week I work a lot.
der Monat | dair MOH-naht | Month | Nächsten Monat reise ich. | Next month I travel.
das Jahr | das YAHR | Year | Dieses Jahr lerne ich Deutsch. | This year I learn German.
immer | IM-mer | Always | Ich frühstücke immer um sieben. | I always have breakfast at seven.

## colors | Colours & Describing | 🎨 | A1 | Say what things look like
rot | ROHT | Red | Der Apfel ist rot. | The apple is red.
blau | BLOW | Blue | Der Himmel ist blau. | The sky is blue.
grün | GRÜN | Green | Der Baum ist grün. | The tree is green.
gelb | GELP | Yellow | Die Sonne ist gelb. | The sun is yellow.
schwarz | SHVARTS | Black | Ich habe eine schwarze Katze. | I have a black cat.
weiß | VICE | White | Das Haus ist weiß. | The house is white.
groß | GROHS | Big, tall | Die Stadt ist groß. | The city is big.
klein | KLINE | Small | Das ist ein kleiner Hund. | That is a small dog.
neu | NOY | New | Ich habe ein neues Handy. | I have a new phone.
alt | AHLT | Old | Das Auto ist alt. | The car is old.
schön | SHÖHN | Beautiful | Das ist ein schöner Strand. | That is a beautiful beach.
gut | GOOT | Good | Das ist ein gutes Buch. | That is a good book.
schlecht | SHLEHHYT | Bad | Das Wetter ist schlecht. | The weather is bad.
teuer | TOY-er | Expensive | Das Hotel ist teuer. | The hotel is expensive.
billig | BIL-lihhy | Cheap | Das Essen ist billig. | The food is cheap.
einfach | INE-fahkh | Easy | Die Prüfung ist einfach. | The exam is easy.
schwierig | SHVEE-rihhy | Difficult | Deutsch ist schwierig. | German is difficult.
hübsch | HÜPSH | Pretty | Das ist eine hübsche Stadt. | That is a pretty town.

## verbs | Everyday Verbs | 🏃 | A1 | The verbs you use all day
sein | ZINE | To be | Ich bin Student. | I am a student.
haben | HAH-ben | To have | Ich habe zwei Brüder. | I have two brothers.
gehen | GAY-en | To go, to walk | Ich gehe in die Schule. | I go to school.
machen | MAH-khen | To do, to make | Ich mache meine Hausaufgaben. | I do my homework.
wollen | VOL-len | To want | Ich will einen Kaffee. | I want a coffee.
können | KÖN-nen | To be able to, can | Kannst du mir helfen? | Can you help me?
sprechen | SHPREH-hyen | To speak | Ich spreche ein bisschen Deutsch. | I speak a little German.
essen | ES-sen | To eat | Ich esse um zwölf. | I eat at twelve.
trinken | TRIN-ken | To drink | Ich trinke Wasser. | I drink water.
wohnen | VOH-nen | To live | Ich wohne in Berlin. | I live in Berlin.
arbeiten | AR-bite-en | To work | Ich arbeite in einer Bank. | I work in a bank.
lernen | LER-nen | To learn, to study | Ich lerne Deutsch. | I am learning German.
kaufen | KOW-fen | To buy | Ich kaufe Brot. | I buy bread.
sehen | ZAY-en | To see | Ich sehe fern. | I watch television.
lesen | LAY-zen | To read | Ich lese ein Buch. | I read a book.
schreiben | SHRY-ben | To write | Ich schreibe eine E-Mail. | I write an email.
brauchen | BROW-khen | To need | Ich brauche Hilfe. | I need help.
kommen | KOM-men | To come | Ich komme aus Deutschland. | I come from Germany.

## feelings | Feelings & Health | 😊 | A1 | Say how you are and what hurts
glücklich | GLÜK-lihhy | Happy | Ich bin glücklich. | I am happy.
traurig | TROW-rihhy | Sad | Sie ist traurig. | She is sad.
müde | MÜ-deh | Tired | Ich bin sehr müde. | I am very tired.
krank | KRAHNK | Sick | Mein Sohn ist krank. | My son is sick.
der Hunger | dair HUNG-er | Hunger | Ich habe Hunger. | I am hungry.
der Durst | dair DURST | Thirst | Ich habe Durst. | I am thirsty.
kalt | KAHLT | Cold | Mir ist kalt. | I am cold.
warm | VARM | Warm, hot | Mir ist warm. | I am warm.
die Angst | dee AHNGST | Fear | Ich habe Angst. | I am afraid.
der Schmerz | dair SHMERTS | Pain | Ich habe Schmerzen im Rücken. | I have pain in my back.
der Kopf | dair KOPF | Head | Mein Kopf tut weh. | My head hurts.
der Bauch | dair BOWKH | Stomach, belly | Mein Bauch tut weh. | My stomach hurts.
der Arzt | dair ARTST | Doctor (male) | Ich brauche einen Arzt. | I need a doctor.
die Ärztin | dee ERTS-tin | Doctor (female) | Meine Schwester ist Ärztin. | My sister is a doctor.
die Medizin | dee meh-dee-TSEEN | Medicine | Ich nehme die Medizin. | I take the medicine.
die Apotheke | dee ah-poh-TAY-keh | Pharmacy | Die Apotheke ist in der Nähe. | The pharmacy is nearby.
die Hilfe | dee HIL-feh | Help | Ich brauche Hilfe. | I need help.
gesund | geh-ZUNT | Healthy | Ich bin gesund. | I am healthy.

## shopping | Shopping & Money | 🛍️ | A1 | Ask for things and pay for them
das Geld | das GELT | Money | Ich habe kein Geld. | I don't have any money.
der Preis | dair PRICE | Price | Was ist der Preis? | What is the price?
Was kostet das? | vahs KOS-tet das | How much does it cost? | Was kostet dieses Hemd? | How much does this shirt cost?
kaufen | KOW-fen | To buy | Ich möchte ein Geschenk kaufen. | I want to buy a gift.
bezahlen | beh-TSAH-len | To pay | Ich bezahle mit Karte. | I am paying by card.
die Karte | dee KAR-teh | Card | Nehmen Sie Karten? | Do you accept cards?
das Bargeld | das BAHR-gelt | Cash | Ich bezahle bar. | I pay in cash.
billig | BIL-lihhy | Cheap | Das ist sehr billig. | It is very cheap.
teuer | TOY-er | Expensive | Das ist sehr teuer. | It is very expensive.
das Hemd | das HEMT | Shirt | Das Hemd ist blau. | The shirt is blue.
die Schuhe | dee SHOO-eh | Shoes | Ich brauche neue Schuhe. | I need new shoes.
die Kleidung | dee KLY-doong | Clothes | Ich kaufe Kleidung. | I buy clothes.
die Tasche | dee TAH-sheh | Bag | Meine Tasche ist schwarz. | My bag is black.
die Größe | dee GRÖH-seh | Size | Welche Größe haben Sie? | What size are you?
das Geschenk | das geh-SHENK | Gift | Das ist ein Geschenk für meine Mutter. | It is a gift for my mother.
der Markt | dair MARKT | Market | Ich gehe auf den Markt. | I go to the market.
der Rabatt | dair rah-BAHT | Discount | Heute gibt es einen Rabatt. | There is a discount today.
das Wechselgeld | das VEK-sel-gelt | Change | Haben Sie Wechselgeld? | Do you have change?

## work | Work & School | 💼 | A1 | Jobs, classes and the office
die Arbeit | dee AR-bite | Work, job | Ich habe eine neue Arbeit. | I have a new job.
das Büro | das bü-ROH | Office | Ich arbeite in einem Büro. | I work in an office.
der Chef | dair SHEF | Boss | Mein Chef ist nett. | My boss is nice.
der Kollege | dair kol-LAY-geh | Colleague | Mein Kollege hilft mir. | My colleague helps me.
das Meeting | das MEE-ting | Meeting | Das Meeting ist um zehn. | The meeting is at ten.
der Lehrer | dair LAY-rer | Teacher (male) | Der Lehrer ist sympathisch. | The teacher is friendly.
die Lehrerin | dee LAY-re-rin | Teacher (female) | Die Lehrerin spricht Deutsch. | The teacher speaks German.
der Student | dair shtoo-DENT | Student (male) | Ich bin Student. | I am a student.
die Studentin | dee shtoo-DEN-tin | Student (female) | Sie ist Studentin. | She is a student.
der Kurs | dair KURS | Class, course | Der Kurs beginnt um acht. | The class starts at eight.
das Buch | das BOOKH | Book | Ich lese ein Buch. | I read a book.
das Heft | das HEFT | Notebook | Ich schreibe in mein Heft. | I write in my notebook.
die Hausaufgaben | dee HOWS-ow-fgah-ben | Homework | Ich habe viele Hausaufgaben. | I have a lot of homework.
die Prüfung | dee PRÜ-foong | Exam | Die Prüfung ist morgen. | The exam is tomorrow.
der Computer | dair kom-PYOO-ter | Computer | Ich arbeite am Computer. | I work on the computer.
die E-Mail | dee EE-mayl | Email | Ich schreibe eine E-Mail. | I write an email.
der Ingenieur | dair in-zhen-YÖHR | Engineer | Mein Vater ist Ingenieur. | My father is an engineer.
der Koch | dair KOKH | Cook, chef | Er ist Koch. | He is a chef.

## home | Home & Things | 🏠 | A1 | Rooms, furniture and everyday objects
die Küche | dee KÜ-hyeh | Kitchen | Die Küche ist klein. | The kitchen is small.
das Wohnzimmer | das VOHN-tsim-mer | Living room | Ich sehe im Wohnzimmer fern. | I watch TV in the living room.
das Schlafzimmer | das SHLAHF-tsim-mer | Bedroom | Mein Schlafzimmer ist blau. | My bedroom is blue.
das Badezimmer | das BAH-deh-tsim-mer | Bathroom | Das Badezimmer ist oben. | The bathroom is upstairs.
die Tür | dee TÜR | Door | Ich öffne die Tür. | I open the door.
das Fenster | das FEN-ster | Window | Das Fenster ist offen. | The window is open.
der Tisch | dair TISH | Table | Das Buch liegt auf dem Tisch. | The book is on the table.
der Stuhl | dair SHTOOL | Chair | Es gibt vier Stühle. | There are four chairs.
das Bett | das BET | Bed | Das Bett ist groß. | The bed is big.
der Fernseher | dair FERN-zay-er | Television | Ich schaue den Fernseher an. | I watch the television.
das Telefon | das tay-lay-FOHN | Telephone | Mein Telefon ist neu. | My phone is new.
der Schlüssel | dair SHLÜS-sel | Key | Ich finde meinen Schlüssel nicht. | I can't find my key.
das Licht | das LIHHYT | Light | Ich mache das Licht an. | I turn on the light.
der Garten | dair GAR-ten | Garden | Der Garten ist schön. | The garden is pretty.
der Hund | dair HUNT | Dog | Ich habe einen Hund. | I have a dog.
die Katze | dee KAHT-seh | Cat | Die Katze schläft. | The cat sleeps.
das Auto | das OW-toh | Car | Mein Auto ist rot. | My car is red.
die Wohnung | dee VOH-noong | Apartment | Ich wohne in einer Wohnung. | I live in an apartment.
`)
