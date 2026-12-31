import { parseGrammarUnits } from '../courseParser'

// Standard Italian, A1. Every quiz has one defensible answer. In multiple choice the FIRST option is correct (the
// parser shuffles). In `reorder` lines the answer is lower case with no punctuation.

export const italianGrammarUnits = parseGrammarUnits('it', `
# A1 | Gender & Articles: il, lo, la, un, una | Every noun is masculine or feminine
## explanation
Every Italian noun is masculine or feminine, and the article in front of it must match. Most nouns ending in -o are masculine and most ending in -a are feminine; nouns ending in -e can be either (il nome is masculine, la notte is feminine).
Definite ("the"), masculine singular: il before most consonants (il libro), lo before s + consonant, z, gn, ps and y (lo studente, lo zio), and l' before a vowel (l'amico).
Definite, feminine singular: la before a consonant (la casa) and l' before a vowel (l'amica).
Indefinite ("a / an"): un (masculine; un libro, un amico), uno (before s + consonant, z, gn; uno studente), una (feminine; una casa) and un' before a feminine noun starting with a vowel (un'amica). Never write un' before a masculine noun.
Learn each noun with its article.
## examples
Il libro è nuovo. | The book is new.
La casa è grande. | The house is big.
Ho un amico e un'amica. | I have a (male) friend and a (female) friend.
Lo studente è qui. | The student is here.
## lesson | Choosing the article
il / un for most masculine nouns; lo / uno before s + consonant and z; l' before a vowel.
la / una for feminine nouns; l' / un' before a vowel.
Learn each noun with its article: il libro, la casa, lo studente.
## quiz
mc | Articles il/lo/la | Which article means "the" before the feminine noun "casa"? | la | il | lo | un
fill | Articles il/lo/la | Ho ___ sorella. (I have a sister.) | una
mc | Articles il/lo/la | Which is correct? ___ studente | lo | il | la | l'
reorder | Articles il/lo/la | nuovo / libro / è / il | il libro è nuovo
mc | Elision | How do you say "a (female) friend"? | un'amica | un amica | una amica | uno amica

# A1 | Plurals & Agreement | More than one, and adjectives that match
## explanation
Most plurals change the final vowel: -o → -i (libro → libri), -a → -e (casa → case), -e → -i (nome → nomi).
Nouns ending in an accented vowel and foreign words do not change: la città → le città, il caffè → i caffè, il film → i film.
Words in -ca and -ga take -che and -ghe (amica → amiche); words in -co and -go usually take -chi and -ghi (lago → laghi) — learn the exceptions as you meet them.
The articles change too: il → i, lo → gli, l' (masculine) → gli, la → le, l' (feminine) → le, un/uno/una → no plural (use dei/delle or nothing).
Adjectives agree in gender and number: un libro nuovo, una casa nuova, dei libri nuovi, delle case nuove. Adjectives ending in -e have one form for both genders (grande, facile): un libro facile, una casa grande; plural -i.
Most adjectives come after the noun.
## examples
I libri sono nuovi. | The books are new.
Le case sono grandi. | The houses are big.
Ho due gatti neri. | I have two black cats.
Gli amici sono qui. | The friends are here.
## lesson | Plural and agreement
Plural: -o → -i, -a → -e, -e → -i. Accented nouns do not change.
Articles: il → i, lo and l' (m) → gli, la and l' (f) → le.
Adjectives match gender and number; adjectives in -e have one form for both genders.
## quiz
mc | Plural nouns | What is the plural of "la casa"? | le case | le casi | la case | le casa
mc | Plural nouns | What is the plural of "il libro"? | i libri | i libre | gli libri | il libri
fill | Plural articles | ___ amici sono qui. (The friends are here.) | gli
mc | Adjective agreement | Choose the correct adjective: le case ___ | grandi | grande | grando | grandas
reorder | Adjective agreement | grandi / case / sono / le | le case sono grandi

# A1 | Pronouns & Essere | I am, you are, he is: the verb "to be"
## explanation
Subject pronouns: io (I), tu (you, informal), lui (he), lei (she), Lei (you, formal), noi (we), voi (you all), loro (they).
Italian usually drops the subject pronoun, because the verb ending shows who is speaking: Sono Anna, not Io sono Anna. Use the pronoun for emphasis or contrast.
Essere is irregular: io sono, tu sei, lui / lei è, noi siamo, voi siete, loro sono.
Use essere for identity, origin, profession, description and time: Sono studente. Sono di Roma. È medico.
Professions usually have no article after essere: Lei è insegnante.
## examples
Sono studente. | I am a student.
Sei di Milano? | Are you from Milan?
Lei è medico. | She is a doctor.
Siamo amici. | We are friends.
## lesson | Forms of essere
sono, sei, è, siamo, siete, sono.
Use tu for friends and Lei for a stranger or someone older.
The pronoun is usually dropped: Sono Anna.
## quiz
mc | Essere | Choose the correct form: Io ___ studente. | sono | sei | è | siamo
mc | Essere | Choose the correct form: Noi ___ amici. | siamo | siete | sono | sei
fill | Essere | Lei ___ medico. (She is a doctor.) | è
reorder | Essere | di / sono / roma | sono di roma
mc | Tu or Lei | Which pronoun is the formal "you"? | Lei | tu | lui | voi

# A1 | Avere & C'è | Having, age, and "there is"
## explanation
Avere (to have) is irregular: io ho, tu hai, lui / lei ha, noi abbiamo, voi avete, loro hanno. The h is silent, and it keeps ho, hai, ha, hanno apart from o (or), ai (to the), a (to), anno (year).
Italian gives age with avere: Ho venti anni ("I have twenty years"). It also uses avere for many feelings: avere fame (to be hungry), sete (thirsty), freddo (cold), caldo (hot), sonno (sleepy), paura (afraid).
C'è means "there is" and ci sono means "there are": C'è un bar qui. Ci sono tre libri.
## examples
Ho due fratelli. | I have two brothers.
Ho venti anni. | I am twenty years old.
Abbiamo fame. | We are hungry.
C'è un bar qui. | There is a café here.
## lesson | Avere and c'è
avere: ho, hai, ha, abbiamo, avete, hanno.
Age and feelings with avere: Ho venti anni. Ho fame. Ho sete.
c'è (there is), ci sono (there are).
## quiz
mc | Avere | Choose the correct form: Tu ___ due fratelli. | hai | ho | ha | abbiamo
fill | Avere | Lei ___ venti anni. (She is twenty.) | ha
mc | Age | How do you say "I am twenty years old"? | Ho venti anni. | Sono venti anni. | Ho venti. | Io venti anni.
mc | C'è and ci sono | How do you say "There are three books"? | Ci sono tre libri. | C'è tre libri. | Sono tre libri. | Hanno tre libri.
reorder | Avere | fame / abbiamo | abbiamo fame

# A1 | Regular -are Verbs | The biggest verb family
## explanation
Italian verbs end in -are, -ere or -ire. Drop the ending and add the one that matches the subject. For -are verbs: -o, -i, -a, -iamo, -ate, -ano.
parlare (to speak): parlo, parli, parla, parliamo, parlate, parlano.
Other common -are verbs: abitare (to live), lavorare (to work), studiare (to study), mangiare (to eat), comprare (to buy), cantare (to sing).
The pronoun is optional: Parlo italiano. Parlo means "I speak".
Verbs in -iare keep one i: studio, studi, studia, studiamo, studiate, studiano. Verbs in -care and -gare add an h before i and e: pago, paghi, paga.
## examples
Parlo italiano. | I speak Italian.
Lei lavora in una banca. | She works in a bank.
Studiamo l'italiano. | We study Italian.
Abito a Roma. | I live in Rome.
## lesson | The -are endings
parlare: parlo, parli, parla, parliamo, parlate, parlano.
The ending shows the subject, so the pronoun is optional.
## quiz
mc | -are verbs | Choose the correct form: Io ___ italiano. (parlare) | parlo | parli | parla | parlano
mc | -are verbs | Choose the correct form: Lei ___ in una banca. (lavorare) | lavora | lavoro | lavori | lavorano
fill | -are verbs | Noi ___ a Roma. (abitare) | abitiamo
fill | -are verbs | Tu ___ italiano. (parlare) | parli
reorder | -are verbs | italiano / parlo | parlo italiano

# A1 | Regular -ere and -ire Verbs | Two more families
## explanation
-ere verbs: -o, -i, -e, -iamo, -ete, -ono. leggere (to read): leggo, leggi, legge, leggiamo, leggete, leggono.
-ire verbs come in two groups. Group 1: -o, -i, -e, -iamo, -ite, -ono. dormire (to sleep): dormo, dormi, dorme, dormiamo, dormite, dormono.
Group 2 (many verbs, such as finire, capire, preferire) adds -isc- in the io, tu, lui and loro forms: finire: finisco, finisci, finisce, finiamo, finite, finiscono.
Other common verbs: vedere (to see), scrivere (to write), vivere (to live), prendere (to take), aprire (to open), partire (to leave).
## examples
Leggo un libro. | I read a book.
Dove dormi? | Where do you sleep?
Il film finisce alle dieci. | The film ends at ten.
Non capisco. | I don't understand.
## lesson | The -ere and -ire endings
leggere: leggo, leggi, legge, leggiamo, leggete, leggono.
dormire: dormo, dormi, dorme, dormiamo, dormite, dormono.
finire adds -isc-: finisco, finisci, finisce, finiamo, finite, finiscono.
## quiz
mc | -ere verbs | Choose the correct form: Io ___ un libro. (leggere) | leggo | leggi | legge | leggono
mc | -ire verbs | Choose the correct form: Loro ___ a casa. (dormire) | dormono | dorme | dormo | dormite
fill | -ire verbs | Lui ___ alle dieci. (finire) | finisce
fill | -ere verbs | Noi ___ il giornale. (leggere) | leggiamo
reorder | -ire verbs | capisco / non | non capisco

# A1 | Andare, Fare, Volere & Potere | Going, doing, wanting and being able to
## explanation
Andare (to go): vado, vai, va, andiamo, andate, vanno. Use a + a city (Vado a Roma) and in + a country or place (Vado in Italia, Vado in banca).
Fare (to do, to make): faccio, fai, fa, facciamo, fate, fanno.
Volere (to want): voglio, vuoi, vuole, vogliamo, volete, vogliono. A polite request is vorrei (I would like): Vorrei un caffè, per favore.
Potere (can, may): posso, puoi, può, possiamo, potete, possono.
Volere and potere are followed by an infinitive: Voglio mangiare. Posso entrare?
## examples
Vado a scuola. | I go to school.
Che cosa fai? | What are you doing?
Voglio un caffè. | I want a coffee.
Posso aiutarti? | Can I help you?
## lesson | Four irregular verbs
andare: vado, vai, va, andiamo, andate, vanno.
fare: faccio, fai, fa, facciamo, fate, fanno.
volere: voglio, vuoi, vuole, vogliamo, volete, vogliono.
potere: posso, puoi, può, possiamo, potete, possono.
## quiz
mc | Andare | Choose the correct form: Noi ___ al cinema. | andiamo | andate | vado | vanno
mc | Fare | Choose the correct form: Voi ___ lo sport. | fate | fai | fanno | facciamo
fill | Volere | Io ___ un caffè. (I want a coffee.) | voglio
mc | Polite request | How do you say "I would like a coffee" politely? | Vorrei un caffè. | Voglio un caffè. | Voglio caffè. | Vuoi un caffè.
reorder | Volere | mangiare / voglio | voglio mangiare

# A1 | Questions & Negation | Asking, and saying no
## explanation
Yes/no questions keep the statement word order, with a rising voice: Parli italiano? There is no word like "do" in Italian.
Question words: chi (who), che or cosa (what), dove (where), quando (when), come (how), perché (why), quanto (how much), quale (which). Perché (why, and also because) is written with an accent.
Answer a perché question with perché too: Perché studi italiano? Perché lavoro in Italia.
Negation: put non before the verb: Non parlo inglese. Add niente (nothing), mai (never) or nessuno (nobody) after the verb, and keep non: Non voglio niente. Non vado mai al cinema.
## examples
Dove abiti? | Where do you live?
Come ti chiami? | What is your name?
Non ho fame. | I am not hungry.
Perché studi italiano? | Why do you study Italian?
## lesson | Asking and negating
Rising voice makes a yes/no question: Hai un gatto?
Question words: chi, che, dove, quando, come, perché, quanto.
Negative: non + verb. With niente, mai, nessuno, keep non before the verb.
## quiz
mc | Question words | Which word means "where"? | dove | quando | chi | come
mc | Negation | How do you say "I don't speak English"? | Non parlo inglese. | Parlo non inglese. | No parlo inglese. | Non inglese parlo.
fill | Question words | ___ abiti? (Where do you live?) | dove
mc | Double negation | How do you say "I don't want anything"? | Non voglio niente. | Voglio niente. | Non voglio qualcosa. | Niente non voglio.
reorder | Negation | fame / non / ho | non ho fame

# A1 | Prepositions & Contractions | a, di, da, in, and al / nel / del
## explanation
The common prepositions are a (to, at), di (of, from), da (from, at someone's place), in (in), con (with), su (on), per (for), tra or fra (between, in).
With a definite article, a, di, da, in and su merge with it: a + il = al, a + la = alla, a + l' = all'; di + il = del, di + la = della; da + il = dal, da + la = dalla; in + il = nel, in + la = nella; su + il = sul, su + la = sulla. Plural: ai, alle; dei, delle; dai, dalle; nei, nelle; sui, sulle.
con and per usually stay separate: con il libro, per la mamma.
Cities take a (a Roma); countries take in (in Italia). Use a for the time: alle otto.
## examples
Vado al mercato. | I go to the market.
Vengo dalla Francia. | I come from France.
Abito in Italia. | I live in Italy.
Il libro è nella borsa. | The book is in the bag.
## lesson | Merging prepositions
a + il = al, a + la = alla; di + il = del; da + il = dal; in + il = nel, in + la = nella.
Cities: a. Countries: in.
con and per stay separate.
## quiz
mc | Contractions | Choose the correct form: Vado ___ mercato. | al | a il | alla | del
mc | Contractions | Choose the correct form: Il libro è ___ borsa. | nella | in la | nel | alla
fill | Countries | Abito ___ Italia. (I live in Italy.) | in
mc | Cities | How do you say "I live in Rome"? | Abito a Roma. | Abito in Roma. | Abito di Roma. | Abito da Roma.
reorder | Prepositions | mercato / al / vado | vado al mercato

# A1 | Numbers, Days & Time | Counting, the week, and what time it is
## explanation
Numbers: 0 zero, 1 uno, 2 due, 3 tre, 4 quattro, 5 cinque, 6 sei, 7 sette, 8 otto, 9 nove, 10 dieci, 11 undici, 12 dodici, 13 tredici, 14 quattordici, 15 quindici, 16 sedici, 17 diciassette, 18 diciotto, 19 diciannove, 20 venti, 21 ventuno, 30 trenta, 40 quaranta, 50 cinquanta, 100 cento.
Days of the week (not capitalised): lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica.
Telling time: Che ore sono? or Che ora è? È l'una (one o'clock, singular). Sono le due, le tre… (plural). Sono le tre e un quarto (3:15). Sono le tre e mezza (3:30). Sono le quattro meno un quarto (3:45). Midday is mezzogiorno and midnight is mezzanotte.
To say at what time: alle otto (at eight), all'una (at one).
## examples
Sono le tre. | It is three o'clock.
È l'una e mezza. | It is half past one.
Oggi è lunedì. | Today is Monday.
Il corso è alle otto. | The class is at eight.
## lesson | Time and days
È l'una (singular). Sono le due, le tre… (plural).
e un quarto = quarter past, e mezza = half past, meno un quarto = quarter to.
Days are written in lower case.
## quiz
mc | Numbers | How do you say "fifteen"? | quindici | quattordici | cinquanta | sedici
mc | Telling time | How do you say "It is one o'clock"? | È l'una. | Sono l'una. | È le una. | Sono le una.
fill | Telling time | Sono le tre e ___. (half past three) | mezza
mc | Days | Which day is "Wednesday"? | mercoledì | martedì | giovedì | venerdì
reorder | Telling time | sono / tre / le | sono le tre
`)
