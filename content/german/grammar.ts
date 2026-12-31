import { parseGrammarUnits } from '../courseParser'

// Standard German, A1. Every quiz has one defensible answer. In multiple choice the FIRST option is correct (the
// parser shuffles). In `reorder` lines the answer is lower case with no punctuation. German nouns are capitalised in
// the explanations but typed answers are not case sensitive. The letter ß is avoided in typed answers.

export const germanGrammarUnits = parseGrammarUnits('de', `
# A1 | Gender & Articles: der, die, das | Every noun is masculine, feminine or neuter
## explanation
Every German noun has one of three genders, and the article shows which: der (masculine), die (feminine), das (neuter). The plural article is die for all genders.
Indefinite ("a / an"): ein (masculine and neuter), eine (feminine). There is no plural of ein.
All nouns are written with a capital letter: der Hund, die Katze, das Haus.
Gender is not always predictable, so learn each noun with its article. Some help: nouns ending in -ung, -heit, -keit and -ion are feminine (die Zeitung, die Freiheit); nouns ending in -chen and -lein are neuter (das Mädchen); the days, months and seasons are masculine (der Montag, der Sommer).
## examples
Der Hund ist groß. | The dog is big.
Die Katze ist klein. | The cat is small.
Das Haus ist neu. | The house is new.
Ich habe eine Schwester. | I have a sister.
## lesson | Choosing der, die, das
Masculine: der / ein. Feminine: die / eine. Neuter: das / ein. Plural: die.
Learn every noun with its article: der Tisch, die Tür, das Buch.
Nouns in -ung, -heit, -keit are feminine; nouns in -chen are neuter.
## quiz
mc | Articles der/die/das | Which article goes with "Tür" (door)? | die | der | das | ein
mc | Noun gender | Which of these nouns is neuter? | das Mädchen | die Zeitung | der Montag | die Freiheit
fill | Articles der/die/das | ___ Buch ist neu. (The book is new.) | das
fill | Indefinite article | Ich habe ___ Schwester. (I have a sister.) | eine
reorder | Articles der/die/das | neu / ist / das / haus | das haus ist neu

# A1 | Plurals & Capital Letters | Plural forms and why nouns start with a capital
## explanation
German nouns form their plural in several ways, so learn the plural with each noun: die Frau → die Frauen, der Tag → die Tage, das Kind → die Kinder, das Auto → die Autos, der Bruder → die Brüder (with an umlaut), das Haus → die Häuser, die Stadt → die Städte.
The most common endings are -e, -en, -er and -s, and many nouns add an umlaut (a → ä, o → ö, u → ü).
The article is always die in the plural: die Kinder, die Autos.
Every noun is capitalised, even in the middle of a sentence: Ich habe einen Hund.
After sein, an adjective does not change: Das Haus ist groß. Die Häuser sind groß.
## examples
Die Frauen sind hier. | The women are here.
Ich habe zwei Brüder. | I have two brothers.
Die Kinder spielen im Garten. | The children play in the garden.
Die Häuser sind groß. | The houses are big.
## lesson | Learning plurals
Learn the plural with each noun: Frau → Frauen, Tag → Tage, Kind → Kinder, Auto → Autos.
Umlaut plurals: Bruder → Brüder, Haus → Häuser, Stadt → Städte.
Plural article: die. All nouns start with a capital letter.
## quiz
mc | Plural nouns | What is the plural of "das Kind"? | die Kinder | die Kinden | die Kinds | das Kinder
mc | Plural nouns | What is the plural of "der Bruder"? | die Brüder | die Bruders | die Bruden | die Bruder
fill | Plural articles | ___ Frauen sind hier. (The women are here.) | die
mc | Capital letters | Which sentence is written correctly? | Ich habe einen Hund. | ich habe einen hund. | Ich habe einen hund. | ich habe einen Hund.
reorder | Plural nouns | sind / die / groß / häuser | die häuser sind groß

# A1 | Pronouns & Sein | I am, you are, he is: the verb "to be"
## explanation
Subject pronouns: ich (I), du (you, informal singular), er (he), sie (she), es (it), wir (we), ihr (you, informal plural), sie (they), Sie (you, formal, always capitalised).
Use du for friends, family and children, and Sie for people you do not know well. Sie takes the same verb form as "they".
Sein is irregular: ich bin, du bist, er / sie / es ist, wir sind, ihr seid, sie / Sie sind.
Use sein for identity, origin, profession and description: Ich bin Student. Sie ist aus Berlin. Er ist Arzt.
After sein, a profession usually has no article: Sie ist Lehrerin.
## examples
Ich bin Student. | I am a student.
Bist du aus Wien? | Are you from Vienna?
Sie ist Ärztin. | She is a doctor.
Wir sind Freunde. | We are friends.
## lesson | Forms of sein
bin, bist, ist, sind, seid, sind.
du for a friend, Sie for a stranger.
Professions come without ein/eine: Er ist Arzt.
## quiz
mc | Sein | Choose the correct form: Ich ___ Student. | bin | bist | ist | sind
mc | Sein | Choose the correct form: Wir ___ Freunde. | sind | seid | ist | bin
fill | Sein | Sie ___ Ärztin. (She is a doctor.) | ist
reorder | Sein | aus / ich / bin / deutschland | ich bin aus deutschland
mc | Du or Sie | Which pronoun do you use to address a stranger politely? | Sie | du | ihr | er

# A1 | Haben & Es gibt | Having, age, and "there is"
## explanation
Haben (to have) is irregular: ich habe, du hast, er / sie / es hat, wir haben, ihr habt, sie / Sie haben.
German gives age with sein, not haben: Ich bin zwanzig Jahre alt (or just Ich bin zwanzig).
To express hunger or thirst, use haben: Ich habe Hunger. Ich habe Durst.
Es gibt means "there is" or "there are" and does not change: Es gibt ein Café hier. Es gibt drei Bücher.
## examples
Ich habe zwei Brüder. | I have two brothers.
Ich bin zwanzig Jahre alt. | I am twenty years old.
Wir haben Hunger. | We are hungry.
Es gibt ein Café hier. | There is a café here.
## lesson | Haben and es gibt
haben: habe, hast, hat, haben, habt, haben.
Age: Ich bin … Jahre alt.
Hunger and thirst: Ich habe Hunger, Ich habe Durst.
es gibt = there is / there are.
## quiz
mc | Haben | Choose the correct form: Du ___ zwei Brüder. | hast | habe | hat | haben
fill | Haben | Sie ___ eine Schwester. (She has a sister.) | hat
mc | Age | How do you say "I am twenty years old"? | Ich bin zwanzig Jahre alt. | Ich habe zwanzig Jahre alt. | Ich bin zwanzig Jahre. | Ich habe zwanzig.
mc | Es gibt | How do you say "There are three books"? | Es gibt drei Bücher. | Es ist drei Bücher. | Es hat drei Bücher. | Es sind drei Bücher.
reorder | Haben | hunger / wir / haben | wir haben hunger

# A1 | Regular Verbs in the Present | Most verbs follow one pattern
## explanation
Take the infinitive (ending -en), drop -en to get the stem, and add the endings: -e, -st, -t, -en, -t, -en.
wohnen (to live): ich wohne, du wohnst, er wohnt, wir wohnen, ihr wohnt, sie wohnen.
If the stem ends in -t or -d, add an extra e before -st and -t: arbeiten → du arbeitest, er arbeitet.
A few common verbs change their vowel in the du and er forms: sprechen → du sprichst, er spricht; essen → du isst, er isst; fahren → du fährst, er fährt; lesen → du liest, er liest.
German has only one present tense: Ich wohne in Berlin means both "I live in Berlin" and "I am living in Berlin".
## examples
Ich wohne in Berlin. | I live in Berlin.
Sie arbeitet in einer Bank. | She works in a bank.
Wir lernen Deutsch. | We are learning German.
Er spricht Englisch. | He speaks English.
## lesson | The present tense endings
wohnen: wohne, wohnst, wohnt, wohnen, wohnt, wohnen.
Stem in -t or -d: add -e (du arbeitest).
Vowel changes: sprechen → spricht, essen → isst, fahren → fährt.
## quiz
mc | Present tense | Choose the correct form: Ich ___ in Berlin. (wohnen) | wohne | wohnst | wohnt | wohnen
mc | Present tense | Choose the correct form: Er ___ in einer Bank. (arbeiten) | arbeitet | arbeitt | arbeitest | arbeiten
fill | Present tense | Wir ___ Deutsch. (lernen) | lernen
fill | Present tense | Du ___ Englisch. (sprechen) | sprichst
reorder | Present tense | in / ich / wohne / berlin | ich wohne in berlin

# A1 | Word Order & Questions | The verb comes second
## explanation
In a statement, the conjugated verb is always in second position: Ich lerne heute Deutsch. If you start with something else, the subject moves after the verb: Heute lerne ich Deutsch.
A yes/no question puts the verb first: Lernst du Deutsch?
Question words (W-Fragen) come first, then the verb: wer (who), was (what), wo (where), wann (when), wie (how), warum (why), woher (where from), wohin (where to). Wo wohnst du? Woher kommst du?
Answer a warum question with weil (because), which sends the verb to the end: Ich lerne Deutsch, weil ich in Berlin arbeite.
## examples
Heute lerne ich Deutsch. | Today I am learning German.
Lernst du Deutsch? | Are you learning German?
Wo wohnst du? | Where do you live?
Woher kommst du? | Where are you from?
## lesson | Verb second
Statement: the verb is second. Yes/no question: the verb is first.
W-question: question word, then verb, then subject.
Question words: wer, was, wo, wann, wie, warum, woher, wohin.
## quiz
mc | Question words | Which word means "where"? | wo | wer | wann | wie
mc | Verb second | Which sentence is correct? | Heute lerne ich Deutsch. | Heute ich lerne Deutsch. | Ich heute lerne Deutsch. | Lerne heute ich Deutsch.
fill | Question words | ___ wohnst du? (Where do you live?) | wo
mc | Yes/no questions | Which sentence is a correct yes/no question? | Sprichst du Deutsch? | Sprichst Deutsch du? | Du Deutsch sprichst? | Deutsch du sprichst?
reorder | Word order | ich / heute / lerne / deutsch | heute lerne ich deutsch

# A1 | Negation: nicht & kein | Saying no
## explanation
Use kein to negate a noun that has ein / eine or no article: Ich habe ein Auto → Ich habe kein Auto. Ich habe Zeit → Ich habe keine Zeit.
Kein takes the same endings as ein: kein (masculine and neuter), keine (feminine and plural). In the accusative masculine it is keinen.
Use nicht to negate a verb, an adjective, or a whole sentence: Ich komme nicht. Das ist nicht gut. Ich verstehe das nicht.
Position: nicht usually comes at the end of the sentence for the whole sentence, and before the word it negates (an adjective or a place): Er ist nicht müde. Ich wohne nicht in Berlin.
Answers: Ja (yes), nein (no), doch (yes, to contradict a negative question).
## examples
Ich habe kein Auto. | I don't have a car.
Das ist nicht gut. | That is not good.
Ich verstehe das nicht. | I don't understand that.
Ich habe keine Schwester. | I don't have a sister.
## lesson | kein or nicht?
kein + noun (kein Auto, keine Zeit). nicht + verb, adjective or the whole sentence.
kein has the same endings as ein: keine (f/pl), keinen (m accusative).
## quiz
mc | kein or nicht | Choose the correct word: Ich habe ___ Auto. | kein | nicht | keine | keinen
mc | kein or nicht | Choose the correct word: Das ist ___ gut. | nicht | kein | keine | keinen
fill | kein | Ich habe ___ Zeit. (I have no time.) | keine
mc | Negation | How do you say "I don't understand that"? | Ich verstehe das nicht. | Ich verstehe das kein. | Ich nicht verstehe das. | Ich verstehe nicht das.
reorder | Negation | gut / das / nicht / ist | das ist nicht gut

# A1 | The Accusative Case | Direct objects: der becomes den
## explanation
The subject of a sentence is in the nominative. The direct object (the thing or person something happens to) is in the accusative.
Only the masculine changes: der → den, ein → einen, kein → keinen. Feminine, neuter and plural stay the same: die, das, die; eine, ein.
Ich sehe den Mann. (der Mann) Ich habe einen Hund. (der Hund) Ich kaufe das Buch. Ich habe eine Schwester.
Pronouns change too: ich → mich, du → dich, er → ihn, sie → sie, es → es, wir → uns, ihr → euch. Ich sehe ihn. Ich liebe dich.
Some verbs that take the accusative: haben, sehen, kaufen, brauchen, essen, trinken, lieben.
## examples
Ich habe einen Bruder. | I have a brother.
Ich sehe den Hund. | I see the dog.
Wir kaufen das Brot. | We buy the bread.
Ich brauche einen Kaffee. | I need a coffee.
## lesson | Only masculine changes
der → den, ein → einen, kein → keinen.
Feminine (die, eine), neuter (das, ein) and plural (die) stay the same.
Pronouns: mich, dich, ihn, sie, es, uns, euch.
## quiz
mc | Accusative | Choose the correct form: Ich habe ___ Bruder. | einen | ein | eine | einem
mc | Accusative | Choose the correct form: Ich sehe ___ Hund. | den | der | dem | das
fill | Accusative | Ich brauche ___ Kaffee. (I need a coffee.) | einen
mc | Accusative | Which noun does NOT change in the accusative? | die Frau | der Mann | der Hund | der Tisch
reorder | Accusative | einen / ich / bruder / habe | ich habe einen bruder

# A1 | Modal Verbs & möchten | Can, want, must and would like
## explanation
Modal verbs express ability, wish or necessity. They are irregular in the singular and are followed by an infinitive at the END of the sentence.
können (can): ich kann, du kannst, er kann, wir können, ihr könnt, sie können.
wollen (to want): ich will, du willst, er will, wir wollen, ihr wollt, sie wollen.
müssen (must, have to): ich muss, du musst, er muss, wir müssen, ihr müsst, sie müssen.
möchten (would like): ich möchte, du möchtest, er möchte, wir möchten, ihr möchtet, sie möchten. This is the polite way to ask for something: Ich möchte einen Kaffee, bitte.
Ich kann gut schwimmen. Ich muss heute arbeiten.
## examples
Ich kann Deutsch sprechen. | I can speak German.
Ich möchte einen Kaffee. | I would like a coffee.
Wir müssen heute arbeiten. | We have to work today.
Er will nach Hause gehen. | He wants to go home.
## lesson | Modal verbs
können: kann, kannst, kann, können, könnt, können.
möchten: möchte, möchtest, möchte, möchten, möchtet, möchten.
The infinitive goes to the end: Ich kann Deutsch sprechen.
## quiz
mc | Modal verbs | Choose the correct form: Ich ___ Deutsch sprechen. | kann | kannst | können | könnt
mc | Modal verbs | Choose the correct form: Wir ___ heute arbeiten. | müssen | muss | musst | müsst
fill | möchten | Ich ___ einen Kaffee. (I would like a coffee.) | möchte
mc | Modal verbs | Where does the infinitive go? | At the end of the sentence | Right after the modal verb | At the start | Before the subject
reorder | Modal verbs | sprechen / ich / kann / deutsch | ich kann deutsch sprechen

# A1 | Numbers, Days & Time | Counting, the week, and what time it is
## explanation
Numbers: 0 null, 1 eins, 2 zwei, 3 drei, 4 vier, 5 fünf, 6 sechs, 7 sieben, 8 acht, 9 neun, 10 zehn, 11 elf, 12 zwölf, 13 dreizehn, 14 vierzehn, 15 fünfzehn, 16 sechzehn, 17 siebzehn, 18 achtzehn, 19 neunzehn, 20 zwanzig, 21 einundzwanzig, 30 dreißig, 40 vierzig, 50 fünfzig, 100 hundert.
From 21 up, German says the ones first: 21 is "one and twenty" (einundzwanzig).
Days of the week (capitalised): Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.
Telling time: Wie spät ist es? Es ist drei Uhr. Es ist Viertel nach drei (3:15). Es ist halb vier (3:30, "half to four": half way to four). Es ist Viertel vor vier (3:45). Say at what time: um acht Uhr.
## examples
Es ist drei Uhr. | It is three o'clock.
Es ist halb vier. | It is half past three (3:30).
Heute ist Montag. | Today is Monday.
Der Kurs beginnt um acht Uhr. | The class starts at eight o'clock.
## lesson | Time and days
Es ist ein Uhr, es ist zwei Uhr, …
Viertel nach = quarter past, halb + the NEXT hour = half past, Viertel vor = quarter to.
Days are capitalised, and numbers from 21 up say the ones first.
## quiz
mc | Numbers | How do you say "fifteen"? | fünfzehn | fünfzig | fünf | fünfhundert
mc | Telling time | What time is "halb vier"? | 3:30 | 4:30 | 3:45 | 4:00
fill | Telling time | Es ist ___ nach drei. (quarter past three) | Viertel
mc | Days | Which day is "Wednesday"? | Mittwoch | Dienstag | Donnerstag | Freitag
reorder | Telling time | ist / drei / es / uhr | es ist drei uhr
`)
