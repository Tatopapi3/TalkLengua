import { parseDialogues } from '../practiceParser'

// German dialogues. Each block: @dialogue header, lines (speaker | German | respelling | English),
// @glossary (every word that appears), @questions (prompt | right answer | wrong answers...).

export const germanDialogues = parseDialogues('de', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet at a party
Anna | Hallo! Wie geht's? | HAH-loh! vee GAYTS | Hi! How are you?
Paul | Gut, danke. Ich heiße Paul. | GOOT, DAHN-keh. ihhy HY-seh POWL | Fine, thanks. My name is Paul.
Anna | Freut mich, Paul. Ich bin Anna. | FROYT mihhy, POWL. ihhy bin AH-nah | Nice to meet you, Paul. I'm Anna.
Paul | Kommst du aus Deutschland? | KOMST doo ows DOYTSH-lahnt | Are you from Germany?
Anna | Ja, ich komme aus Hamburg. Und du? | YAH, ihhy KOM-meh ows HAHM-burk. unt DOO | Yes, I'm from Hamburg. And you?
Paul | Ich komme aus Wien. | ihhy KOM-meh ows VEEN | I'm from Vienna.
@glossary
hallo = hello
wie = how
geht's = goes it ("wie geht's?" = how are you?)
gut = good, well
danke = thank you
ich = I
heiße = am called ("ich heiße" = my name is)
paul = Paul
freut = pleases ("freut mich" = nice to meet you)
mich = me
bin = am
anna = Anna
kommst = come (du form)
du = you (informal)
aus = from, out of
deutschland = Germany
ja = yes
komme = come (ich form)
hamburg = Hamburg, a city in Germany
und = and
wien = Vienna
@questions
Where is Anna from? | Hamburg | Vienna | Berlin | Munich
Where is Paul from? | Vienna | Hamburg | Zurich | Cologne
What does Paul ask Anna? | If she is from Germany | If she is a student | Where she lives | How old she is

@dialogue cafe | At the Café | ☕ | A1 | A customer orders a drink and a snack
Kellner | Guten Tag. Was möchten Sie? | GOO-ten TAHK. vahs MÖHY-ten zee | Hello. What would you like?
Kundin | Einen Kaffee und ein Brötchen, bitte. | I-nen KAH-fay unt ine BRÖHT-hyen, BIH-teh | A coffee and a bread roll, please.
Kellner | Gern. Sonst noch etwas? | GERN. zonst nokh ET-vahs | Gladly. Anything else?
Kundin | Nein, danke. Was kostet das? | NINE, DAHN-keh. vahs KOS-tet DAHS | No, thank you. How much is that?
Kellner | Das macht vier Euro. | das MAHKHT FEER OY-roh | That comes to four euros.
Kundin | Hier, bitte. Danke schön. | HEER, BIH-teh. DAHN-keh SHÖHN | Here you are. Thank you very much.
@glossary
guten = good (in "guten Tag")
tag = day ("guten Tag" = hello)
was = what
möchten = would like (Sie form)
sie = you (formal); also she or they
einen = a, one (masculine, accusative)
kaffee = coffee
und = and
ein = a, one
brötchen = bread roll
bitte = please
gern = gladly
sonst = otherwise, else
noch = still, else
etwas = something
nein = no
danke = thank you
kostet = costs
das = that, the (neuter)
macht = makes, comes to
vier = four
euro = euros (money)
hier = here
schön = beautiful, nice ("danke schön" = thank you very much)
@questions
What does the customer order? | A coffee and a bread roll | A tea and a cake | A juice and a sandwich | Water and soup
How much does it cost? | Four euros | Ten euros | Fourteen euros | Forty euros
What does the waiter ask after the order? | If she wants anything else | If she wants to pay by card | What her name is | Where she is from

@dialogue directions | Asking for Directions | 🗺️ | A1 | A tourist asks how to get to the station
Tourist | Entschuldigung, wo ist der Bahnhof? | ent-SHUL-dee-goong, voh ist dair BAHN-hohf | Excuse me, where is the station?
Passant | Er ist in der Nähe. Gehen Sie geradeaus. | air ist in dair NAY-heh. GAY-en zee geh-RAH-deh-ows | It's nearby. Go straight ahead.
Tourist | Und dann? | unt DAHN | And then?
Passant | Biegen Sie an der Ecke links ab. | BEE-gen zee ahn dair EK-keh LINKS ahp | Turn left at the corner.
Tourist | Ist es weit? | ist ehs VITE | Is it far?
Passant | Nein, nur zwei Minuten. | NINE, noor TSVY mee-NOO-ten | No, only two minutes.
@glossary
entschuldigung = excuse me
wo = where
ist = is
der = the (masculine)
bahnhof = station
er = he, it
in = in
nähe = vicinity ("in der Nähe" = nearby)
gehen = go
sie = you (formal); also she or they
geradeaus = straight ahead
und = and
dann = then
biegen = turn
an = at
ecke = corner
links = left
ab = off ("abbiegen" = to turn off)
es = it
weit = far
nein = no
nur = only
zwei = two
minuten = minutes
@questions
What is the tourist looking for? | The station | The bank | The hotel | The market
Where should the tourist turn left? | At the corner | At the bank | At the park | At the hotel
How far away is it? | Two minutes | Twenty minutes | One minute | Five minutes

@dialogue shop | Buying a Shirt | 🛍️ | A1 | A customer asks about a shirt in a shop
Kunde | Guten Tag. Was kostet dieses Hemd? | GOO-ten TAHK. vahs KOS-tet DEE-zes HEMT | Hello. How much is this shirt?
Verkäuferin | Es kostet fünfzig Euro. | ehs KOS-tet FÜNF-tsihhy OY-roh | It costs fifty euros.
Kunde | Das ist ein bisschen teuer. Haben Sie ein anderes? | das ist ine BIS-hyen TOY-er. HAH-ben zee ine AHN-der-es | That's a bit expensive. Do you have another one?
Verkäuferin | Ja, dieses blaue kostet dreißig Euro. | YAH, DEE-zes BLOW-eh KOS-tet DRY-sihhy OY-roh | Yes, this blue one costs thirty euros.
Kunde | Das gefällt mir. Ich nehme es. | das geh-FELT meer. ihhy NAY-meh ehs | I like it. I'll take it.
Verkäuferin | Sehr gut. Zahlen Sie mit Karte? | zayr GOOT. TSAH-len zee mit KAR-teh | Very good. Are you paying by card?
@glossary
guten = good (in "guten Tag")
tag = day ("guten Tag" = hello)
was = what
kostet = costs
dieses = this (neuter)
hemd = shirt
es = it
fünfzig = fifty
euro = euros (money)
das = that, the (neuter)
ist = is
ein = a, one
bisschen = a little
teuer = expensive
haben = have
sie = you (formal); also she or they
anderes = another one (neuter)
ja = yes
blaue = blue
dreißig = thirty
gefällt = pleases ("das gefällt mir" = I like it)
mir = to me
ich = I
nehme = take (ich form)
sehr = very
gut = good, well
zahlen = pay
mit = with
karte = card
@questions
How much does the first shirt cost? | Fifty euros | Thirty euros | Twenty euros | One hundred euros
What colour is the cheaper shirt? | Blue | Red | White | Black
How is the customer asked to pay? | By card | In cash | With a check | By phone

@dialogue family | Talking About Family | 👨‍👩‍👧 | A1 | Two classmates talk about their families
Lukas | Hast du Geschwister? | HAHST doo geh-SHVIS-ter | Do you have siblings?
Marie | Ja, ich habe einen Bruder und eine Schwester. | YAH, ihhy HAH-beh I-nen BROO-dah unt I-neh SHVES-ter | Yes, I have a brother and a sister.
Lukas | Wie alt sind sie? | vee AHLT zint zee | How old are they?
Marie | Mein Bruder ist zwanzig und meine Schwester ist fünfzehn. | mine BROO-dah ist TSVAN-tsihhy unt MY-neh SHVES-ter ist FÜNF-tsayn | My brother is twenty and my sister is fifteen.
Lukas | Ich habe keine Geschwister. | ihhy HAH-beh KY-neh geh-SHVIS-ter | I have no siblings.
Marie | Ach so! Das ist interessant. | AHKH ZOH! das ist in-teh-reh-SAHNT | Oh I see! That's interesting.
@glossary
hast = have (du form)
du = you (informal)
geschwister = siblings
ja = yes
ich = I
habe = have (ich form)
einen = a, one (masculine, accusative)
bruder = brother
und = and
eine = a, one (feminine)
schwester = sister
wie = how
alt = old
sind = are
sie = you (formal); also she or they
mein = my (masculine)
ist = is
zwanzig = twenty
meine = my (feminine)
fünfzehn = fifteen
keine = no, not any (feminine or plural)
ach = oh
so = so ("ach so" = oh I see)
das = that, the (neuter)
interessant = interesting
@questions
How many siblings does Marie have? | Two | One | Three | None
How old is Marie's sister? | Fifteen | Twenty | Ten | Twelve
What does Lukas say about himself? | He has no siblings | He has two brothers | He has a sister | He is twenty

@dialogue plans | Making Plans | 📅 | A1 | Two friends decide what to do on Saturday
Sophie | Was machst du am Samstag? | vahs MAHKHST doo ahm ZAHMS-tahk | What are you doing on Saturday?
Hugo | Ich habe keine Pläne. Und du? | ihhy HAH-beh KY-neh PLAY-neh. unt DOO | I don't have any plans. And you?
Sophie | Ich gehe ins Kino. Möchtest du mitkommen? | ihhy GAY-eh ins KEE-noh. MÖHY-test doo MIT-kom-men | I'm going to the movies. Would you like to come?
Hugo | Ja, gern. Um wie viel Uhr? | YAH, GERN. um vee FEEL OOR | Yes, gladly. At what time?
Sophie | Um acht Uhr abends. | um AHKHT OOR AH-bents | At eight in the evening.
Hugo | Super. Bis Samstag! | ZOO-per. bis ZAHMS-tahk | Great. See you Saturday!
@glossary
was = what
machst = do (du form)
du = you (informal)
am = on the, at the
samstag = Saturday
ich = I
habe = have (ich form)
keine = no, not any (feminine or plural)
pläne = plans
und = and
gehe = go (ich form)
ins = to the (in + das)
kino = cinema, movies
möchtest = would like (du form)
mitkommen = to come along
ja = yes
gern = gladly
um = at (a time)
wie = how
viel = much, many
uhr = o'clock, clock
acht = eight
abends = in the evening
super = great
bis = until ("bis Samstag" = see you Saturday)
@questions
What is Sophie going to do on Saturday? | Go to the movies | Go to the beach | Study | Work
What time is the plan? | Eight in the evening | Six in the morning | Noon | Ten at night
What does Hugo say about his plans? | He has no plans | He is busy | He is going to work | He is sick
`)
