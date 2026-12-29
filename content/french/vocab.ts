import { parseDecks } from '../practiceParser'

// French (France) vocabulary decks. One card per line: target | respelling | English | example | example in English.
// Respelling: syllables joined by hyphens; the stressed (last) syllable of each word or phrase is in CAPITALS; ~ = nasal vowel; ü = French u;
// zh = "s" in "measure"; sh = "ch" in "chef"; euh = the vowel of "her" without the r. Questions have the ? attached to the last word.
// Verbs are listed in the infinitive; the examples show them conjugated.

export const frenchDecks = parseDecks('fr', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you use every day
bonjour | boh~-ZHOOR | Hello, good day | Bonjour! Comment allez-vous? | Hello! How are you?
salut | sah-LÜ | Hi, bye (informal) | Salut! Ça va? | Hi! How's it going?
bonsoir | boh~-SWAHR | Good evening | Bonsoir, madame. | Good evening, madam.
bonne nuit | bun NWEE | Good night | Bonne nuit, à demain. | Good night, see you tomorrow.
ça va? | sah VAH | How's it going? | Salut, ça va? Oui, ça va. | Hi, how are you? Good, thanks.
comment allez-vous? | koh-MAH~ tah-lay-VOO | How are you? (formal) | Bonjour, comment allez-vous? | Hello, how are you?
merci | mehr-SEE | Thank you | Merci beaucoup. | Thank you very much.
de rien | duh RYA~ | You're welcome | De rien, c'est un plaisir. | You're welcome, it's a pleasure.
s'il vous plaît | seel voo PLEH | Please (formal) | Un café, s'il vous plaît. | A coffee, please.
s'il te plaît | seel tuh PLEH | Please (informal) | Aide-moi, s'il te plaît. | Help me, please.
excusez-moi | ehks-kü-zay-MWAH | Excuse me | Excusez-moi, où est la gare? | Excuse me, where is the station?
pardon | pahr-DOH~ | Sorry | Pardon, je ne comprends pas. | Sorry, I don't understand.
au revoir | oh ruh-VWAHR | Goodbye | Au revoir, à bientôt. | Goodbye, see you soon.
à bientôt | ah bya~-TOH | See you soon | À bientôt, mes amis. | See you soon, my friends.
à demain | ah duh-MA~ | See you tomorrow | Au revoir, à demain. | Goodbye, see you tomorrow.
enchanté | ah~-shah~-TAY | Nice to meet you | Enchanté, Marie. | Nice to meet you, Marie.
oui | WEE | Yes | Oui, bien sûr. | Yes, of course.
non | NOH~ | No | Non, merci. | No, thank you.
je m'appelle | zhuh mah-PEHL | My name is | Je m'appelle Paul. | My name is Paul.

## numbers | Numbers | 🔢 | A1 | Count from zero to a hundred for prices, ages and phone numbers
zéro | zay-ROH | Zero | Le score est zéro à zéro. | The score is zero to zero.
un | UH~ | One | J'ai un frère. | I have one brother.
deux | DEUH | Two | J'ai deux chats. | I have two cats.
trois | TRWAH | Three | Il est trois heures. | It is three o'clock.
quatre | KAHTR | Four | Nous sommes quatre. | There are four of us.
cinq | SA~K | Five | J'ai cinq euros. | I have five euros.
six | SEES | Six | Je me lève à six heures. | I get up at six.
sept | SEHT | Seven | Elle a sept ans. | She is seven years old.
huit | WEET | Eight | Le match est à huit heures. | The game is at eight.
neuf | NEUF | Nine | Le cours finit à neuf heures. | The class ends at nine.
dix | DEES | Ten | Ça coûte dix euros. | It costs ten euros.
onze | OH~Z | Eleven | J'habite au numéro onze. | I live at number eleven.
douze | DOOZ | Twelve | J'ai douze livres. | I have twelve books.
quinze | KA~Z | Fifteen | La classe a quinze élèves. | The class has fifteen students.
vingt | VA~ | Twenty | J'ai vingt ans. | I am twenty years old.
trente | TRAH~T | Thirty | Il a trente ans. | He is thirty years old.
quarante | kah-RAH~T | Forty | Mon père a quarante ans. | My father is forty years old.
cinquante | sa~-KAH~T | Fifty | La chemise coûte cinquante euros. | The shirt costs fifty euros.
soixante | swah-SAH~T | Sixty | Il y a soixante personnes. | There are sixty people.
cent | SAH~ | One hundred | Ça coûte cent euros. | It costs one hundred euros.

## family | Family & People | 👨‍👩‍👧 | A1 | The people closest to you
la famille | lah fah-MEEY | Family | Ma famille est grande. | My family is big.
le père | luh PEHR | Father | Mon père travaille dans une banque. | My father works in a bank.
la mère | lah MEHR | Mother | Ma mère cuisine très bien. | My mother cooks very well.
les parents | lay pah-RAH~ | Parents | Mes parents habitent à Lyon. | My parents live in Lyon.
le frère | luh FREHR | Brother | J'ai un petit frère. | I have a younger brother.
la soeur | lah SEUHR | Sister | Ma soeur est médecin. | My sister is a doctor.
le fils | luh FEES | Son | Ils ont un fils. | They have a son.
la fille | lah FEEY | Daughter, girl | Ma fille a cinq ans. | My daughter is five years old.
le grand-père | luh grah~-PEHR | Grandfather | Mon grand-père habite à Nice. | My grandfather lives in Nice.
la grand-mère | lah grah~-MEHR | Grandmother | Ma grand-mère cuisine bien. | My grandmother cooks well.
l'oncle | LOH~KL | Uncle | Mon oncle habite au Canada. | My uncle lives in Canada.
la tante | lah TAH~T | Aunt | Ma tante est professeure. | My aunt is a teacher.
le cousin | luh koo-ZA~ | Cousin (male) | Mon cousin étudie la médecine. | My cousin studies medicine.
la cousine | lah koo-ZEEN | Cousin (female) | Ma cousine a un chien. | My cousin has a dog.
le mari | luh mah-REE | Husband | Son mari est ingénieur. | Her husband is an engineer.
la femme | lah FAHM | Wife, woman | Ma femme est de Marseille. | My wife is from Marseille.
l'ami | lah-MEE | Friend (male) | Il est mon meilleur ami. | He is my best friend.
l'amie | lah-MEE | Friend (female) | Elle est mon amie. | She is my friend.
le garçon | luh gahr-SOH~ | Boy | Le garçon joue dans le parc. | The boy plays in the park.
l'enfant | lah~-FAH~ | Child | L'enfant lit un livre. | The child reads a book.

## food | Food & Drink | 🍽️ | A1 | What to order and what to eat
l'eau | LOH | Water | Je voudrais un verre d'eau. | I would like a glass of water.
le café | luh kah-FAY | Coffee | Un café, s'il vous plaît. | A coffee, please.
le thé | luh TAY | Tea | Je préfère le thé. | I prefer tea.
le lait | luh LEH | Milk | Le lait est froid. | The milk is cold.
le jus | luh ZHÜ | Juice | Je voudrais un jus d'orange. | I would like an orange juice.
le pain | luh PA~ | Bread | Je mange du pain avec du beurre. | I eat bread with butter.
le riz | luh REE | Rice | Le riz est bon. | The rice is good.
la viande | lah VYAH~D | Meat | Je ne mange pas de viande. | I don't eat meat.
le poulet | luh poo-LEH | Chicken | Le poulet avec du riz est délicieux. | Chicken with rice is delicious.
le poisson | luh pwah-SOH~ | Fish | Aujourd'hui, nous mangeons du poisson. | Today we eat fish.
l'oeuf | LEUF | Egg | Je mange un oeuf au petit déjeuner. | I eat an egg for breakfast.
le fromage | luh froh-MAHZH | Cheese | J'aime le fromage. | I like cheese.
le fruit | luh FRWEE | Fruit | Je mange des fruits tous les jours. | I eat fruit every day.
la pomme | lah PUHM | Apple | La pomme est rouge. | The apple is red.
la soupe | lah SOOP | Soup | La soupe est chaude. | The soup is hot.
la salade | lah sah-LAHD | Salad | Je voudrais une salade. | I would like a salad.
le petit déjeuner | luh puh-TEE day-zheuh-NAY | Breakfast | Le petit déjeuner est à sept heures. | Breakfast is at seven.
le déjeuner | luh day-zheuh-NAY | Lunch | Je prends le déjeuner à midi. | I have lunch at noon.
le dîner | luh dee-NAY | Dinner | Le dîner est prêt. | Dinner is ready.
l'addition | lah-dee-SYOH~ | The bill | L'addition, s'il vous plaît. | The bill, please.

## places | Places & Travel | 🧭 | A1 | Get around town and ask where things are
la maison | lah meh-ZOH~ | House, home | Ma maison est grande. | My house is big.
la ville | lah VEEL | City, town | La ville est belle. | The city is beautiful.
la rue | lah RÜ | Street | La rue est longue. | The street is long.
l'école | lay-KOHL | School | Je vais à l'école. | I go to school.
le magasin | luh mah-gah-ZA~ | Shop | Le magasin ouvre à neuf heures. | The shop opens at nine.
le restaurant | luh rehs-toh-RAH~ | Restaurant | Nous dînons au restaurant. | We have dinner at the restaurant.
la banque | lah BAH~K | Bank | La banque est près d'ici. | The bank is near here.
l'hôpital | loh-pee-TAHL | Hospital | L'hôpital est loin. | The hospital is far.
l'aéroport | lah-ay-roh-POHR | Airport | Je vais à l'aéroport. | I am going to the airport.
la gare | lah GAHR | Station | Où est la gare? | Where is the station?
l'hôtel | loh-TEHL | Hotel | L'hôtel est nouveau. | The hotel is new.
la plage | lah PLAHZH | Beach | J'aime la plage. | I like the beach.
le parc | luh PAHRK | Park | Nous marchons dans le parc. | We walk in the park.
les toilettes | lay twah-LEHT | Toilets | Où sont les toilettes? | Where are the toilets?
l'autobus | loh-toh-BÜS | Bus | L'autobus arrive à huit heures. | The bus arrives at eight.
le train | luh TRA~ | Train | Le train part à dix heures. | The train leaves at ten.
l'avion | lah-VYOH~ | Airplane | L'avion arrive en retard. | The plane arrives late.
la carte | lah KAHRT | Map; menu | J'ai besoin d'une carte. | I need a map.

## directions | Directions | 🗺️ | A1 | Say where something is and how to get there
à droite | ah DRWAHT | To the right | Tournez à droite. | Turn right.
à gauche | ah GOHSH | To the left | Tournez à gauche. | Turn left.
tout droit | too DRWAH | Straight ahead | Continuez tout droit. | Keep going straight.
près de | PREH duh | Near | La banque est près de la gare. | The bank is near the station.
loin de | LWA~ duh | Far from | La plage est loin de l'hôtel. | The beach is far from the hotel.
ici | ee-SEE | Here | Je suis ici. | I am here.
là | LAH | There | Les toilettes sont là. | The toilets are over there.
à côté de | ah koh-TAY duh | Next to | La banque est à côté du magasin. | The bank is next to the shop.
en face de | ah~ FAHS duh | Opposite | L'hôtel est en face du parc. | The hotel is across from the park.
derrière | deh-RYEHR | Behind | Le chien est derrière la maison. | The dog is behind the house.
dans | DAH~ | In | Je suis dans la maison. | I am in the house.
devant | duh-VAH~ | In front of | Le café est devant la gare. | The café is in front of the station.
entre | AH~TR | Between | Le magasin est entre la banque et l'hôtel. | The shop is between the bank and the hotel.
le coin | luh KWA~ | Corner | Le café est au coin. | The café is on the corner.
le nord | luh NOHR | North | La ville est au nord. | The city is in the north.
le sud | luh SÜD | South | J'habite dans le sud. | I live in the south.
où est...? | oo EH | Where is...? | Où est la gare? | Where is the station?
perdu | pehr-DÜ | Lost | Je suis perdu. | I am lost.

## time | Days & Time | 🕒 | A1 | The week, the day and the clock
lundi | luh~-DEE | Monday | Le lundi, je travaille. | On Mondays I work.
mardi | mahr-DEE | Tuesday | Le mardi, j'étudie. | On Tuesdays I study.
mercredi | mehr-kruh-DEE | Wednesday | Le mercredi, j'ai cours. | On Wednesdays I have class.
jeudi | zheuh-DEE | Thursday | Le jeudi, je vais à la salle de sport. | On Thursdays I go to the gym.
vendredi | vah~-druh-DEE | Friday | Le vendredi, je sors avec des amis. | On Fridays I go out with friends.
samedi | sahm-DEE | Saturday | Le samedi, je me repose. | On Saturdays I rest.
dimanche | dee-MAH~SH | Sunday | Le dimanche, je vois ma famille. | On Sundays I see my family.
aujourd'hui | oh-zhoor-DWEE | Today | Aujourd'hui, c'est lundi. | Today is Monday.
demain | duh-MA~ | Tomorrow | Demain, je travaille. | Tomorrow I work.
hier | YEHR | Yesterday | Hier, il a plu. | Yesterday it rained.
maintenant | ma~t-NAH~ | Now | Maintenant, je suis à la maison. | Now I am at home.
l'après-midi | lah-preh-mee-DEE | Afternoon | L'après-midi, je travaille. | In the afternoon I work.
le soir | luh SWAHR | Evening | Le soir, je lis. | In the evening I read.
l'heure | LEUR | Hour, time | Quelle heure est-il? | What time is it?
la semaine | lah suh-MEHN | Week | Cette semaine, je travaille beaucoup. | This week I work a lot.
le mois | luh MWAH | Month | Le mois prochain, je voyage. | Next month I travel.
l'année | lah-NAY | Year | Cette année, j'étudie le français. | This year I study French.
toujours | too-ZHOOR | Always | Je prends toujours le petit déjeuner à sept heures. | I always have breakfast at seven.

## colors | Colours & Describing | 🎨 | A1 | Say what things look like
rouge | ROOZH | Red | La pomme est rouge. | The apple is red.
bleu | BLEUH | Blue | Le ciel est bleu. | The sky is blue.
vert | VEHR | Green | L'arbre est vert. | The tree is green.
jaune | ZHOHN | Yellow | Le soleil est jaune. | The sun is yellow.
noir | NWAHR | Black | J'ai un chat noir. | I have a black cat.
blanc | BLAH~ | White | La maison est blanche. | The house is white.
grand | GRAH~ | Big, tall | La ville est grande. | The city is big.
petit | puh-TEE | Small | C'est un petit chien. | It is a small dog.
nouveau | noo-VOH | New | J'ai un nouveau téléphone. | I have a new phone.
vieux | VYEUH | Old | La voiture est vieille. | The car is old.
beau | BOH | Beautiful | C'est une belle plage. | It is a beautiful beach.
bon | BOH~ | Good | C'est un bon livre. | It is a good book.
mauvais | moh-VEH | Bad | Le temps est mauvais. | The weather is bad.
cher | SHEHR | Expensive | L'hôtel est cher. | The hotel is expensive.
bon marché | boh~ mahr-SHAY | Cheap | La nourriture est bon marché. | The food is cheap.
facile | fah-SEEL | Easy | L'examen est facile. | The exam is easy.
difficile | dee-fee-SEEL | Difficult | Le français est difficile. | French is difficult.
joli | zhoh-LEE | Pretty | C'est une jolie ville. | It is a pretty town.

## verbs | Everyday Verbs | 🏃 | A1 | The verbs you use all day
être | EHTR | To be | Je suis étudiant. | I am a student.
avoir | ah-VWAHR | To have | J'ai deux frères. | I have two brothers.
aller | ah-LAY | To go | Je vais à l'école. | I go to school.
faire | FEHR | To do, to make | Je fais mes devoirs. | I do my homework.
vouloir | voo-LWAHR | To want | Je veux un café. | I want a coffee.
pouvoir | poo-VWAHR | To be able to, can | Tu peux m'aider? | Can you help me?
parler | pahr-LAY | To speak | Je parle un peu français. | I speak a little French.
manger | mah~-ZHAY | To eat | Je mange à midi. | I eat at noon.
boire | BWAHR | To drink | Je bois de l'eau. | I drink water.
habiter | ah-bee-TAY | To live | J'habite à Paris. | I live in Paris.
travailler | trah-vah-YAY | To work | Je travaille dans une banque. | I work in a bank.
étudier | ay-tü-DYAY | To study | J'étudie le français. | I study French.
acheter | ahsh-TAY | To buy | J'achète du pain. | I buy bread.
voir | VWAHR | To see | Je vois la télévision. | I watch television.
lire | LEER | To read | Je lis un livre. | I read a book.
écrire | ay-KREER | To write | J'écris un e-mail. | I write an email.
aimer | eh-MAY | To like, to love | J'aime le café. | I like coffee.
prendre | PRAH~DR | To take | Je prends le train. | I take the train.

## feelings | Feelings & Health | 😊 | A1 | Say how you are and what hurts
content | koh~-TAH~ | Happy | Je suis content. | I am happy.
triste | TREEST | Sad | Elle est triste. | She is sad.
fatigué | fah-tee-GAY | Tired | Je suis très fatigué. | I am very tired.
malade | mah-LAHD | Sick | Mon fils est malade. | My son is sick.
avoir faim | ah-vwahr FA~ | To be hungry | J'ai faim. | I am hungry.
avoir soif | ah-vwahr SWAHF | To be thirsty | J'ai soif. | I am thirsty.
avoir froid | ah-vwahr FRWAH | To be cold | J'ai froid. | I am cold.
avoir chaud | ah-vwahr SHOH | To be hot | J'ai chaud. | I am hot.
avoir sommeil | ah-vwahr soh-MEHY | To be sleepy | J'ai sommeil. | I am sleepy.
avoir peur | ah-vwahr PEUR | To be afraid | J'ai peur. | I am afraid.
la douleur | lah doo-LEUR | Pain | J'ai une douleur au dos. | I have a pain in my back.
la tête | lah TEHT | Head | J'ai mal à la tête. | I have a headache.
le ventre | luh VAH~TR | Stomach, belly | J'ai mal au ventre. | I have a stomachache.
le médecin | luh mayd-SA~ | Doctor | J'ai besoin d'un médecin. | I need a doctor.
le médicament | luh may-dee-kah-MAH~ | Medicine | Je prends le médicament. | I take the medicine.
la pharmacie | lah fahr-mah-SEE | Pharmacy | La pharmacie est près d'ici. | The pharmacy is near here.
l'aide | LEHD | Help | J'ai besoin d'aide. | I need help.
ça va bien | sah vah BYA~ | I'm fine | Ça va bien, merci. | I'm fine, thank you.

## shopping | Shopping & Money | 🛍️ | A1 | Ask for things and pay for them
l'argent | lahr-ZHAH~ | Money | Je n'ai pas d'argent. | I don't have money.
le prix | luh PREE | Price | Quel est le prix? | What is the price?
combien ça coûte? | koh~-BYA~ sah KOOT | How much does it cost? | Combien ça coûte, cette chemise? | How much does this shirt cost?
acheter | ahsh-TAY | To buy | Je veux acheter un cadeau. | I want to buy a gift.
payer | peh-YAY | To pay | Je vais payer par carte. | I am going to pay by card.
la carte | lah KAHRT | Card | Vous acceptez les cartes? | Do you accept cards?
les espèces | lay zehs-PEHS | Cash | Je paie en espèces. | I pay in cash.
bon marché | boh~ mahr-SHAY | Cheap | C'est très bon marché. | It is very cheap.
cher | SHEHR | Expensive | C'est très cher. | It is very expensive.
la chemise | lah shuh-MEEZ | Shirt | La chemise est bleue. | The shirt is blue.
les chaussures | lay shoh-SÜR | Shoes | J'ai besoin de nouvelles chaussures. | I need new shoes.
les vêtements | lay veht-MAH~ | Clothes | J'achète des vêtements. | I buy clothes.
le sac | luh SAHK | Bag | Mon sac est noir. | My bag is black.
la taille | lah TAHY | Size | Quelle taille faites-vous? | What size are you?
le cadeau | luh kah-DOH | Gift | C'est un cadeau pour ma mère. | It is a gift for my mother.
le marché | luh mahr-SHAY | Market | Je vais au marché. | I go to the market.
la réduction | lah ray-dük-SYOH~ | Discount | Il y a une réduction aujourd'hui. | There is a discount today.
la monnaie | lah moh-NEH | Change | Vous avez la monnaie? | Do you have change?

## work | Work & School | 💼 | A1 | Jobs, classes and the office
le travail | luh trah-VAHY | Job, work | J'ai un nouveau travail. | I have a new job.
le bureau | luh bü-ROH | Office, desk | Je travaille dans un bureau. | I work in an office.
le patron | luh pah-TROH~ | Boss | Mon patron est gentil. | My boss is kind.
le collègue | luh koh-LEHG | Colleague | Mon collègue m'aide. | My colleague helps me.
la réunion | lah ray-ü-NYOH~ | Meeting | La réunion est à dix heures. | The meeting is at ten.
le professeur | luh proh-feh-SEUR | Teacher | Le professeur est sympathique. | The teacher is friendly.
l'étudiant | lay-tü-DYAH~ | Student (male) | Je suis étudiant. | I am a student.
l'étudiante | lay-tü-DYAH~T | Student (female) | Elle est étudiante. | She is a student.
le cours | luh KOOR | Class | Le cours commence à huit heures. | The class starts at eight.
le livre | luh LEEVR | Book | Je lis un livre. | I read a book.
le cahier | luh kah-YAY | Notebook | J'écris dans mon cahier. | I write in my notebook.
les devoirs | lay duh-VWAHR | Homework | J'ai beaucoup de devoirs. | I have a lot of homework.
l'examen | lehg-zah-MA~ | Exam | L'examen est demain. | The exam is tomorrow.
l'ordinateur | lohr-dee-nah-TEUR | Computer | Je travaille avec l'ordinateur. | I work with the computer.
l'e-mail | lee-MEHL | Email | J'écris un e-mail. | I write an email.
l'ingénieur | la~-zhay-NYEUR | Engineer | Mon père est ingénieur. | My father is an engineer.
le cuisinier | luh kwee-zee-NYAY | Cook, chef | Il est cuisinier. | He is a chef.
l'infirmière | la~-feer-MYEHR | Nurse (female) | Ma soeur est infirmière. | My sister is a nurse.

## home | Home & Things | 🏠 | A1 | Rooms, furniture and everyday objects
la cuisine | lah kwee-ZEEN | Kitchen | La cuisine est petite. | The kitchen is small.
le salon | luh sah-LOH~ | Living room | Je regarde la télé dans le salon. | I watch TV in the living room.
la chambre | lah SHAH~BR | Bedroom | Ma chambre est bleue. | My bedroom is blue.
la salle de bains | lah sahl duh BA~ | Bathroom | La salle de bains est en haut. | The bathroom is upstairs.
la porte | lah PORT | Door | J'ouvre la porte. | I open the door.
la fenêtre | lah fuh-NEHTR | Window | La fenêtre est ouverte. | The window is open.
la table | lah TAHBL | Table | Le livre est sur la table. | The book is on the table.
la chaise | lah SHEHZ | Chair | Il y a quatre chaises. | There are four chairs.
le lit | luh LEE | Bed | Le lit est grand. | The bed is big.
la télévision | lah tay-lay-vee-ZYOH~ | Television | Je regarde la télévision. | I watch television.
le téléphone | luh tay-lay-FUHN | Telephone | Mon téléphone est nouveau. | My phone is new.
la clé | lah KLAY | Key | Je ne trouve pas ma clé. | I can't find my key.
la lumière | lah lü-MYEHR | Light | J'allume la lumière. | I turn on the light.
le jardin | luh zhahr-DA~ | Garden | Le jardin est joli. | The garden is pretty.
le chien | luh SHYA~ | Dog | J'ai un chien. | I have a dog.
le chat | luh SHAH | Cat | Le chat dort. | The cat sleeps.
la voiture | lah vwah-TÜR | Car | Ma voiture est rouge. | My car is red.
l'appartement | lah-pahr-tuh-MAH~ | Apartment | J'habite dans un appartement. | I live in an apartment.
`)
