import { parseGrammarUnits } from '../courseParser'

// French (France), A1. Every quiz has one defensible answer. In multiple choice the FIRST option is correct (the
// parser shuffles). In `reorder` lines the answer is lower case with no punctuation. Questions are written with the
// question mark attached to the last word (no space before it).

export const frenchGrammarUnits = parseGrammarUnits('fr', `
# A1 | Gender & Articles: le, la, un, une | Every noun is masculine or feminine
## explanation
Every French noun is masculine or feminine, and the article in front of it must match.
Definite ("the"): le (masculine), la (feminine), l' (before a vowel or silent h, either gender), les (plural).
Indefinite ("a / an"): un (masculine), une (feminine), des (plural, "some").
Gender is not always predictable, so learn each noun with its article: le livre, la table, le jour, la maison.
Some help: nouns ending in -tion, -té and -ure are usually feminine (la nation, la liberté, la voiture); nouns ending in -age, -ment and -eau are usually masculine (le voyage, le gouvernement, le bureau).
## examples
Le livre est nouveau. | The book is new.
La maison est grande. | The house is big.
J'ai un chien et une chatte. | I have a dog and a (female) cat.
L'ami de Paul est ici. | Paul's friend is here.
## lesson | Choosing le, la, l', un, une
Pick the article that matches the gender: le/un for masculine, la/une for feminine.
Before a vowel or a silent h, le and la both become l': l'ami, l'école, l'homme.
Learn nouns with their articles: un livre, une table.
## quiz
mc | Articles le/la/un/une | Which article means "the" before the feminine noun "maison"? | la | le | un | l'
fill | Articles le/la/un/une | J'ai ___ soeur. (I have a sister.) | une
mc | Noun gender | Which of these nouns is masculine? | le voyage | la nation | la voiture | la liberté
reorder | Articles le/la/un/une | nouveau / livre / est / le | le livre est nouveau
mc | Elision | How do you write "the friend" in French? | l'ami | le ami | la ami | lami

# A1 | Plurals & Agreement | More than one, and adjectives that match
## explanation
Most plurals add an -s that you do not pronounce: le livre → les livres. The article changes: le / la / l' → les, un / une → des.
Nouns ending in -eau or -eu take -x (un bureau → des bureaux); nouns ending in -al become -aux (un journal → des journaux). Nouns already ending in -s, -x or -z do not change.
Adjectives agree with the noun: add -e for the feminine (petit → petite, grand → grande), then -s for the plural (petits, petites). Adjectives that already end in -e do not change in the feminine (rouge, jeune).
Most adjectives come after the noun (une voiture rouge), but a few short common ones come before: petit, grand, bon, beau, jeune, vieux, nouveau (un petit chat, une belle maison).
## examples
Les livres sont nouveaux. | The books are new.
Les maisons sont grandes. | The houses are big.
J'ai deux petits chats. | I have two small cats.
Une voiture rouge est ici. | A red car is here.
## lesson | Plural and feminine
Plural: add -s (silent). -eau/-eu add -x, -al becomes -aux.
Feminine adjective: add -e (grand → grande). Plural adds another -s.
Beauty, age, goodness and size adjectives usually go before the noun.
## quiz
mc | Plural nouns | What is the plural of "le journal"? | les journaux | les journals | les journaus | le journaux
mc | Adjective agreement | Choose the correct adjective: les maisons ___ | grandes | grand | grande | grands
fill | Plural articles | ___ livres sont nouveaux. (The books are new.) | les
mc | Plural nouns | What is the plural of "un bureau" (desk)? | des bureaux | des bureaus | des bureau | les bureau
reorder | Adjective agreement | grandes / sont / maisons / les | les maisons sont grandes

# A1 | Subject Pronouns & Être | I am, you are, he is: the verb "to be"
## explanation
Subject pronouns: je (I), tu (you, informal), il (he), elle (she), on (one, or "we" in everyday speech), nous (we), vous (you, formal or plural), ils (they, masculine or mixed), elles (they, all feminine).
Tu is for friends, family and children; vous is for one person you do not know well (formal) and for any group.
Être is irregular: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont.
Use être for identity, origin, profession, description and the time: Je suis étudiant. Elle est de Paris. Il est médecin.
Je becomes j' before a vowel: j'ai, j'habite. (Je suis does not change.)
After être, a profession usually has no article: Il est médecin.
## examples
Je suis étudiant. | I am a student.
Tu es de Lyon? | Are you from Lyon?
Elle est médecin. | She is a doctor.
Nous sommes amis. | We are friends.
## lesson | Forms of être
suis, es, est, sommes, êtes, sont.
Tu for a friend, vous for a stranger or a group.
Professions come without un/une: Il est médecin.
## quiz
mc | Être | Choose the correct form: Je ___ étudiant. | suis | es | est | sont
mc | Être | Choose the correct form: Nous ___ amis. | sommes | sont | êtes | suis
fill | Être | Elle ___ médecin. (She is a doctor.) | est
reorder | Être | de / suis / france / je | je suis de france
mc | Tu or vous | Which pronoun do you use to address a stranger politely? | vous | tu | il | on

# A1 | Avoir & Il y a | Having, age, and "there is"
## explanation
Avoir (to have) is irregular: j'ai, tu as, il / elle / on a, nous avons, vous avez, ils / elles ont.
French uses avoir to give age: J'ai vingt ans (literally "I have twenty years"). It is also used in a few expressions: avoir faim (to be hungry), avoir soif (to be thirsty), avoir froid (to be cold), avoir chaud (to be hot).
Il y a means "there is" or "there are" and never changes: Il y a un café ici. Il y a trois livres.
## examples
J'ai deux frères. | I have two brothers.
J'ai vingt ans. | I am twenty years old.
Nous avons faim. | We are hungry.
Il y a un café ici. | There is a café here.
## lesson | Avoir and il y a
avoir: ai, as, a, avons, avez, ont.
Age: J'ai … ans. Feelings: avoir faim, soif, froid, chaud.
il y a = there is / there are.
## quiz
mc | Avoir | Choose the correct form: Tu ___ deux frères. | as | ai | a | avons
fill | Avoir | Elle ___ vingt ans. (She is twenty.) | a
mc | Age | How do you say "I am twenty years old"? | J'ai vingt ans. | Je suis vingt ans. | Je vingt ans. | J'ai vingt.
mc | Il y a | How do you say "There are three books"? | Il y a trois livres. | Il est trois livres. | Ils sont trois livres. | Il a trois livres.
reorder | Avoir | faim / nous / avons | nous avons faim

# A1 | Regular -er Verbs | The biggest verb family
## explanation
Most French verbs end in -er. Drop -er and add the endings: -e, -es, -e, -ons, -ez, -ent.
parler (to speak): je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.
The -e, -es and -ent endings are silent, so parle, parles and parlent sound the same.
Before a vowel, je becomes j': j'aime, j'habite, j'étudie.
Other common -er verbs: aimer (to like, to love), habiter (to live), travailler (to work), manger (to eat), regarder (to watch), étudier (to study).
## examples
Je parle français. | I speak French.
Elle travaille à Paris. | She works in Paris.
Nous habitons à Lyon. | We live in Lyon.
J'aime le café. | I like coffee.
## lesson | The -er endings
parler: parle, parles, parle, parlons, parlez, parlent.
Je + vowel → j': j'aime, j'habite.
## quiz
mc | -er verbs | Choose the correct form: Je ___ français. (parler) | parle | parles | parlons | parlez
mc | -er verbs | Choose the correct form: Elle ___ à Paris. (travailler) | travaille | travailles | travaillons | travaillez
fill | -er verbs | Nous ___ à Lyon. (habiter) | habitons
fill | -er verbs | Vous ___ français. (parler) | parlez
reorder | -er verbs | le / j'aime / café | j'aime le café

# A1 | Aller, Faire & Vouloir | Going, doing, wanting, and the near future
## explanation
Aller (to go): je vais, tu vas, il va, nous allons, vous allez, ils vont.
Faire (to do, to make): je fais, tu fais, il fait, nous faisons, vous faites, ils font.
Vouloir (to want): je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent. A polite request is je voudrais (I would like).
Aller + infinitive is the near future: Je vais manger (I'm going to eat). Nous allons voyager.
## examples
Je vais à l'école. | I go to school.
Qu'est-ce que tu fais? | What are you doing?
Je veux un café. | I want a coffee.
Je vais manger. | I am going to eat.
## lesson | Aller, faire, vouloir
aller: vais, vas, va, allons, allez, vont.
faire: fais, fais, fait, faisons, faites, font.
vouloir: veux, veux, veut, voulons, voulez, veulent.
aller + infinitive = going to do something.
## quiz
mc | Aller | Choose the correct form: Nous ___ au cinéma. | allons | allez | vais | vont
mc | Faire | Choose the correct form: Vous ___ du sport. | faites | faisez | faisons | font
fill | Vouloir | Je ___ un café. (I want a coffee.) | veux
mc | Near future | How do you say "I am going to eat"? | Je vais manger. | Je vais mange. | Je suis manger. | Je mange aller.
reorder | Near future | voyager / vais / je | je vais voyager

# A1 | Questions | Asking in French
## explanation
There are three common ways to ask a yes/no question.
1. Raise your voice at the end of a statement: Tu parles français?
2. Put est-ce que before the statement: Est-ce que tu parles français?
3. Invert the verb and pronoun (formal, written): Parlez-vous français?
Question words: qui (who), que / qu'est-ce que (what), où (where), quand (when), comment (how), pourquoi (why), combien (how much, how many).
Question words go at the start (Où habites-tu?) or at the end in casual speech (Tu habites où?).
Answer a "why" question with parce que (because).
## examples
Tu parles français? | Do you speak French?
Est-ce que tu habites à Paris? | Do you live in Paris?
Où est la gare? | Where is the station?
Combien ça coûte? | How much does it cost?
## lesson | Three ways to ask
Rising intonation, est-ce que, or inversion.
Question words: qui, que, où, quand, comment, pourquoi, combien.
Pourquoi? → Parce que.
## quiz
mc | Question words | Which word means "where"? | où | quand | qui | comment
mc | Questions | Which sentence is a correct yes/no question with est-ce que? | Est-ce que tu parles français? | Tu est-ce que parles français? | Est-ce que parles tu français? | Parles est-ce que tu français?
fill | Question words | ___ habites-tu? (Where do you live?) | où
mc | Because | How do you say "because" in French? | parce que | pourquoi | puisque | pour
reorder | Questions | tu / est-ce / que / parles / français | est-ce que tu parles français

# A1 | Negation | Saying no: ne … pas
## explanation
To make a sentence negative, put ne before the verb and pas after it: Je ne parle pas anglais.
Before a vowel or silent h, ne becomes n': Je n'aime pas le café. Elle n'a pas faim.
Other negatives follow the same pattern: ne … jamais (never), ne … rien (nothing), ne … plus (no longer).
After a negation, un, une and des change to de (or d' before a vowel): J'ai un frère. → Je n'ai pas de frère.
In everyday speech people often drop ne (Je parle pas anglais), but always write it in standard French.
## examples
Je ne parle pas anglais. | I don't speak English.
Elle n'a pas faim. | She is not hungry.
Je n'ai pas de frère. | I don't have a brother.
Nous ne mangeons jamais de viande. | We never eat meat.
## lesson | ne … pas
ne + verb + pas. ne → n' before a vowel.
After a negative: un / une / des → de / d'.
ne … jamais, ne … rien, ne … plus.
## quiz
mc | Negation | How do you say "I don't speak English"? | Je ne parle pas anglais. | Je parle ne pas anglais. | Je ne pas parle anglais. | Je pas ne parle anglais.
mc | Negation | Choose the correct form: Elle ___ pas faim. | n'a | ne a | n'est | ne ont
fill | Negation after un/une | Je n'ai pas ___ frère. (I don't have a brother.) | de
mc | Negation | Which word means "never" in a ne … sentence? | jamais | rien | plus | pas
reorder | Negation | pas / n'aime / je / le / café | je n'aime pas le café

# A1 | Prepositions & Contractions | à, de, en, dans, chez, and au / du
## explanation
à means "to" or "at" and de means "of" or "from". They merge with le and les: à + le = au, à + les = aux, de + le = du, de + les = des. With la and l' nothing changes: à la gare, à l'école, de la ville.
Je vais au marché. Je viens du Canada. Je parle aux enfants. Un livre de la bibliothèque.
Cities take à (à Paris, à Lyon). Feminine countries take en (en France, en Italie), masculine countries take au (au Canada, au Japon), plural countries aux (aux États-Unis).
Other useful prepositions: dans (in), sur (on), sous (under), devant (in front of), derrière (behind), avec (with), pour (for), chez (at someone's place: chez moi, chez le médecin).
## examples
Je vais au marché. | I am going to the market.
Je viens du Canada. | I come from Canada.
J'habite en France. | I live in France.
Nous allons chez Paul. | We are going to Paul's house.
## lesson | Contractions and places
à + le = au; à + les = aux; de + le = du; de + les = des.
Cities: à. Feminine countries: en. Masculine countries: au. Plural: aux.
chez = at the home or place of someone.
## quiz
mc | Contractions | Choose the correct form: Je vais ___ marché. | au | à le | à la | du
mc | Contractions | Choose the correct form: Je viens ___ Canada. | du | de le | de la | au
fill | Countries | J'habite ___ France. (I live in France.) | en
mc | Countries | How do you say "I live in the United States"? | J'habite aux États-Unis. | J'habite en États-Unis. | J'habite au États-Unis. | J'habite à États-Unis.
reorder | Prepositions | chez / allons / nous / paul | nous allons chez paul

# A1 | Numbers, Days & Time | Counting, the week, and what time it is
## explanation
Numbers: 0 zéro, 1 un, 2 deux, 3 trois, 4 quatre, 5 cinq, 6 six, 7 sept, 8 huit, 9 neuf, 10 dix, 11 onze, 12 douze, 13 treize, 14 quatorze, 15 quinze, 16 seize, 17 dix-sept, 18 dix-huit, 19 dix-neuf, 20 vingt, 21 vingt et un, 22 vingt-deux, 30 trente, 40 quarante, 50 cinquante, 60 soixante, 70 soixante-dix, 80 quatre-vingts, 90 quatre-vingt-dix, 100 cent.
Days of the week (not capitalised): lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.
Time uses il est: Il est une heure. Il est trois heures. Il est trois heures et quart (quarter past). Il est trois heures et demie (half past). Il est quatre heures moins le quart (quarter to). Il est midi (noon) and minuit (midnight).
Ask: Quelle heure est-il? To say at what time: à huit heures.
## examples
Il est trois heures. | It is three o'clock.
Il est une heure et demie. | It is half past one.
Aujourd'hui, c'est lundi. | Today is Monday.
Le cours est à huit heures. | The class is at eight.
## lesson | Time and days
Il est une heure (singular), il est deux heures… (plural heures).
et quart = quarter past, et demie = half past, moins le quart = quarter to.
Days are written in lower case. 70 is soixante-dix and 80 is quatre-vingts.
## quiz
mc | Numbers | How do you say "fifteen"? | quinze | quatorze | cinquante | seize
mc | Telling time | How do you say "It is one o'clock"? | Il est une heure. | Il est un heure. | Ils sont une heure. | Il est une heures.
fill | Telling time | Il est trois heures et ___. (half past three) | demie
mc | Days | Which day is "Wednesday"? | mercredi | mardi | jeudi | vendredi
reorder | Telling time | est / trois / il / heures | il est trois heures
`)
