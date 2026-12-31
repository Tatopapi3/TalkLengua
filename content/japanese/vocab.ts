import { parseDecks } from '../practiceParser'

// Japanese vocabulary decks. One card per line: target | respelling | English | example | example in English.
// Respelling: for words that contain kanji it is "hiragana reading ; romaji" (the reading is accepted as a typed answer);
// for kana-only words it is just the romaji (modified Hepburn, macron = long vowel). Only the 53 kanji taught in the
// course are used; everything else is written in kana. Example sentences are in plain polite Japanese, no spaces.

export const japaneseDecks = parseDecks('ja', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you will use every day
おはようございます | ohayō gozaimasu | Good morning | おはようございます、たなかさん。 | Good morning, Mr. Tanaka.
こんにちは | konnichiwa | Hello, good afternoon | こんにちは、げんきですか。 | Hello, how are you?
こんばんは | konbanwa | Good evening | こんばんは、いい よるですね。 | Good evening, it is a nice night, isn't it?
おやすみなさい | oyasuminasai | Good night | おやすみなさい、また あした。 | Good night, see you tomorrow.
さようなら | sayōnara | Goodbye | さようなら、せんせい。 | Goodbye, teacher.
ありがとうございます | arigatō gozaimasu | Thank you | ほんとうに ありがとうございます。 | Thank you very much.
どういたしまして | dōitashimashite | You are welcome | いいえ、どういたしまして。 | No, you are welcome.
すみません | sumimasen | Excuse me, I am sorry | すみません、トイレは どこですか。 | Excuse me, where is the toilet?
ごめんなさい | gomennasai | I am sorry | おくれて ごめんなさい。 | I am sorry I am late.
はじめまして | hajimemashite | Nice to meet you | はじめまして、マリアです。 | Nice to meet you, I am Maria.
よろしくおねがいします | yoroshiku onegaishimasu | Please treat me well | どうぞ よろしくおねがいします。 | Pleased to meet you.
おねがいします | onegaishimasu | Please, I request | みずを おねがいします。 | Water, please.
はい | hai | Yes | はい、そうです。 | Yes, that is right.
いいえ | iie | No | いいえ、ちがいます。 | No, that is not right.
いただきます | itadakimasu | Let's eat (said before a meal) | みなさん、いただきます。 | Everyone, let's eat.
ごちそうさまでした | gochisōsama deshita | Thank you for the meal | ごちそうさまでした、おいしかったです。 | Thank you for the meal, it was delicious.
じゃあ、また | jā, mata | See you later | じゃあ、また あした。 | See you tomorrow.

## numbers | Numbers & Counting | 🔢 | A1 | One to ten, hundreds, thousands, and counting things and people
一 | いち ; ichi | one | りんごが 一つ あります。 | There is one apple.
二 | に ; ni | two | 二つ ください。 | Two, please.
三 | さん ; san | three | 三時に あいましょう。 | Let's meet at three o'clock.
四 | よん ; yon | four | 四人 かぞくです。 | It is a family of four.
五 | ご ; go | five | 五百円です。 | It is 500 yen.
六 | ろく ; roku | six | 六月に 日本へ いきます。 | I go to Japan in June.
七 | なな ; nana | seven | 七時に おきます。 | I get up at seven.
八 | はち ; hachi | eight | 八百円です。 | It is 800 yen.
九 | きゅう ; kyū | nine | 九時に がっこうへ いきます。 | I go to school at nine.
十 | じゅう ; jū | ten | 十円です。 | It is ten yen.
百 | ひゃく ; hyaku | hundred | 百円の 本です。 | It is a 100-yen book.
千 | せん ; sen | thousand | 千円です。 | It is 1,000 yen.
万 | まん ; man | ten thousand | 一万円です。 | It is 10,000 yen.
ゼロ | zero | zero | ゼロから はじめます。 | I start from zero.
ひとつ | hitotsu | one (thing) | ひとつ ください。 | One, please.
みっつ | mittsu | three (things) | りんごを みっつ ください。 | Three apples, please.
ひとり | hitori | one person | ひとりで いきます。 | I go alone.
ふたり | futari | two people | ふたりで たべます。 | The two of us eat together.

## family | People & Family | 👨‍👩‍👧 | A1 | Me, you, friends and the people in your family
わたし | watashi | I, me | わたしは マリアです。 | I am Maria.
あなた | anata | you | あなたは 学生ですか。 | Are you a student?
ともだち | tomodachi | friend | ともだちと いっしょに たべます。 | I eat together with a friend.
かぞく | kazoku | family | かぞくは よにんです。 | My family is four people.
おとうさん | otōsan | father | おとうさんは かいしゃいんです。 | My father is an office worker.
おかあさん | okāsan | mother | おかあさんは 先生です。 | My mother is a teacher.
おにいさん | onīsan | older brother | おにいさんは せが たかいです。 | My older brother is tall.
おねえさん | onēsan | older sister | おねえさんは きれいです。 | My older sister is pretty.
おとうと | otōto | younger brother | おとうとは 九さいです。 | My younger brother is nine years old.
いもうと | imōto | younger sister | いもうとは 大学に いきます。 | My younger sister goes to university.
こども | kodomo | child | こどもが 二人 います。 | I have two children.
おとこのひと | otoko no hito | man | あの おとこの ひとは だれですか。 | Who is that man?
おんなのひと | onna no hito | woman | あの おんなの ひとは 先生です。 | That woman is a teacher.
先生 | せんせい ; sensei | teacher | 先生は やさしいです。 | The teacher is kind.
学生 | がくせい ; gakusei | student | わたしは 学生です。 | I am a student.
人 | ひと ; hito | person | あの 人は だれですか。 | Who is that person?
日本人 | にほんじん ; nihonjin | Japanese person | たなかさんは 日本人です。 | Mr. Tanaka is Japanese.

## food | Food & Drink | 🍣 | A1 | What to order, what to eat and how to say it is delicious
ごはん | gohan | rice, a meal | あさごはんを たべます。 | I eat breakfast.
パン | pan | bread | パンを たべます。 | I eat bread.
たまご | tamago | egg | たまごが すきです。 | I like eggs.
さかな | sakana | fish | さかなを たべました。 | I ate fish.
にく | niku | meat | にくは たべません。 | I do not eat meat.
やさい | yasai | vegetables | やさいが すきです。 | I like vegetables.
くだもの | kudamono | fruit | くだものを かいます。 | I buy fruit.
りんご | ringo | apple | りんごは おいしいです。 | The apple is delicious.
すし | sushi | sushi | すしを たべたいです。 | I want to eat sushi.
ラーメン | rāmen | ramen | ラーメンを ください。 | Ramen, please.
みそしる | misoshiru | miso soup | みそしるを のみます。 | I drink miso soup.
水 | みず ; mizu | water | 水を ください。 | Water, please.
おちゃ | ocha | tea | おちゃを のみます。 | I drink tea.
コーヒー | kōhī | coffee | コーヒーは すきですか。 | Do you like coffee?
ぎゅうにゅう | gyūnyū | milk | ぎゅうにゅうを かいます。 | I buy milk.
ビール | bīru | beer | ビールを のみません。 | I do not drink beer.
ジュース | jūsu | juice | ジュースを ください。 | Juice, please.
おいしい | oishii | delicious | この ラーメンは おいしいです。 | This ramen is delicious.

## places | Places & Directions | 🗺️ | A1 | Where things are and how to ask the way
いえ | ie | house | 大きい いえです。 | It is a big house.
うち | uchi | home | うちで ごはんを たべます。 | I eat at home.
がっこう | gakkō | school | がっこうへ いきます。 | I go to school.
大学 | だいがく ; daigaku | university | 大学で 日本語を べんきょうします。 | I study Japanese at university.
えき | eki | station | えきは どこですか。 | Where is the station?
みせ | mise | shop | あの みせは やすいです。 | That shop is cheap.
レストラン | resutoran | restaurant | レストランで たべます。 | I eat at a restaurant.
ぎんこう | ginkō | bank | ぎんこうは あそこです。 | The bank is over there.
びょういん | byōin | hospital | びょういんへ いきます。 | I go to the hospital.
ゆうびんきょく | yūbinkyoku | post office | ゆうびんきょくは ちかいです。 | The post office is near.
トイレ | toire | toilet | トイレは どこですか。 | Where is the toilet?
こうえん | kōen | park | こうえんで あそびます。 | I play in the park.
みぎ | migi | right | みぎに まがります。 | I turn right.
ひだり | hidari | left | ひだりに ありません。 | It is not on the left.
まっすぐ | massugu | straight ahead | まっすぐ いってください。 | Please go straight.
ここ | koko | here | ここは がっこうです。 | This is a school.
あそこ | asoko | over there | あそこに えきが あります。 | There is a station over there.
ちかい | chikai | near | えきは ちかいです。 | The station is near.
とおい | tōi | far | がっこうは とおいです。 | The school is far.

## time | Time & Days | 🕒 | A1 | Today, tomorrow, the clock and the days of the week
今日 | きょう ; kyō | today | 今日は 水曜日です。 | Today is Wednesday.
あした | ashita | tomorrow | あした がっこうへ いきます。 | I go to school tomorrow.
きのう | kinō | yesterday | きのう テレビを みました。 | I watched TV yesterday.
今年 | ことし ; kotoshi | this year | 今年 日本へ いきます。 | I go to Japan this year.
まいにち | mainichi | every day | まいにち 日本語を べんきょうします。 | I study Japanese every day.
あさ | asa | morning | あさ 七時に おきます。 | I get up at seven in the morning.
ひる | hiru | noon, daytime | ひるに ごはんを たべます。 | I eat at noon.
よる | yoru | night | よるは しずかです。 | The night is quiet.
いま | ima | now | いま 何時ですか。 | What time is it now?
何時 | なんじ ; nanji | what time | 何時に おきますか。 | What time do you get up?
ごぜん | gozen | a.m. | ごぜん 九時です。 | It is nine a.m.
ごご | gogo | p.m. | ごご 三時です。 | It is three p.m.
月曜日 | げつようび ; getsuyōbi | Monday | 月曜日に がっこうへ いきます。 | I go to school on Monday.
火曜日 | かようび ; kayōbi | Tuesday | 火曜日は いそがしいです。 | Tuesday is busy.
水曜日 | すいようび ; suiyōbi | Wednesday | 水曜日に テストが あります。 | There is a test on Wednesday.
木曜日 | もくようび ; mokuyōbi | Thursday | 木曜日は やすみです。 | Thursday is a day off.
金曜日 | きんようび ; kin'yōbi | Friday | 金曜日に ともだちと あいます。 | I meet a friend on Friday.
土曜日 | どようび ; doyōbi | Saturday | 土曜日は かいものを します。 | I go shopping on Saturday.
日曜日 | にちようび ; nichiyōbi | Sunday | 日曜日は うちに います。 | I stay home on Sunday.

## shopping | Shopping & Money | 🛍️ | A1 | Asking prices, buying things and paying
いくら | ikura | how much | これは いくらですか。 | How much is this?
円 | えん ; en | yen | 千円 です。 | It is 1,000 yen.
たかい | takai | expensive, tall | この かばんは たかいです。 | This bag is expensive.
やすい | yasui | cheap | あの みせは やすいです。 | That shop is cheap.
これ | kore | this | これを ください。 | I'll take this, please.
それ | sore | that | それは なんですか。 | What is that?
あれ | are | that over there | あれは わたしの くるまです。 | That over there is my car.
ください | kudasai | please give me | みずを ください。 | Please give me water.
おかね | okane | money | おかねが ありません。 | I have no money.
かいます | kaimasu | to buy | 本を かいます。 | I buy a book.
うります | urimasu | to sell | この みせは くつを うります。 | This shop sells shoes.
かばん | kaban | bag | かばんの なかに ほんが あります。 | There is a book in the bag.
くつ | kutsu | shoes | あたらしい くつを かいます。 | I buy new shoes.
ふく | fuku | clothes | ふくを かいたいです。 | I want to buy clothes.
さいふ | saifu | wallet | さいふを わすれました。 | I forgot my wallet.
レシート | reshīto | receipt | レシートを ください。 | A receipt, please.

## transport | Transport & Travel | 🚆 | A1 | Getting around town and travelling
でんしゃ | densha | train | でんしゃで いきます。 | I go by train.
バス | basu | bus | バスは どこですか。 | Where is the bus?
タクシー | takushī | taxi | タクシーに のります。 | I take a taxi.
ちかてつ | chikatetsu | subway | ちかてつで かいしゃへ いきます。 | I go to the office by subway.
ひこうき | hikōki | airplane | ひこうきで 日本へ いきます。 | I go to Japan by airplane.
くるま | kuruma | car | くるまは たかいです。 | Cars are expensive.
じてんしゃ | jitensha | bicycle | じてんしゃで がっこうへ いきます。 | I go to school by bicycle.
きっぷ | kippu | ticket | きっぷを かいます。 | I buy a ticket.
パスポート | pasupōto | passport | パスポートを みせます。 | I show my passport.
ホテル | hoteru | hotel | ホテルは えきの ちかくです。 | The hotel is near the station.
りょこう | ryokō | travel, trip | りょこうが すきです。 | I like to travel.
のります | norimasu | to ride, to board | バスに のります。 | I take the bus.
おります | orimasu | to get off | つぎの えきで おります。 | I get off at the next station.
つきます | tsukimasu | to arrive | 九時に つきます。 | I arrive at nine.
ちず | chizu | map | ちずを みせてください。 | Please show me the map.
みち | michi | road, way | みちが わかりません。 | I do not know the way.

## feelings | Feelings & Describing Things | 😊 | A1 | How you feel and what things are like
うれしい | ureshii | happy | あえて うれしいです。 | I am happy to meet you.
かなしい | kanashii | sad | かなしい えいがでした。 | It was a sad movie.
たのしい | tanoshii | fun | パーティーは たのしかったです。 | The party was fun.
おもしろい | omoshiroi | interesting, funny | この 本は おもしろいです。 | This book is interesting.
つまらない | tsumaranai | boring | えいがは つまらなかったです。 | The movie was boring.
いそがしい | isogashii | busy | 今日は いそがしいです。 | I am busy today.
つかれました | tsukaremashita | I am tired | きょうは つかれました。 | I am tired today.
げんき | genki | healthy, well | おげんきですか。 | How are you?
すき | suki | to like | ラーメンが すきです。 | I like ramen.
きらい | kirai | to dislike | さかなは きらいです。 | I dislike fish.
大きい | おおきい ; ōkii | big | 大きい いえです。 | It is a big house.
小さい | ちいさい ; chiisai | small | 小さい くるまです。 | It is a small car.
あたらしい | atarashii | new | あたらしい くつです。 | They are new shoes.
ふるい | furui | old | ふるい いえです。 | It is an old house.
あつい | atsui | hot | 今日は あついです。 | It is hot today.
さむい | samui | cold | 今日は さむいです。 | It is cold today.
きれい | kirei | pretty, clean | きれいな まちです。 | It is a pretty town.
しずか | shizuka | quiet | しずかな へやです。 | It is a quiet room.

## verbs | Everyday Verbs | 🏃 | A1 | The actions you will use most, in the polite ます form
食べます | たべます ; tabemasu | to eat | あさごはんを 食べます。 | I eat breakfast.
飲みます | のみます ; nomimasu | to drink | 水を 飲みます。 | I drink water.
見ます | みます ; mimasu | to see, to watch | テレビを 見ます。 | I watch TV.
行きます | いきます ; ikimasu | to go | がっこうへ 行きます。 | I go to school.
来ます | きます ; kimasu | to come | ともだちが 来ます。 | My friend comes.
かえります | kaerimasu | to return, to go home | 六時に かえります。 | I go home at six.
します | shimasu | to do | しゅくだいを します。 | I do my homework.
ききます | kikimasu | to listen, to ask | おんがくを ききます。 | I listen to music.
はなします | hanashimasu | to speak | 日本語を はなします。 | I speak Japanese.
よみます | yomimasu | to read | 本を よみます。 | I read a book.
かきます | kakimasu | to write | てがみを かきます。 | I write a letter.
ねます | nemasu | to sleep | じゅうじに ねます。 | I go to bed at ten.
おきます | okimasu | to wake up | 七時に おきます。 | I get up at seven.
あいます | aimasu | to meet | ともだちに あいます。 | I meet a friend.
分かります | わかります ; wakarimasu | to understand | 日本語が 分かります。 | I understand Japanese.
べんきょうします | benkyō shimasu | to study | まいにち べんきょうします。 | I study every day.
はたらきます | hatarakimasu | to work | かいしゃで はたらきます。 | I work at a company.
あそびます | asobimasu | to play | こうえんで あそびます。 | I play in the park.

## school | School & Work | 💼 | A1 | The classroom, the office and the words around them
べんきょう | benkyō | study | べんきょうは たのしいです。 | Studying is fun.
しゅくだい | shukudai | homework | しゅくだいが おおいです。 | There is a lot of homework.
テスト | tesuto | test | あした テストが あります。 | There is a test tomorrow.
じゅぎょう | jugyō | class, lesson | じゅぎょうは 九時からです。 | Class starts at nine.
本 | ほん ; hon | book | 本を よみます。 | I read a book.
ノート | nōto | notebook | ノートを かいます。 | I buy a notebook.
えんぴつ | enpitsu | pencil | えんぴつで かきます。 | I write with a pencil.
ペン | pen | pen | ペンを かしてください。 | Please lend me a pen.
じしょ | jisho | dictionary | じしょを つかいます。 | I use a dictionary.
かいしゃ | kaisha | company | かいしゃは えきの ちかくです。 | The company is near the station.
しごと | shigoto | job, work | しごとは いそがしいです。 | Work is busy.
かいぎ | kaigi | meeting | かいぎは 三時からです。 | The meeting is from three.
やすみ | yasumi | holiday, day off | 日曜日は やすみです。 | Sunday is a day off.
日本語 | にほんご ; nihongo | Japanese language | 日本語は おもしろいです。 | Japanese is interesting.
えいご | eigo | English | えいごが わかりますか。 | Do you understand English?
しつもん | shitsumon | question | しつもんが あります。 | I have a question.
こたえ | kotae | answer | こたえは なんですか。 | What is the answer?

## body | Body & Health | 🏥 | A1 | Parts of the body and saying you are not well
あたま | atama | head | あたまが いたいです。 | I have a headache.
かお | kao | face | かおを あらいます。 | I wash my face.
目 | め ; me | eye | 目が いたいです。 | My eyes hurt.
耳 | みみ ; mimi | ear | 耳が いいです。 | I have good hearing.
口 | くち ; kuchi | mouth | 口を あけてください。 | Please open your mouth.
はな | hana | nose | はなが たかいです。 | He has a tall nose.
手 | て ; te | hand | 手を あらいます。 | I wash my hands.
足 | あし ; ashi | foot, leg | 足が いたいです。 | My leg hurts.
おなか | onaka | stomach | おなかが すきました。 | I am hungry.
からだ | karada | body | からだに いいです。 | It is good for the body.
びょうき | byōki | illness | びょうきで やすみます。 | I am off sick.
くすり | kusuri | medicine | くすりを のみます。 | I take medicine.
いたい | itai | painful | あたまが いたいです。 | My head hurts.
ねつ | netsu | fever | ねつが あります。 | I have a fever.
かぜ | kaze | a cold | かぜを ひきました。 | I caught a cold.
いしゃ | isha | doctor | いしゃに いきます。 | I go to the doctor.

## weather | Weather & Nature | 🌤️ | A1 | The sky, the seasons' weather and the world around you
てんき | tenki | weather | 今日は いい てんきです。 | The weather is nice today.
はれ | hare | sunny | あしたは はれです。 | Tomorrow will be sunny.
あめ | ame | rain | 今日は あめです。 | It is rainy today.
ゆき | yuki | snow | ゆきが ふります。 | It snows.
くもり | kumori | cloudy | 今日は くもりです。 | It is cloudy today.
そら | sora | sky | そらが あおいです。 | The sky is blue.
山 | やま ; yama | mountain | 山に のぼります。 | I climb the mountain.
川 | かわ ; kawa | river | 川で およぎます。 | I swim in the river.
うみ | umi | sea | うみへ いきます。 | I go to the sea.
木 | き ; ki | tree | 大きい 木です。 | It is a big tree.
はな | hana | flower | はなが きれいです。 | The flowers are pretty.
月 | つき ; tsuki | moon | 月が きれいです。 | The moon is beautiful.
いぬ | inu | dog | いぬが すきです。 | I like dogs.
ねこ | neko | cat | ねこが います。 | There is a cat.
とり | tori | bird | とりが とんでいます。 | A bird is flying.
ほし | hoshi | star | ほしが みえます。 | I can see the stars.

## colors | Colours & Describing | 🎨 | A1 | Colours and a few words for how things look
いろ | iro | colour | すきな いろは なんですか。 | What is your favourite colour?
あか | aka | red | あかい くるまです。 | It is a red car.
あお | ao | blue | そらが あおいです。 | The sky is blue.
しろ | shiro | white | しろい シャツを かいます。 | I buy a white shirt.
くろ | kuro | black | くろい くつを はきます。 | I wear black shoes.
きいろ | kiiro | yellow | きいろい はなです。 | It is a yellow flower.
みどり | midori | green | みどりの おちゃを のみます。 | I drink green tea.
ちゃいろ | chairo | brown | ちゃいろの かばんです。 | It is a brown bag.
ピンク | pinku | pink | ピンクの ふくが すきです。 | I like pink clothes.
オレンジ | orenji | orange | オレンジの ジュースを ください。 | Orange juice, please.
むらさき | murasaki | purple | むらさきの はなが きれいです。 | The purple flowers are pretty.
はいいろ | haiiro | grey | はいいろの そらです。 | It is a grey sky.
あかるい | akarui | bright | あかるい へやです。 | It is a bright room.
くらい | kurai | dark | この へやは くらいです。 | This room is dark.
ひろい | hiroi | wide, spacious | ひろい こうえんです。 | It is a spacious park.
`)
