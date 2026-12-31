import { parseSoundLessons } from '../courseParser'

// Japanese script modules: hiragana, katakana, combined sounds and the first kanji. Romanization is modified Hepburn
// (macron = long vowel: ō, ū). Each character row: character | romaji | example word | its romaji | meaning | note.
// For kanji the NOTE is the meaning of the character and the romaji column lists the common readings.
// Quiz questions are multiple choice only (no typing) so nobody needs a Japanese keyboard.

export const japaneseSoundLessons = parseSoundLessons('ja', `
# hira-1 | あ | Hiragana 1: Vowels and the K, S, T, N Rows | The first 25 characters: say them and write them
intro: Hiragana is the basic Japanese alphabet: every character is one sound (a "mora"), and there are 46 of them. Learn them in rows. This first module has the five vowels (a i u e o) and the K, S, T and N rows. Watch the stroke order with the Strokes button: it makes the shapes much easier to remember.
chartype: kana
## characters
あ | a | あめ | ame | rain
い | i | いぬ | inu | dog
う | u | うみ | umi | sea
え | e | えき | eki | station
お | o | おかね | okane | money
か | ka | かさ | kasa | umbrella
き | ki | きのう | kinō | yesterday
く | ku | くるま | kuruma | car
け | ke | けさ | kesa | this morning
こ | ko | こども | kodomo | child
さ | sa | さかな | sakana | fish
し | shi | しお | shio | salt | Not "si": it is "shi".
す | su | すし | sushi | sushi
せ | se | せんせい | sensei | teacher
そ | so | そら | sora | sky
た | ta | たべもの | tabemono | food
ち | chi | ちず | chizu | map | Not "ti": it is "chi".
つ | tsu | つくえ | tsukue | desk | The "ts" is one sound, as in "cats".
て | te | てがみ | tegami | letter
と | to | ともだち | tomodachi | friend
な | na | なつ | natsu | summer
に | ni | にく | niku | meat
ぬ | nu | ぬの | nuno | cloth
ね | ne | ねこ | neko | cat
の | no | のみもの | nomimono | drink
## quiz
mc | Hiragana | Which hiragana is "ka"? | か | あ | さ | た
mc | Hiragana | Which hiragana is "shi"? | し | す | せ | ち
mc | Hiragana | Which hiragana is "ne"? | ね | ぬ | の | な
mc | Hiragana | What sound is こ? | ko | ka | ki | ku
mca | Hiragana | Listen. Which character did you hear? | つ | つ | す | ち | て
mc | Hiragana | Which character is the vowel "u"? | う | え | お | い
mc | Hiragana | Which word means "dog"? | いぬ | ねこ | さかな | くるま
mc | Hiragana | In "ちず" (map), how is ち pronounced? | chi | ti | shi | tsu

# hira-2 | は | Hiragana 2: The H, M, Y, R, W Rows and ん | 21 more characters, including three special ones
intro: Now the H, M, Y, R and W rows, plus ん, the only character that is just a consonant. Two things to watch: は is read "wa" when it is the topic particle (私は), and を is read "o" and used only as a particle. Both are covered in the grammar units.
chartype: kana
## characters
は | ha | はな | hana | flower | As a particle, は is read "wa".
ひ | hi | ひこうき | hikōki | airplane
ふ | fu | ふね | fune | ship | Between "hu" and "fu": blow gently.
へ | he | へや | heya | room | As a particle, へ is read "e".
ほ | ho | ほん | hon | book
ま | ma | まど | mado | window
み | mi | みず | mizu | water
む | mu | むし | mushi | insect
め | me | めがね | megane | glasses
も | mo | もも | momo | peach
や | ya | やま | yama | mountain
ゆ | yu | ゆき | yuki | snow
よ | yo | よる | yoru | night
ら | ra | らいねん | rainen | next year | The r is a quick flap, between r, l and d.
り | ri | りんご | ringo | apple
る | ru | さる | saru | monkey
れ | re | れきし | rekishi | history
ろ | ro | ろうそく | rōsoku | candle
わ | wa | わたし | watashi | I, me
を | o | ほんを よむ | hon o yomu | to read a book | Read "o". Used only as the object particle.
ん | n | ほん | hon | book | Its own beat; sounds like m, n or ng depending on the next sound.
## quiz
mc | Hiragana | Which hiragana is "ha"? | は | ほ | ま | ひ
mc | Hiragana | Which hiragana is "ya"? | や | ゆ | よ | わ
mc | Hiragana | Which character is "ru"? | る | ろ | れ | ら
mc | Hiragana | Which character is "me"? | め | ぬ | ね | の
mc | Hiragana | How is を read? | o | wo | u | n
mca | Hiragana | Listen. Which character did you hear? | ふ | ふ | ほ | へ | む
mc | Hiragana | Which word means "mountain"? | やま | ゆき | めがね | まど
mc | Hiragana | Which character is just a consonant, with no vowel? | ん | む | ぬ | わ

# hira-3 | が | Hiragana 3: Voiced Sounds and Small Characters | Two little marks (゛ ゜) and a small つ that change the sound
intro: Add two short strokes (゛, called dakuten) to a character and the sound becomes voiced: か becomes が (ka to ga). Add a small circle (゜, handakuten) to a h-row character to make a p sound: は becomes ぱ. The small ゃ ゅ ょ attach to a character to make combined sounds (きゃ = kya), and a small っ makes the next consonant double.
chartype: kana
## characters
が | ga | がっこう | gakkō | school
ぎ | gi | ぎんこう | ginkō | bank
ぐ | gu | ぐあい | guai | condition
げ | ge | げんき | genki | healthy, well
ご | go | ごはん | gohan | meal, rice
ざ | za | ざっし | zasshi | magazine
じ | ji | じかん | jikan | time
ず | zu | ずっと | zutto | all the time
ぜ | ze | ぜんぶ | zenbu | all
ぞ | zo | ぞう | zō | elephant
だ | da | だいがく | daigaku | university
ぢ | ji | はなぢ | hanaji | nosebleed | Rare. Sounds the same as じ.
づ | zu | つづく | tsuzuku | to continue | Rare. Sounds the same as ず.
で | de | でんしゃ | densha | train
ど | do | どうぶつ | dōbutsu | animal
ば | ba | ばら | bara | rose
び | bi | びょういん | byōin | hospital
ぶ | bu | ぶた | buta | pig
べ | be | べんとう | bentō | lunch box
ぼ | bo | ぼうし | bōshi | hat
ぱ | pa | ぱんや | panya | bakery
ぴ | pi | ぴかぴか | pikapika | shiny
ぷ | pu | ぷりん | purin | pudding
ぺ | pe | ぺこぺこ | pekopeko | very hungry
ぽ | po | ぽけっと | poketto | pocket
ゃ | ya | きゃく | kyaku | guest | Small: joins the character before it.
ゅ | yu | しゅくだい | shukudai | homework | Small: joins the character before it.
ょ | yo | きょう | kyō | today | Small: joins the character before it.
っ | (pause) | きって | kitte | stamp | Small つ: hold the next consonant (kit-te).
## quiz
mc | Voiced sounds | What does the mark ゛ do to か? | It makes が (ga) | It makes ぱ (pa) | It makes き (ki) | It makes a long vowel
mc | Voiced sounds | Which character is "ba"? | ば | ぱ | は | ま
mc | Voiced sounds | Which character is "pa"? | ぱ | ば | は | が
mc | Small characters | How is きょう read? | kyō | kiyo | kiyō | kyo-u-u
mc | Small characters | What does a small っ do? | It doubles the next consonant | It makes the vowel long | It turns the sound into n | It is silent
mca | Hiragana | Listen. Which word did you hear? | がっこう | がっこう | かっこう | がこう | かこう
mc | Voiced sounds | Which word means "train"? | でんしゃ | ぜんぶ | だいがく | ぼうし
mc | Voiced sounds | Which character is "zu"? | ず | す | ぞ | づ

# kata-1 | ア | Katakana 1: Vowels and the K, S, T, N Rows | The second alphabet, used for foreign words
intro: Katakana has the same 46 sounds as hiragana, written with sharper, simpler shapes. It is used for words borrowed from other languages (コーヒー coffee, テレビ TV), foreign names, and for emphasis. You will see it on every menu and shop sign in Japan.
chartype: kana
## characters
ア | a | アメリカ | Amerika | America
イ | i | インド | Indo | India
ウ | u | ウイスキー | uisukī | whisky
エ | e | エアコン | eakon | air conditioner
オ | o | オレンジ | orenji | orange
カ | ka | カメラ | kamera | camera
キ | ki | キロ | kiro | kilo
ク | ku | クラス | kurasu | class
ケ | ke | ケーキ | kēki | cake
コ | ko | コーヒー | kōhī | coffee
サ | sa | サラダ | sarada | salad
シ | shi | シャツ | shatsu | shirt | Looks like ツ (tsu): シ's strokes point sideways, ツ's point down.
ス | su | スープ | sūpu | soup
セ | se | セーター | sētā | sweater
ソ | so | ソファ | sofa | sofa | Looks like ン (n): ソ's short stroke is on the left.
タ | ta | タクシー | takushī | taxi
チ | chi | チーズ | chīzu | cheese
ツ | tsu | ツアー | tsuā | tour
テ | te | テレビ | terebi | TV
ト | to | トイレ | toire | toilet
ナ | na | ナイフ | naifu | knife
ニ | ni | ニュース | nyūsu | news
ヌ | nu | カヌー | kanū | canoe
ネ | ne | ネクタイ | nekutai | necktie
ノ | no | ノート | nōto | notebook
## quiz
mc | Katakana | Which katakana is "ka"? | カ | ヤ | ナ | タ
mc | Katakana | Which katakana is "te"? | テ | ト | チ | ツ
mc | Katakana | Which katakana is "shi"? | シ | ツ | ソ | ン
mc | Katakana | What is カメラ? | camera | coffee | cake | class
mca | Katakana | Listen. Which character did you hear? | ケ | ケ | ク | コ | カ
mc | Katakana | What is コーヒー? | coffee | tea | cake | soup
mc | Katakana | Which katakana is "no"? | ノ | ソ | ン | ナ
mc | Katakana | What is katakana mainly used for? | Foreign loanwords and names | Verb endings | Particles | Children's books only

# kata-2 | ハ | Katakana 2: The H, M, Y, R, W Rows, ン and ー | The rest of the base katakana
intro: The remaining rows, plus ン (n) and the long-vowel bar ー. In katakana a long vowel is written with a bar instead of a second vowel: コーヒー is kōhī. The bar runs the way the text runs: horizontal in horizontal text, vertical in vertical text.
chartype: kana
## characters
ハ | ha | ハンバーガー | hanbāgā | hamburger
ヒ | hi | ヒーター | hītā | heater
フ | fu | フォーク | fōku | fork
ヘ | he | ヘリコプター | herikoputā | helicopter | Almost the same as hiragana へ.
ホ | ho | ホテル | hoteru | hotel
マ | ma | マスク | masuku | mask
ミ | mi | ミルク | miruku | milk
ム | mu | ゲーム | gēmu | game
メ | me | メニュー | menyū | menu
モ | mo | モデル | moderu | model
ヤ | ya | タイヤ | taiya | tire
ユ | yu | ユーモア | yūmoa | humor
ヨ | yo | ヨーロッパ | Yōroppa | Europe
ラ | ra | ラジオ | rajio | radio
リ | ri | リスト | risuto | list
ル | ru | ルール | rūru | rule
レ | re | レストラン | resutoran | restaurant
ロ | ro | ロボット | robotto | robot
ワ | wa | ワイン | wain | wine
ン | n | ペン | pen | pen | Looks like ソ: ン's short stroke is lower, and the long stroke sweeps up.
ー | (long vowel) | コーヒー | kōhī | coffee | Stretches the vowel before it.
## quiz
mc | Katakana | Which katakana is "mi"? | ミ | シ | ツ | ニ
mc | Katakana | Which katakana is "ra"? | ラ | ワ | フ | ヲ
mc | Katakana | What is ホテル? | hotel | hospital | hot | horse
mc | Katakana | What does ー do? | It makes the vowel before it long | It is a dash for pausing | It means "and" | It makes the sound voiced
mc | Katakana | Which katakana is "n"? | ン | ソ | ツ | シ
mca | Katakana | Listen. Which character did you hear? | レ | レ | ル | ロ | リ
mc | Katakana | What is レストラン? | restaurant | list | rule | radio
mc | Katakana | What is ミルク? | milk | menu | mask | model

# kata-3 | ガ | Katakana 3: Voiced Sounds and Small Characters | The same two marks, on katakana
intro: Dakuten (゛) and handakuten (゜) work exactly the same way on katakana: カ becomes ガ, ハ becomes パ. Small ャ ュ ョ make combined sounds (キャ kya, シュ shu, ジョ jo), and small ッ doubles the next consonant. Katakana also has a few extra combinations for foreign sounds, like ティ (ti) and ファ (fa).
chartype: kana
## characters
ガ | ga | ガス | gasu | gas
ギ | gi | ギター | gitā | guitar
グ | gu | グラス | gurasu | glass
ゲ | ge | ゲーム | gēmu | game
ゴ | go | ゴルフ | gorufu | golf
ザ | za | ピザ | piza | pizza
ジ | ji | ジュース | jūsu | juice
ズ | zu | ズボン | zubon | trousers
ゼ | ze | ゼロ | zero | zero
ゾ | zo | ゾーン | zōn | zone
ダ | da | ダンス | dansu | dance
デ | de | デパート | depāto | department store
ド | do | ドア | doa | door
バ | ba | バス | basu | bus
ビ | bi | ビール | bīru | beer
ブ | bu | ブーツ | būtsu | boots
ベ | be | ベッド | beddo | bed
ボ | bo | ボール | bōru | ball
パ | pa | パン | pan | bread
ピ | pi | ピアノ | piano | piano
プ | pu | プール | pūru | pool
ペ | pe | ページ | pēji | page
ポ | po | ポスト | posuto | mailbox
ャ | ya | キャベツ | kyabetsu | cabbage | Small: joins the character before it.
ュ | yu | シュークリーム | shūkurīmu | cream puff | Small: joins the character before it.
ョ | yo | ショップ | shoppu | shop | Small: joins the character before it.
ッ | (pause) | コップ | koppu | cup | Small ツ: hold the next consonant (kop-pu).
## quiz
mc | Katakana | Which katakana is "ba"? | バ | パ | ハ | ダ
mc | Katakana | What is ピザ? | pizza | piano | pool | page
mc | Katakana | What is ビール? | beer | bus | bed | ball
mc | Katakana | Which katakana is "pa"? | パ | バ | ハ | ガ
mc | Katakana | How is ショップ read? | shoppu | shiyopu | shōpu | shopu
mca | Katakana | Listen. Which word did you hear? | バス | バス | パス | ベス | バズ
mc | Katakana | What is ドア? | door | dance | zero | pool
mc | Katakana | What does a small ッ do? | It doubles the next consonant | It makes the vowel long | It makes the sound voiced | It is silent

# combos | 🔗 | Combined Sounds, Long Vowels and Double Consonants | How hiragana characters join up and stretch
intro: A big character followed by a small ゃ ゅ ょ makes one syllable: き + ゃ = きゃ (kya), not "ki-ya". Two more rhythm rules matter a lot. A long vowel lasts two beats: おばさん (aunt) and おばあさん (grandmother) are different words. A small っ makes a short silence before the next consonant: きて (kite, "come") and きって (kitte, "stamp") are different too.
きゃ | kya | きゃく | guest | One beat: き + small ゃ.
しゃ | sha | しゃしん | photo | One beat.
ちゃ | cha | おちゃ | tea | One beat.
じゃ | ja | じゃがいも | potato | One beat.
きゅ | kyu | きゅう | nine | The word 九 is read kyū (long).
しゅ | shu | しゅみ | hobby | One beat.
ちゅ | chu | ちゅうがっこう | junior high school | One beat.
きょ | kyo | きょう | today | Read kyō (long o).
しょ | sho | しょくじ | meal | One beat.
りょ | ryo | りょこう | travel | One beat.
ぎょ | gyo | ぎょうざ | gyoza | One beat.
じょ | jo | じょうず | skilled | One beat.
びょ | byo | びょういん | hospital | One beat.
ああ | aa | おかあさん | mother | Long a: write a second あ.
いい | ii | おにいさん | older brother | Long i: write a second い.
うう | uu | くうき | air | Long u: write a second う.
ええ / えい | ee | おねえさん | older sister | Long e: ええ, or えい as in せんせい (teacher).
おお / おう | oo | おとうさん | father | Long o: おお, or おう as in おとうさん.
っ + k, s, t, p | tt | きっぷ | ticket | Hold the consonant for one extra beat.
ん | n | ほんや | bookshop | One beat. Before b, m, p it sounds like m.
## quiz
mc | Combined sounds | How many beats is きょう (today)? | Two: kyō is "kyo" held long | Three: ki-yo-u | One | Four
mc | Combined sounds | Which is read "sha"? | しゃ | しや | じゃ | ちゃ
mc | Long vowels | Which word is "grandmother"? | おばあさん | おばさん | おじさん | おじいさん
mc | Long vowels | How do you write a long "o" sound in hiragana? | With う or お after it (おう, おお) | With a small っ | With the bar ー | With ん
mc | Double consonants | Which word is "stamp"? | きって | きて | きっと | きいて
mc | Combined sounds | What is しゅみ? | hobby | photo | tea | guest
mca | Long vowels | Listen. Which word did you hear? | せんせい | せんせい | せんせ | せんしい | せんせえ
mc | Rhythm | Why does おばさん differ from おばあさん? | The long vowel adds a beat and changes the word | They are spelled differently but sound the same | The first is katakana | The pitch is the same, so only the spelling differs

# kanji-1 | 一 | Kanji 1: Numbers and Money | Your first characters from China: one to ten, hundred, thousand, yen
intro: Kanji are characters that came from Chinese and stand for whole ideas, not just sounds. Most have two kinds of readings: an on-reading (from Chinese) used in compounds, and a kun-reading (Japanese) used when the character stands alone, so each one shows both. Start with the numbers, which are simple strokes and show up everywhere. The note shows the meaning.
chartype: kanji
## characters
一 | ichi, hito(tsu) | 一つ | hitotsu | one (thing) | one
二 | ni, futa(tsu) | 二つ | futatsu | two (things) | two
三 | san, mit(tsu) | 三つ | mittsu | three (things) | three
四 | shi, yon | 四月 | shigatsu | April | four
五 | go, itsu(tsu) | 五人 | gonin | five people | five
六 | roku, mut(tsu) | 六月 | rokugatsu | June | six
七 | shichi, nana | 七日 | nanoka | the 7th day | seven
八 | hachi, yat(tsu) | 八百 | happyaku | eight hundred | eight
九 | kyū, ku | 九月 | kugatsu | September | nine
十 | jū, tō | 十月 | jūgatsu | October | ten
百 | hyaku | 三百 | sanbyaku | three hundred | hundred
千 | sen | 二千 | nisen | two thousand | thousand
万 | man | 一万円 | ichiman'en | 10,000 yen | ten thousand
円 | en | 百円 | hyakuen | 100 yen | yen (also: circle)
## quiz
mc | Kanji | Which kanji means "three"? | 三 | 二 | 四 | 五
mc | Kanji | What does 十 mean? | ten | seven | hundred | one
mc | Kanji | What is 八百? | eight hundred | eighteen | eight thousand | eighty
mc | Kanji | How is 四月 (April) read? | shigatsu | yongatsu | shitsuki | yotsuki
mc | Kanji | Which kanji means "yen"? | 円 | 万 | 百 | 千
mc | Kanji | What is 一万円? | 10,000 yen | 1,000 yen | 100,000 yen | 1 yen
mca | Kanji | Listen. Which number did you hear? | 五 | 五 | 九 | 六 | 七
mc | Kanji | Which kanji means "thousand"? | 千 | 干 | 十 | 万

# kanji-2 | 日 | Kanji 2: Days, People and Nature | The week, the sun and moon, and everyday shapes
intro: The days of the week are named after the sun, the moon and the five elements, so these seven kanji unlock the whole calendar: 月曜日 (Monday), 火曜日 (Tuesday) and so on, all ending in 曜日 (yōbi). Add 曜 (the "day of the week" kanji), person, big, small, middle, mountain, river and rice field and you can already read plenty of signs and names.
chartype: kanji
## characters
日 | nichi, hi | 日本 | nihon | Japan | day, sun
月 | getsu, tsuki | 月曜日 | getsuyōbi | Monday | moon, month
火 | ka, hi | 火曜日 | kayōbi | Tuesday | fire
水 | sui, mizu | 水曜日 | suiyōbi | Wednesday | water
木 | moku, ki | 木曜日 | mokuyōbi | Thursday | tree, wood
金 | kin, kane | 金曜日 | kin'yōbi | Friday | gold, money
土 | do, tsuchi | 土曜日 | doyōbi | Saturday | earth, soil
人 | jin/nin, hito | 日本人 | nihonjin | Japanese person | person
大 | dai, ō(kii) | 大学 | daigaku | university | big
小 | shō, chii(sai) | 小さい | chiisai | small | small
中 | chū, naka | 中国 | Chūgoku | China | middle, inside
山 | san, yama | 火山 | kazan | volcano | mountain
川 | sen, kawa | 川の水 | kawa no mizu | river water | river
田 | den, ta | 田中 | Tanaka | Tanaka (a surname) | rice field
曜 | yō | 月曜日 | getsuyōbi | Monday | day of the week
## quiz
mc | Kanji | Which kanji means "moon"? | 月 | 日 | 火 | 木
mc | Kanji | How is 日本 read? | nihon | hinomoto | nichihon | nippon-hi
mc | Kanji | What is 火曜日? | Tuesday | Monday | Thursday | Friday
mc | Kanji | What does 水 mean? | water | fire | tree | gold
mc | Kanji | Which kanji means "mountain"? | 山 | 川 | 田 | 日
mc | Kanji | What is 日本人? | Japanese person | Japan | Japanese language | Japanese food
mca | Kanji | Listen. Which day did you hear? | 木曜日 | 木曜日 | 金曜日 | 土曜日 | 水曜日
mc | Kanji | Which two kanji together mean "university"? | 大学 | 小学 | 大小 | 学生

# kanji-3 | 学 | Kanji 3: School, Body and Daily Life | Fifteen more that appear everywhere
intro: A last set of very common kanji: body parts, school words, the verbs eat, drink, see, go and come, and words for time and place. Many verbs are written with a kanji followed by hiragana (食べる, 飲む): the hiragana ending is called okurigana, and it carries the verb's changing part.
chartype: kanji
## characters
口 | kō, kuchi | 人口 | jinkō | population | mouth
目 | moku, me | 大きい目 | ōkii me | big eyes | eye
耳 | ji, mimi | 小さい耳 | chiisai mimi | small ears | ear
手 | shu, te | 上手 | jōzu | skilled | hand
足 | soku, ashi | 一足 | issoku | a pair (of shoes) | foot, leg
年 | nen, toshi | 今年 | kotoshi | this year | year
学 | gaku, mana(bu) | 学生 | gakusei | student | study
生 | sei, i(kiru), nama | 先生 | sensei | teacher | life, birth
先 | sen, saki | 先月 | sengetsu | last month | previous, ahead
私 | shi, watashi | 私の本 | watashi no hon | my book | I, me, private
本 | hon, moto | 日本語の本 | nihongo no hon | a book in Japanese | book, origin
語 | go, kata(ru) | 日本語 | nihongo | Japanese language | language
食 | shoku, ta(beru) | 食べる | taberu | to eat | eat, food
飲 | in, no(mu) | 飲む | nomu | to drink | drink
見 | ken, mi(ru) | 見る | miru | to see, to watch | see
行 | kō/gyō, i(ku) | 行く | iku | to go | go
来 | rai, ku(ru) | 来る | kuru | to come | come
何 | nan, nani | 何時 | nanji | what time | what
今 | kon, ima | 今日 | kyō | today | now
時 | ji, toki | 時間 | jikan | time | time, hour
分 | fun/bun, wa(karu) | 分かる | wakaru | to understand | minute, understand
上 | jō, ue | 上に | ue ni | above, on top | up, above
下 | ka, shita | 下に | shita ni | below, underneath | down, below
名 | mei, na | 名前 | namae | name | name
## quiz
mc | Kanji | Which kanji means "eat"? | 食 | 飲 | 見 | 行
mc | Kanji | What is 先生? | teacher | student | school | person
mc | Kanji | How is 学生 read? | gakusei | gakuse | manabu-nama | sensei
mc | Kanji | What does 飲む mean? | to drink | to eat | to see | to go
mc | Kanji | What is 何時? | what time | today | this year | time
mc | Kanji | Which kanji means "come"? | 来 | 木 | 末 | 本
mca | Kanji | Listen. Which word did you hear? | 日本語 | 日本語 | 日本人 | 日本 | 中国
mc | Kanji | What is 名前? | name | before | tomorrow | surname
`)
