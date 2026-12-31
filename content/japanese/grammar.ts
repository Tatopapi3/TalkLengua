import { parseGrammarUnits } from '../courseParser'

// Japanese A1 (about JLPT N5), polite です/ます style. Examples are written | English | romaji. Every quiz is multiple
// choice (the FIRST option is correct; the parser shuffles), so no Japanese keyboard is needed.

export const japaneseGrammarUnits = parseGrammarUnits('ja', `
# A1 | Introducing Yourself: は and です | The first sentence: X は Y です
## explanation
The basic polite sentence is X は Y です: "X is Y". です (desu) is the polite "is/am/are" and goes at the END.
は is written with the hiragana for "ha", but as the topic particle it is read "wa": it marks what the sentence is about.
Japanese drops what is obvious. Nobody says "I" every time: 学生です can mean "(I) am a student".
Add の between two nouns to join them: 日本の学生 = a student of Japan = a Japanese student.
Names take さん (san) as a polite title, never for yourself.
## examples
わたしは がくせいです。 | I am a student. | Watashi wa gakusei desu.
たなかさんは せんせいです。 | Mr. Tanaka is a teacher. | Tanaka-san wa sensei desu.
わたしは アメリカじんです。 | I am American. | Watashi wa Amerika-jin desu.
はじめまして。わたしは マリアです。 | Nice to meet you. I am Maria. | Hajimemashite. Watashi wa Maria desu.
## lesson | X は Y です
Pattern: [topic] は [description] です. です closes the sentence politely.
は is read "wa" here. In a word like はな (flower) it is still "ha".
Add じん after a country for a nationality: アメリカじん (American), にほんじん (Japanese person).
## quiz
mc | は and です | How is the particle は read in わたしは がくせいです? | wa | ha | ba | o
mc | は and です | Which means "I am a student"? | わたしは がくせいです。 | がくせいは わたしです。 | わたしは です がくせい。 | がくせい わたし です は。
mc | は and です | Where does です go? | At the end of the sentence | After the subject | At the start | After は only
mc | Nationality | How do you say "American person"? | アメリカじん | アメリカです | アメリカは | アメリカの
mc | Titles | Which is the right way to refer to Mr. Tanaka? | たなかさん | たなか | たなかさまです | たなかこ
mc | は and です | What does わたしは マリアです mean? | I am Maria. | Maria is my friend. | Where is Maria? | I like Maria.

# A1 | Questions with か | Turn a statement into a question without changing the word order
## explanation
To ask a yes/no question, add か (ka) at the end of the sentence. Word order stays the same: がくせいです。 (I am a student.) becomes がくせいですか。 (Are you a student?)
A question word goes where the answer would go: なん / なに (what), だれ (who), どこ (where), いつ (when), いくら (how much).
Answer yes with はい and no with いいえ. A Japanese question mark is optional: か already marks it.
Use あなた sparingly; it is often better to use the person's name + さん.
## examples
おなまえは なんですか。 | What is your name? | O-namae wa nan desu ka.
たなかさんは せんせいですか。 | Is Mr. Tanaka a teacher? | Tanaka-san wa sensei desu ka.
トイレは どこですか。 | Where is the toilet? | Toire wa doko desu ka.
これは いくらですか。 | How much is this? | Kore wa ikura desu ka.
はい、そうです。 | Yes, that is right. | Hai, sō desu.
## lesson | か and the question words
か at the end makes a question. Question words replace the missing information: なん (what), だれ (who), どこ (where), いつ (when), いくら (how much).
Answers: はい (yes), いいえ (no), そうです (that is right).
## quiz
mc | Questions | How do you turn がくせいです into a question? | がくせいですか。 | かがくせいです。 | がくせいか です。 | がくせいですね。
mc | Questions | Which word means "where"? | どこ | だれ | いつ | なん
mc | Questions | What does いくらですか ask? | How much is it? | Who is it? | When is it? | What is it?
mc | Questions | Which means "No"? | いいえ | はい | そうです | ええ
mc | Questions | How do you ask "Who is that person?" | あの ひとは だれですか。 | あの ひとは どこですか。 | あの ひとは いくらですか。 | あの ひとは いつですか。
mc | Questions | What does おなまえは なんですか ask? | What is your name? | Where is your name? | How old are you? | Who are you with?

# A1 | This, That and Whose: こ・そ・あ and の | Pointing things out and showing who owns them
## explanation
Japanese has three "this/that" series. こ (ko) is near me, そ (so) is near you, あ (a) is far from both. ど (do) makes a question.
By themselves: これ (this), それ (that), あれ (that over there), どれ (which). Before a noun: この, その, あの, どの: この ほん (this book).
Add の for possession: わたしの ほん (my book), たなかさんの くるま (Mr. Tanaka's car).
Place words follow the same pattern: ここ (here), そこ (there), あそこ (over there), どこ (where).
## examples
これは わたしの ほんです。 | This is my book. | Kore wa watashi no hon desu.
それは なんですか。 | What is that? | Sore wa nan desu ka.
あの ひとは だれですか。 | Who is that person? | Ano hito wa dare desu ka.
ここは がっこうです。 | This is a school. | Koko wa gakkō desu.
この かばんは たなかさんのです。 | This bag is Mr. Tanaka's. | Kono kaban wa Tanaka-san no desu.
## lesson | これ, それ, あれ and の
これ/それ/あれ stand alone. この/その/あの need a noun right after them.
の links owner and thing: [owner] の [thing]. わたしの = my, あなたの = your.
When the thing is obvious you can drop it: たなかさんのです = it is Mr. Tanaka's.
## quiz
mc | Demonstratives | Which word means "that" (near you)? | それ | これ | あれ | どれ
mc | Demonstratives | Which word means "that over there"? | あれ | それ | これ | どれ
mc | Demonstratives | Which is correct before a noun? | この ほん | これ ほん | これの ほん | ここ ほん
mc | Possession | How do you say "my book"? | わたしの ほん | わたしは ほん | わたし ほんの | ほんの わたし
mc | Demonstratives | What does どれ mean? | which one | where | who | what
mc | Place words | What does あそこ mean? | over there | here | where | there (near you)

# A1 | Polite Verbs: ます and the Object Particle を | Doing things: eat, drink, read, go
## explanation
Japanese verbs sit at the END of the sentence. The polite present/future form ends in ます (masu): たべます (eat / will eat), のみます (drink), よみます (read), みます (see/watch), いきます (go), きます (come).
The same form covers present habits and the future: 毎日 コーヒーを のみます = I drink coffee every day; あした のみます = I will drink tomorrow.
を (read "o") marks the direct object: パンを たべます = eat bread.
する (do) is irregular in plain form but its polite form is します: べんきょうします = study.
## examples
パンを たべます。 | I eat bread. | Pan o tabemasu.
みずを のみます。 | I drink water. | Mizu o nomimasu.
にほんごを べんきょうします。 | I study Japanese. | Nihongo o benkyō shimasu.
まいにち テレビを みます。 | I watch TV every day. | Mainichi terebi o mimasu.
あした がっこうへ いきます。 | I will go to school tomorrow. | Ashita gakkō e ikimasu.
## lesson | The ます form and を
Verb order: [object] を [verb]ます. The verb is last.
ます has no separate "I / you / he": the same form works for everyone.
Noun + する makes a verb: べんきょう (study) + します = べんきょうします.
## quiz
mc | ます form | Which verb means "to drink" in polite form? | のみます | たべます | よみます | いきます
mc | ます form | Where does the verb go in a Japanese sentence? | At the end | After the subject | At the start | After を only
mc | Particle を | How is を read? | o | wo | u | wa
mc | ます form | Which means "I eat bread"? | パンを たべます。 | パンは たべます。 | たべます を パン。 | パンが たべます。
mc | ます form | What does みます mean? | to see, to watch | to drink | to eat | to read
mc | ます form | How do you say "I study Japanese"? | にほんごを べんきょうします。 | にほんごが べんきょうです。 | にほんごで べんきょうです。 | にほんご べんきょうました。

# A1 | Where and When: に, で and へ | Three particles that tell you where, when and how
## explanation
に (ni) marks a point in time (7じに おきます) and a destination or place of arrival (がっこうに いきます).
で (de) marks the place where an action happens (カフェで コーヒーを のみます) and the means (バスで いきます).
へ (e, written "he") also marks direction: がっこうへ いきます. It is read "e" as a particle, and is often interchangeable with に for going somewhere.
Time words like あした (tomorrow), きょう (today), まいにち (every day) usually need no particle.
## examples
7じに おきます。 | I get up at 7 o'clock. | Shichiji ni okimasu.
がっこうに いきます。 | I go to school. | Gakkō ni ikimasu.
としょかんで ほんを よみます。 | I read books at the library. | Toshokan de hon o yomimasu.
バスで かいしゃへ いきます。 | I go to the office by bus. | Basu de kaisha e ikimasu.
きょう うちで ごはんを たべます。 | Today I eat at home. | Kyō uchi de gohan o tabemasu.
## lesson | に vs で
に = a point: a clock time, or where you arrive. で = where you do something, or what you use.
いきます / きます / かえります (go / come / return) take に or へ for the destination.
たべます / よみます / べんきょうします take で for the place: レストランで たべます.
## quiz
mc | Particles | Which particle marks the place where you do something? | で | に | を | の
mc | Particles | Which particle goes with a clock time? | に | で | を | は
mc | Particles | How do you say "I go to school"? | がっこうに いきます。 | がっこうで いきます。 | がっこうを いきます。 | がっこうの いきます。
mc | Particles | "I read a book at the library" is: | としょかんで ほんを よみます。 | としょかんに ほんを よみます。 | としょかんを ほんで よみます。 | としょかんは ほんが よみます。
mc | Particles | How do you say "by bus"? | バスで | バスに | バスを | バスの
mc | Particles | How is へ read as a particle? | e | he | wa | o

# A1 | Negative and Past: ません, ました, ませんでした | Four polite endings cover most of daily life
## explanation
Polite verb endings: present ます, negative ません, past ました, past negative ませんでした.
たべます (eat), たべません (do not eat), たべました (ate), たべませんでした (did not eat).
Nouns and です follow the same idea: です (is), ではありません / じゃ ありません (is not), でした (was), ではありませんでした (was not).
The particle も (mo) means "also" and replaces は or を: わたしも がくせいです = I am a student too.
## examples
きのう さかなを たべました。 | I ate fish yesterday. | Kinō sakana o tabemashita.
コーヒーは のみません。 | I do not drink coffee. | Kōhī wa nomimasen.
けさ テレビを みませんでした。 | I did not watch TV this morning. | Kesa terebi o mimasen deshita.
わたしは せんせいじゃ ありません。 | I am not a teacher. | Watashi wa sensei ja arimasen.
わたしも がくせいです。 | I am a student too. | Watashi mo gakusei desu.
## lesson | Four endings
present ます, negative ません, past ました, past negative ませんでした.
Noun: です, じゃ ありません, でした, じゃ ありませんでした.
も = too / also, in place of は or を.
## quiz
mc | Verb endings | How do you say "I did not eat"? | たべませんでした | たべません | たべました | たべませんでしたか
mc | Verb endings | What does のみました mean? | I drank | I do not drink | I will not drink | I am drinking
mc | Verb endings | Which means "I do not watch TV"? | テレビを みません。 | テレビを みました。 | テレビを みますか。 | テレビは みませんでした です。
mc | Nouns | How do you say "I am not a teacher"? | せんせいじゃ ありません。 | せんせいじゃ ません。 | せんせいを ありません。 | せんせいでは ありませんでした。
mc | も | What does も mean? | also, too | not | only | where
mc | Verb endings | Which ending is the past? | ました | ます | ません | ましょう

# A1 | There Is: あります and います | Saying that something exists, and where it is
## explanation
Two verbs say "there is". あります (arimasu) is for things and plants; います (imasu) is for people and animals (things that move on their own).
The thing that exists takes が: ほんが あります (there is a book), ねこが います (there is a cat).
Add the place with に first: つくえの うえに ほんが あります = There is a book on the desk.
Location words: うえ (on, above), した (under), なか (inside), まえ (front), うしろ (behind), となり (next to).
Negative: ありません / いません.
## examples
つくえの うえに ほんが あります。 | There is a book on the desk. | Tsukue no ue ni hon ga arimasu.
へやに ねこが います。 | There is a cat in the room. | Heya ni neko ga imasu.
いぬは いえの なかに います。 | The dog is inside the house. | Inu wa ie no naka ni imasu.
ここに トイレが ありますか。 | Is there a toilet here? | Koko ni toire ga arimasu ka.
きょう じゅぎょうが ありません。 | There is no class today. | Kyō jugyō ga arimasen.
## lesson | あります vs います
Things, plants, events: あります. People and animals: います.
[place] に [thing] が あります / います.
Position: [noun] の うえ / した / なか / まえ / うしろ / となり に.
## quiz
mc | あります and います | Which verb do you use for a cat? | います | あります | です | します
mc | あります and います | Which verb do you use for a book? | あります | います | きます | いきます
mc | あります and います | Which means "There is a book on the desk"? | つくえの うえに ほんが あります。 | つくえの うえで ほんが あります。 | ほんの うえに つくえが あります。 | つくえは ほんに あります。
mc | Location | What does なか mean? | inside | on top | next to | behind
mc | あります and います | How do you say "There is no class"? | じゅぎょうが ありません。 | じゅぎょうが いません。 | じゅぎょうは ありました。 | じゅぎょうを ありません。
mc | Location | What does となり mean? | next to | under | in front of | behind

# A1 | Adjectives: い and な | Two kinds, two ways to join a noun
## explanation
い-adjectives end in い: おおきい (big), ちいさい (small), あたらしい (new), たかい (expensive, tall), おいしい (delicious). Use them directly: おおきい いえ (a big house), いえは おおきいです (the house is big).
な-adjectives need な before a noun: きれいな まち (a clean/pretty town), しずかな へや (a quiet room); at the end of a sentence there is no な: まちは きれいです.
Negative: い-adjectives change the い to くない: おおきくないです. な-adjectives use じゃ ありません: きれいじゃ ありません.
いい (good) is special: its negative is よくないです. きれい looks like an い-adjective but is a な-adjective.
## examples
この ほんは おもしろいです。 | This book is interesting. | Kono hon wa omoshiroi desu.
きれいな へやですね。 | It is a clean room, isn't it? | Kirei na heya desu ne.
その くるまは たかくないです。 | That car is not expensive. | Sono kuruma wa takaku nai desu.
ここは しずかじゃ ありません。 | It is not quiet here. | Koko wa shizuka ja arimasen.
ラーメンは おいしかったです。 | The ramen was delicious. | Rāmen wa oishikatta desu.
## lesson | い and な adjectives
い-adjectives: end in い, used directly. Negative: い → くない.
な-adjectives: need な before a noun. Negative: じゃ ありません.
Past of い-adjectives: い → かった (おいしかったです).
## quiz
mc | Adjectives | Which is a な-adjective? | きれい | おおきい | あたらしい | おいしい
mc | Adjectives | How do you say "a big house"? | おおきい いえ | おおきい の いえ | おおきいな いえ | いえ おおきい の
mc | Adjectives | "A quiet room": | しずかな へや | しずかい へや | しずか へやな | しずかの へや
mc | Adjectives | How do you make おおきい negative? | おおきくないです | おおきじゃ ありません | おおきいません | おおきいくないです
mc | Adjectives | Which is the past of おいしい? | おいしかったです | おいしいでした | おいしいました | おいしくありません
mc | Adjectives | What is the negative of いい? | よくないです | いくないです | いいじゃ ありません | いいません

# A1 | Numbers, Counting and Time | Prices, ages, the clock and the days
## explanation
Numbers 1-10: いち, に, さん, し/よん, ご, ろく, しち/なな, はち, きゅう/く, じゅう. 11 is じゅういち, 20 is にじゅう, 100 is ひゃく, 1,000 is せん, 10,000 is いちまん. Prices end in えん (円).
Time: 〜じ (o'clock): いちじ, にじ, さんじ, よじ (4), しちじ (7), くじ (9). 〜ふん/ぷん (minutes): 5ふん = ごふん, 10ぷん = じゅっぷん. はん = half past. ごぜん = a.m., ごご = p.m.
Counting things: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお (1-10). People: ひとり (1), ふたり (2), then さんにん, よにん, ごにん.
Days: げつようび (Mon), かようび, すいようび, もくようび, きんようび, どようび, にちようび (Sun).
## examples
これは せんごひゃくえんです。 | This is 1,500 yen. | Kore wa sengohyaku-en desu.
いま さんじ ごふんです。 | It is 3:05 now. | Ima sanji gofun desu.
りんごを みっつ ください。 | Please give me three apples. | Ringo o mittsu kudasai.
かぞくは よにんです。 | There are four people in my family. | Kazoku wa yonin desu.
げつようびに がっこうへ いきます。 | I go to school on Monday. | Getsuyōbi ni gakkō e ikimasu.
## lesson | Numbers, time and counting
Digits: 1 いち, 2 に, 3 さん, 4 よん, 5 ご, 6 ろく, 7 なな, 8 はち, 9 きゅう, 10 じゅう.
Clock: [number] じ = o'clock, [number] ふん/ぷん = minutes, はん = half past.
Objects: ひとつ, ふたつ, みっつ... People: ひとり, ふたり, さんにん...
## quiz
mc | Numbers | What is 三百円 (さんびゃくえん)? | 300 yen | 30 yen | 3,000 yen | 13 yen
mc | Numbers | Which is "four o'clock"? | よじ | しじ | よんじ | ししじ
mc | Counting | How do you say "three things" (e.g. apples)? | みっつ | さんつ | みつ | さんびき
mc | Counting | How do you say "two people"? | ふたり | にりん | ふたつ | にひと
mc | Days | Which day is げつようび? | Monday | Tuesday | Thursday | Sunday
mc | Time | What is さんじはん? | half past three | three minutes | three o'clock | thirty o'clock

# A1 | Wanting, Asking and Offering | たい, ください, ませんか and ましょう
## explanation
To say what you want to do, change ます to たい: たべます becomes たべたいです (I want to eat). Object particle を often becomes が: みずが のみたいです.
To ask for something, use ください: みずを ください (Please give me water). To ask someone to do something: [verb stem + て] ください (introduced later).
To invite: ませんか: いっしょに いきませんか (Won't you go together?). To suggest "let's": ましょう: いきましょう (Let's go).
Useful polite phrases: おねがいします (please, I request), すみません (excuse me, sorry), ありがとうございます (thank you), どういたしまして (you are welcome).
## examples
すしが たべたいです。 | I want to eat sushi. | Sushi ga tabetai desu.
みずを ください。 | Water, please. | Mizu o kudasai.
いっしょに ひるごはんを たべませんか。 | Won't you have lunch with me? | Issho ni hirugohan o tabemasen ka.
いきましょう。 | Let's go. | Ikimashō.
ありがとうございます。 | Thank you. | Arigatō gozaimasu.
## lesson | Wanting, requesting and inviting
Want to: [verb stem] + たいです (たべたいです).
Please give me: [thing] を ください.
Invite: ませんか. Suggest: ましょう.
## quiz
mc | たい | How do you say "I want to eat sushi"? | すしが たべたいです。 | すしを たべますたい。 | すしで たべたいです。 | すしが たべたいます。
mc | ください | How do you ask for water politely? | みずを ください。 | みずが ありません。 | みずは たべます。 | みずを たべます。
mc | ませんか | What does いっしょに いきませんか mean? | Won't you go together? | I went together. | I do not go together. | Where do we go together?
mc | ましょう | What does いきましょう mean? | Let's go. | I went. | Do not go. | I want to go.
mc | Polite phrases | Which phrase means "thank you"? | ありがとうございます | すみません | どういたしまして | はじめまして
mc | Polite phrases | Which phrase answers ありがとう with "you're welcome"? | どういたしまして | はじめまして | いただきます | おやすみなさい
`)
