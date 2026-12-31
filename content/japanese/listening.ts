import { parseListening } from '../practiceParser'

// Short Japanese sentences for the listening drills: level | sentence | respelling | English.
// The sentence is written WITH spaces between words (that is the segmentation used for the tap-the-words tiles); the stored
// text has the spaces removed. When the sentence contains kanji, the respelling is "kana reading ; romaji" so learners
// without a Japanese keyboard can answer in romaji and anyone can answer in hiragana.

export const japaneseListening = parseListening('ja', `
A1 | おはよう ございます。 | ohayō gozaimasu | Good morning.
A1 | はじめまして。 | hajimemashite | Nice to meet you.
A1 | わたし は マリア です。 | watashi wa Maria desu | I am Maria.
A1 | おなまえ は なん です か。 | onamae wa nan desu ka | What is your name?
A1 | わたし は 学生 です。 | わたしは がくせいです。 ; watashi wa gakusei desu | I am a student.
A1 | これ は なん です か。 | kore wa nan desu ka | What is this?
A1 | これ は わたし の 本 です。 | これは わたしの ほんです。 ; kore wa watashi no hon desu | This is my book.
A1 | トイレ は どこ です か。 | toire wa doko desu ka | Where is the toilet?
A1 | いま 何時 です か。 | いま なんじですか。 ; ima nanji desu ka | What time is it now?
A1 | 七時 です。 | しちじです。 ; shichiji desu | It is seven o'clock.
A1 | 日本語 が 分かります か。 | にほんごが わかりますか。 ; nihongo ga wakarimasu ka | Do you understand Japanese?
A1 | すこし 分かります。 | すこし わかります。 ; sukoshi wakarimasu | I understand a little.
A1 | もう いちど おねがいします。 | mō ichido onegaishimasu | Once more, please.
A1 | ゆっくり おねがいします。 | yukkuri onegaishimasu | Slowly, please.
A1 | 水 を ください。 | みずを ください。 ; mizu o kudasai | Water, please.
A1 | コーヒー を ください。 | kōhī o kudasai | Coffee, please.
A1 | すし が たべたい です。 | sushi ga tabetai desu | I want to eat sushi.
A1 | これ は いくら です か。 | kore wa ikura desu ka | How much is this?
A1 | 千円 です。 | せんえんです。 ; sen'en desu | It is 1,000 yen.
A1 | たかい です ね。 | takai desu ne | It is expensive, isn't it?
A1 | えき は どこ です か。 | eki wa doko desu ka | Where is the station?
A1 | まっすぐ いって ください。 | massugu itte kudasai | Please go straight.
A1 | みぎ に まがって ください。 | migi ni magatte kudasai | Please turn right.
A1 | まいにち 日本語 を べんきょう します。 | まいにち にほんごを べんきょうします。 ; mainichi nihongo o benkyō shimasu | I study Japanese every day.
A1 | 今日 は いい てんき です ね。 | きょうは いい てんきですね。 ; kyō wa ii tenki desu ne | The weather is nice today, isn't it?
A1 | あした がっこう へ いきます。 | ashita gakkō e ikimasu | I go to school tomorrow.
A1 | 月曜日 に ともだち に あいます。 | げつようびに ともだちに あいます。 ; getsuyōbi ni tomodachi ni aimasu | I meet a friend on Monday.
A1 | パン を たべます。 | pan o tabemasu | I eat bread.
A1 | ともだち と いっしょ に いきます。 | tomodachi to issho ni ikimasu | I go together with a friend.
A1 | わたし の かぞく は よにん です。 | watashi no kazoku wa yonin desu | My family is four people.
A1 | おとうさん は 先生 です。 | おとうさんは せんせいです。 ; otōsan wa sensei desu | My father is a teacher.
A1 | ねこ が います。 | neko ga imasu | There is a cat.
A1 | つくえ の うえ に 本 が あります。 | つくえの うえに ほんが あります。 ; tsukue no ue ni hon ga arimasu | There is a book on the desk.
A1 | この りんご は おいしい です。 | kono ringo wa oishii desu | This apple is delicious.
A1 | きのう テレビ を 見ました。 | きのう てれびを みました。 ; kinō terebi o mimashita | I watched TV yesterday.
A1 | 今日 は さむい です。 | きょうは さむいです。 ; kyō wa samui desu | It is cold today.
A1 | どういたしまして。 | dōitashimashite | You are welcome.
A1 | また あした。 | mata ashita | See you tomorrow.
`)
