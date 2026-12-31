import { parseGrammarUnits } from '../courseParser'

// Latin American Spanish, A1. Every quiz has one defensible answer. In multiple choice the FIRST option is correct
// (the parser shuffles). In `reorder` lines the answer is lower case with no punctuation.

export const spanishGrammarUnits = parseGrammarUnits('es', `
# A1 | Gender & Articles: el, la, un, una | Every noun is masculine or feminine
## explanation
Every Spanish noun is masculine or feminine, and the article in front of it must match.
Definite ("the"): el (masculine), la (feminine).
Indefinite ("a / an"): un (masculine), una (feminine).
Most nouns ending in -o are masculine (el libro, el gato) and most ending in -a are feminine (la casa, la mesa).
Exceptions to learn: el día, el mapa and el problema are masculine; la mano and la foto are feminine.
Learn each new noun together with its article. (Here es is "is": the verb ser, coming up in Unit 3.)
## examples
El libro es nuevo. | The book is new.
La casa es grande. | The house is big.
Tengo un perro y una gata. | I have a dog and a (female) cat.
El problema es difícil. | The problem is difficult. (problema is masculine)
## lesson | Choosing el, la, un, una
Look at the ending first: -o is usually masculine, -a is usually feminine.
Then pick the article: el/la for a specific thing ("the"), un/una for any one ("a/an").
Exceptions to memorise: el día, el mapa, el problema, la mano, la foto.
## quiz
mc | Articles el/la/un/una | Which article means "the" before a feminine noun? ___ casa | la | el | un | una
fill | Articles el/la/un/una | Tengo ___ hermana. (I have a sister.) | una
mc | Noun gender | Which of these nouns is masculine? | el día | la mano | la casa | la foto
reorder | Articles el/la/un/una | nuevo / libro / es / el | el libro es nuevo
fill | Articles el/la/un/una | ___ problema es difícil. (The problem is hard.) | el

# A1 | Plurals & Agreement | More than one, and adjectives that match
## explanation
To make a plural, add -s to a noun that ends in a vowel (casa → casas) and -es to a noun that ends in a consonant (ciudad → ciudades).
Nouns ending in -z change to -ces (lápiz → lápices).
The article changes too: el → los, la → las, un → unos, una → unas.
Adjectives agree with the noun in gender and number: el libro nuevo, la casa nueva, los libros nuevos, las casas nuevas.
Adjectives that end in -e or a consonant have one form for both genders (grande, fácil, azul) and only add -s/-es in the plural.
Most adjectives come after the noun: un coche rojo, una casa grande.
## examples
Los libros son nuevos. | The books are new.
Las casas son grandes. | The houses are big.
Tengo dos gatos negros. | I have two black cats.
Las ciudades son bonitas. | The cities are pretty.
## lesson | Making nouns and adjectives plural
Vowel ending: add -s. Consonant ending: add -es. Ending in -z: change to -ces.
Article: el → los, la → las, un → unos, una → unas.
Adjective: match both gender (-o/-a) and number (-s/-es).
## quiz
mc | Plural nouns | What is the plural of "la ciudad"? | las ciudades | las ciudads | los ciudades | la ciudades
mc | Adjective agreement | Choose the correct adjective: las casas ___ | nuevas | nuevos | nueva | nuevo
fill | Plural articles | ___ libros son nuevos. (The books are new.) | los
mc | Plural nouns | What is the plural of "el lápiz" (pencil)? | los lápices | los lápizes | los lápiz | las lápices
reorder | Adjective agreement | grandes / son / casas / las | las casas son grandes

# A1 | Subject Pronouns & Ser | I am, you are, he is: the verb "to be" for who and what
## explanation
Subject pronouns: yo (I), tú (you, informal), usted (you, formal), él (he), ella (she), nosotros (we), ustedes (you all), ellos / ellas (they).
In Latin America ustedes is the plural "you" for both formal and informal. Vosotros is used in Spain and is not taught here.
Ser is irregular: yo soy, tú eres, usted / él / ella es, nosotros somos, ustedes / ellos / ellas son.
Use ser for identity, origin, profession, nationality, and permanent characteristics: Soy Ana. Soy de México. Es médico.
Spanish usually drops the subject pronoun, because the verb ending already shows who: Soy estudiante, not Yo soy estudiante.
## examples
Soy estudiante. | I am a student.
¿Eres de Colombia? | Are you from Colombia?
Ella es médica. | She is a doctor.
Somos amigos. | We are friends.
## lesson | Forms of ser
soy, eres, es, somos, son.
Use ser for who you are, where you are from, your job, and what something is like.
You can usually leave out the pronoun: Soy Ana.
## quiz
mc | Ser | Choose the correct form: Yo ___ estudiante. | soy | eres | es | son
mc | Ser | Choose the correct form: Nosotros ___ amigos. | somos | son | es | soy
fill | Ser | Ella ___ médica. (She is a doctor.) | es
reorder | Ser | de / soy / México | soy de méxico
mc | Pronouns | Which pronoun is the formal "you" (singular)? | usted | tú | él | ustedes

# A1 | Estar & Ser vs Estar | Where things are and how they feel
## explanation
Estar is also "to be" and is irregular: yo estoy, tú estás, usted / él / ella está, nosotros estamos, ustedes / ellos / ellas están.
Use estar for location (Estoy en casa) and for temporary conditions and feelings (Estoy cansado, La sopa está caliente).
Use ser for identity, origin, profession and lasting characteristics (Soy alto, Es de Chile).
Compare: Es aburrido (he is a boring person) and Está aburrido (he is bored right now).
Times and dates use ser: Son las tres. Hoy es lunes.
## examples
Estoy en casa. | I am at home.
¿Cómo estás? | How are you?
La sopa está caliente. | The soup is hot.
Mi hermano es alto. | My brother is tall.
## lesson | Ser or estar?
Ser: who or what something is, where someone is from, their job, lasting traits, the time and the date.
Estar: where something is, and how someone feels or what condition it is in right now.
## quiz
mc | Ser vs estar | Choose the correct verb: ¿Dónde ___ el baño? | está | es | están | son
mc | Ser vs estar | Choose the correct verb: Mi madre ___ doctora. | es | está | estoy | están
fill | Estar | Nosotros ___ en el parque. (We are in the park.) | estamos
mc | Ser vs estar | Which sentence says someone is tired right now? | Estoy cansado. | Soy cansado. | Estoy cansar. | Es cansado.
reorder | Estar | casa / estoy / en | estoy en casa

# A1 | Regular -ar Verbs | The first and biggest verb family
## explanation
Spanish verbs have an infinitive ending in -ar, -er or -ir. Drop the ending and add one that matches the subject.
For -ar verbs in the present: -o, -as, -a, -amos, -an.
hablar (to speak): hablo, hablas, habla, hablamos, hablan.
Other common -ar verbs: trabajar (to work), estudiar (to study), comprar (to buy), caminar (to walk), necesitar (to need).
Add no before the verb to make a negative: No hablo francés.
Because the ending shows the subject, the pronoun is optional: Hablo español.
## examples
Hablo español. | I speak Spanish.
Ella trabaja en un banco. | She works at a bank.
Estudiamos español. | We study Spanish.
No compro nada. | I don't buy anything.
## lesson | The -ar endings
hablar: hablo, hablas, habla, hablamos, hablan.
Stem (habl-) + the ending that matches the subject.
## quiz
mc | -ar verbs | Choose the correct form: Yo ___ español. (hablar) | hablo | hablas | habla | hablan
mc | -ar verbs | Choose the correct form: Ella ___ en un banco. (trabajar) | trabaja | trabajo | trabajas | trabajan
fill | -ar verbs | Nosotros ___ español. (estudiar) | estudiamos
fill | -ar verbs | Tú ___ mucho. (hablar) | hablas
reorder | -ar verbs | español / hablo / no | no hablo español

# A1 | Regular -er and -ir Verbs | Two more families, almost the same endings
## explanation
-er verbs in the present: -o, -es, -e, -emos, -en. comer (to eat): como, comes, come, comemos, comen.
-ir verbs in the present: -o, -es, -e, -imos, -en. vivir (to live): vivo, vives, vive, vivimos, viven.
The only difference between them is in the nosotros form: -emos for -er verbs and -imos for -ir verbs.
Other common verbs: beber (to drink), leer (to read), aprender (to learn), escribir (to write), abrir (to open).
## examples
Como pan. | I eat bread.
¿Dónde vives? | Where do you live?
Ellos beben agua. | They drink water.
Escribimos un correo. | We write an email.
## lesson | The -er and -ir endings
comer: como, comes, come, comemos, comen.
vivir: vivo, vives, vive, vivimos, viven.
## quiz
mc | -er verbs | Choose the correct form: Yo ___ pan. (comer) | como | comes | come | comen
mc | -ir verbs | Choose the correct form: Ellos ___ en Lima. (vivir) | viven | vive | vivo | vivimos
fill | -er verbs | Nosotros ___ agua. (beber) | bebemos
fill | -ir verbs | Nosotros ___ en Bogotá. (vivir) | vivimos
reorder | -er verbs | pan / como / yo | yo como pan

# A1 | Tener, Ir and Hay | Having, going, and "there is"
## explanation
Tener (to have) is irregular: tengo, tienes, tiene, tenemos, tienen. It also expresses age and many feelings: Tengo veinte años. Tengo hambre. Tengo sed.
Ir (to go) is irregular: voy, vas, va, vamos, van. Use ir + a + a place: Voy a la escuela.
Ir a + infinitive is the near future: Voy a comer ("I'm going to eat").
Hay means "there is" or "there are" and never changes: Hay un libro. Hay tres libros.
## examples
Tengo dos hermanos. | I have two siblings.
Tengo veinte años. | I am twenty years old.
Voy a la escuela. | I am going to school.
Hay un café aquí. | There is a café here.
## lesson | Tener, ir, hay
tener: tengo, tienes, tiene, tenemos, tienen.
ir: voy, vas, va, vamos, van.
ir a + infinitive = going to do something.
hay = there is / there are.
## quiz
mc | Tener | Choose the correct form: Yo ___ dos hermanos. | tengo | tienes | tiene | tenemos
mc | Ir | Choose the correct form: Nosotros ___ al cine. | vamos | van | voy | vas
fill | Tener | Ella ___ veinte años. (She is twenty years old.) | tiene
mc | Hay | How do you say "There are three books"? | Hay tres libros. | Es tres libros. | Están tres libros. | Tiene tres libros.
reorder | Near future | a / voy / comer | voy a comer

# A1 | Questions & Negation | Asking, and saying no
## explanation
Yes/no questions keep the statement word order, with a rising voice and ¿ at the start: ¿Hablas español?
Question words: qué (what), quién (who), dónde (where), cuándo (when), cómo (how), por qué (why), cuánto (how much / how many). They all have an accent mark.
Questions start with ¿ and end with ?. Exclamations start with ¡ and end with !.
Negation: put no before the verb: No hablo francés. Add nada (nothing) or nunca (never) after it: No quiero nada. No fumo nunca.
Why and because: ¿Por qué? Porque… (two words for the question, one for the answer).
## examples
¿Dónde vives? | Where do you live?
¿Cómo te llamas? | What is your name?
No tengo hambre. | I am not hungry.
¿Por qué estudias español? | Why do you study Spanish?
## lesson | Asking and negating
Rising voice and ¿ ? make a yes/no question: ¿Tienes un gato?
Question words always carry an accent: qué, quién, dónde, cuándo, cómo, cuánto.
Negative: no + verb.
## quiz
mc | Question words | Which word means "where"? | dónde | cuándo | quién | cómo
mc | Negation | How do you say "I don't speak French"? | No hablo francés. | Hablo no francés. | No hablar francés. | Hablo francés no.
fill | Question words | ¿___ te llamas? (What is your name? Literally "how do you call yourself?") | cómo
mc | Punctuation | How does a Spanish question begin? | with ¿ | with ¡ | with « | with a capital letter only
reorder | Negation | tengo / no / hambre | no tengo hambre

# A1 | Gustar & Querer | Saying what you like and what you want
## explanation
To say you like something, use gustar, which works like "to be pleasing to": me gusta (I like it), te gusta (you like it), le gusta (he/she/you formal likes it), nos gusta (we like it), les gusta (they like it).
Use gusta with a singular thing or an infinitive and gustan with plural things: Me gusta el café. Me gustan los gatos. Me gusta bailar.
Querer (to want) changes e to ie in most forms: quiero, quieres, quiere, queremos, quieren.
Use quiero + noun or infinitive: Quiero un café. Quiero comer.
Polite requests often use quisiera or me gustaría, but quiero is fine among friends.
## examples
Me gusta el café. | I like coffee.
Me gustan los gatos. | I like cats.
Quiero un té. | I want a tea.
¿Qué quieres comer? | What do you want to eat?
## lesson | Gustar and querer
me gusta + singular noun or verb; me gustan + plural noun.
quiero, quieres, quiere, queremos, quieren (e → ie, but not in nosotros).
## quiz
mc | Gustar | Choose the correct form: Me ___ los gatos. | gustan | gusta | gustas | gusto
mc | Gustar | Choose the correct form: Me ___ bailar. | gusta | gustan | gustas | gusto
fill | Querer | Yo ___ un café. (I want a coffee.) | quiero
mc | Querer | Choose the correct form: Nosotros ___ comer. | queremos | quieremos | quiero | quieren
reorder | Gustar | café / gusta / me / el | me gusta el café

# A1 | Numbers, Days & Time | Counting, the week, and what time it is
## explanation
Numbers: 0 cero, 1 uno, 2 dos, 3 tres, 4 cuatro, 5 cinco, 6 seis, 7 siete, 8 ocho, 9 nueve, 10 diez, 11 once, 12 doce, 13 trece, 14 catorce, 15 quince, 16 dieciséis, 20 veinte, 21 veintiuno, 30 treinta, 31 treinta y uno, 40 cuarenta, 50 cincuenta, 100 cien.
Days of the week (not capitalised): lunes, martes, miércoles, jueves, viernes, sábado, domingo.
Telling time uses ser: Es la una. Son las dos. Son las tres y media (half past three). Son las cuatro y cuarto (quarter past). Son las cinco menos cuarto (quarter to).
Ask: ¿Qué hora es? Say at what time: A las ocho.
## examples
Son las tres. | It is three o'clock.
Es la una y media. | It is half past one.
Hoy es lunes. | Today is Monday.
La clase es a las ocho. | The class is at eight.
## lesson | Time and days
Es la una (one o'clock, singular). Son las dos, las tres… (plural).
y media = half past, y cuarto = quarter past, menos cuarto = quarter to.
Days are written in lower case.
## quiz
mc | Numbers | How do you say "fifteen"? | quince | quinientos | cincuenta | catorce
mc | Telling time | How do you say "It is one o'clock"? | Es la una. | Son la una. | Es las una. | Son las una.
fill | Telling time | Son las tres y ___. (half past three) | media
mc | Days | Which day is "Wednesday"? | miércoles | martes | jueves | viernes
reorder | Telling time | son / tres / las | son las tres
`)
