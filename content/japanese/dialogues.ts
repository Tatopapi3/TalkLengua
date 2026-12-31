import { parseDialogues } from '../practiceParser'

// Japanese dialogues. Each block: @dialogue header, lines (speaker | Japanese | romaji | English), @glossary (every word
// that appears), @questions (prompt | right answer | wrong answers...). The Japanese is written WITH spaces between words:
// that is the segmentation used for tap-a-word glosses; the stored text has the spaces removed.

export const japaneseDialogues = parseDialogues('ja', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet in a classroom
たなか | はじめまして。 たなか です。 | hajimemashite. Tanaka desu. | Nice to meet you. I am Tanaka.
マリア | はじめまして。 マリア です。 どうぞ よろしく。 | hajimemashite. Maria desu. dōzo yoroshiku. | Nice to meet you. I am Maria. Pleased to meet you.
たなか | マリア さん は 学生 です か。 | Maria-san wa gakusei desu ka. | Maria, are you a student?
マリア | はい、 学生 です。 たなか さん は？ | hai, gakusei desu. Tanaka-san wa? | Yes, I am a student. And you, Mr. Tanaka?
たなか | わたし は 先生 です。 | watashi wa sensei desu. | I am a teacher.
マリア | そう です か。 いい です ね。 | sō desu ka. ii desu ne. | I see. That is nice.
@glossary
はじめまして = nice to meet you
たなか = Tanaka (a surname)
です = is, am (polite)
マリア = Maria
どうぞ = please, go ahead
よろしく = pleased to meet you
さん = Mr., Ms. (polite title)
は = topic marker (read "wa")
学生 = student
か = question marker
はい = yes
わたし = I, me
先生 = teacher
そう = so, that way
いい = good, nice
ね = isn't it? (seeking agreement)
@questions
What does Maria do? | She is a student | She is a teacher | She is a doctor | She is an office worker
What does Mr. Tanaka do? | He is a teacher | He is a student | He is a doctor | He is Maria's father
What does いいですね mean here? | That is nice, isn't it? | That is expensive. | That is far. | That is difficult.

@dialogue cafe | At the Café | ☕ | A1 | A customer orders a drink and a snack
てんいん | いらっしゃいませ。 | irasshaimase. | Welcome.
きゃく | コーヒー を ください。 | kōhī o kudasai. | Coffee, please.
てんいん | ホット です か、 アイス です か。 | hotto desu ka, aisu desu ka. | Hot or iced?
きゃく | ホット を おねがいします。 | hotto o onegaishimasu. | Hot, please.
てんいん | ケーキ は どう です か。 | kēki wa dō desu ka. | How about some cake?
きゃく | いいえ、 けっこう です。 いくら です か。 | iie, kekkō desu. ikura desu ka. | No, thank you. How much is it?
てんいん | 四百円 です。 | yonhyaku-en desu. | It is 400 yen.
@glossary
いらっしゃいませ = welcome (said by shop staff)
コーヒー = coffee
を = object marker (read "o")
ください = please give me
ホット = hot
です = is, am (polite)
か = question marker
アイス = iced, ice
おねがいします = please, I request
ケーキ = cake
は = topic marker (read "wa")
どう = how about
いいえ = no
けっこう = that is enough, no thank you
いくら = how much
四百円 = 400 yen
@questions
What does the customer order? | Hot coffee | Iced coffee | Tea | Juice
Does the customer take a cake? | No | Yes | Two | We are not told
How much is the order? | 400 yen | 300 yen | 1,400 yen | 40 yen

@dialogue directions | Asking for Directions | 🗺️ | A1 | A tourist asks a police officer the way to the station
マリア | すみません、 えき は どこ です か。 | sumimasen, eki wa doko desu ka. | Excuse me, where is the station?
おまわりさん | えき です か。 まっすぐ いって ください。 | eki desu ka. massugu itte kudasai. | The station? Please go straight.
マリア | とおい です か。 | tōi desu ka. | Is it far?
おまわりさん | いいえ、 ちかい です。 五分 です。 | iie, chikai desu. gofun desu. | No, it is close. It is five minutes.
マリア | みぎ です か、 ひだり です か。 | migi desu ka, hidari desu ka. | Right or left?
おまわりさん | ぎんこう の となり です。 | ginkō no tonari desu. | It is next to the bank.
マリア | ありがとう ございます。 | arigatō gozaimasu. | Thank you.
@glossary
すみません = excuse me
えき = station
は = topic marker (read "wa")
どこ = where
です = is, am (polite)
か = question marker
まっすぐ = straight ahead
いって = go (て-form of いく)
ください = please
とおい = far
いいえ = no
ちかい = near, close
五分 = five minutes
みぎ = right
ひだり = left
ぎんこう = bank
の = of, 's
となり = next to
ありがとう = thank you
ございます = (polite ending of ありがとう)
@questions
Where does Maria want to go? | The station | The bank | The school | The hospital
How long does it take? | Five minutes | Fifteen minutes | One hour | Fifty minutes
Where is it? | Next to the bank | Next to the park | Next to the school | Next to the hospital

@dialogue shop | Buying a Bag | 🛍️ | A1 | A customer asks about a bag in a shop
マリア | すみません、 この かばん は いくら です か。 | sumimasen, kono kaban wa ikura desu ka. | Excuse me, how much is this bag?
てんいん | 三千円 です。 | sanzen-en desu. | It is 3,000 yen.
マリア | ちょっと たかい です ね。 | chotto takai desu ne. | It is a little expensive.
てんいん | これ は どう です か。 二千円 です。 | kore wa dō desu ka. nisen-en desu. | How about this one? It is 2,000 yen.
マリア | いい です ね。 それ を ください。 | ii desu ne. sore o kudasai. | Nice. I will take that one.
てんいん | ありがとう ございます。 | arigatō gozaimasu. | Thank you.
@glossary
すみません = excuse me
この = this (before a noun)
かばん = bag
は = topic marker (read "wa")
いくら = how much
です = is, am (polite)
か = question marker
三千円 = 3,000 yen
ちょっと = a little
たかい = expensive
ね = isn't it? (seeking agreement)
これ = this one
どう = how about
二千円 = 2,000 yen
いい = good, nice
それ = that one
を = object marker (read "o")
ください = please give me
ありがとう = thank you
ございます = (polite ending of ありがとう)
@questions
How much is the first bag? | 3,000 yen | 2,000 yen | 300 yen | 200 yen
Why does Maria say たかいですね? | The first bag is a little expensive | She loves it | It is cheap | She forgot her money
Which bag does Maria buy? | The 2,000-yen bag | The 3,000-yen bag | Both bags | Neither bag

@dialogue family | Talking About Family | 👨‍👩‍👧 | A1 | Two classmates talk about their families
マリア | たなか さん の かぞく は 何人 です か。 | Tanaka-san no kazoku wa nannin desu ka. | Tanaka, how many people are in your family?
たなか | よにん です。 おとうさん と おかあさん と いもうと と わたし です。 | yonin desu. otōsan to okāsan to imōto to watashi desu. | Four. My father, my mother, my younger sister and me.
マリア | おとうさん は 先生 です か。 | otōsan wa sensei desu ka. | Is your father a teacher?
たなか | はい、 先生 です。 おかあさん は いしゃ です。 | hai, sensei desu. okāsan wa isha desu. | Yes, he is a teacher. My mother is a doctor.
マリア | すごい です ね。 いもうと さん は？ | sugoi desu ne. imōto-san wa? | Wow. And your younger sister?
たなか | いもうと は 九さい です。 | imōto wa kyūsai desu. | She is nine years old.
@glossary
たなか = Tanaka (a surname)
さん = Mr., Ms. (polite title)
の = of, 's
かぞく = family
は = topic marker (read "wa")
何人 = how many people
です = is, am (polite)
か = question marker
よにん = four people
おとうさん = father
と = and
おかあさん = mother
いもうと = younger sister
わたし = I, me
先生 = teacher
はい = yes
いしゃ = doctor
すごい = amazing, wow
ね = isn't it? (seeking agreement)
九さい = nine years old
@questions
How many people are in Tanaka's family? | Four | Three | Five | Nine
What does Tanaka's father do? | He is a teacher | He is a doctor | He is a student | He is a cook
How old is Tanaka's younger sister? | Nine | Nineteen | Six | Four

@dialogue plans | Making Plans | 📅 | A1 | Two friends decide what to do on Saturday
たなか | 土曜日 に なに を します か。 | doyōbi ni nani o shimasu ka. | What are you doing on Saturday?
マリア | えいが を 見ます。 たなか さん は？ | eiga o mimasu. Tanaka-san wa? | I will watch a movie. And you, Tanaka?
たなか | わたし は ともだち と こうえん へ いきます。 | watashi wa tomodachi to kōen e ikimasu. | I will go to the park with a friend.
マリア | いい です ね。 いっしょ に いきません か。 | ii desu ne. issho ni ikimasen ka. | Nice. Shall we go together?
たなか | いい です よ。 一時 に えき で あいましょう。 | ii desu yo. ichiji ni eki de aimashō. | Sure. Let's meet at the station at one o'clock.
マリア | はい、 たのしみ です。 | hai, tanoshimi desu. | Yes, I am looking forward to it.
@glossary
土曜日 = Saturday
に = at, on (time marker)
なに = what
を = object marker (read "o")
します = do (polite)
か = question marker
えいが = movie
見ます = watch, see (polite)
たなか = Tanaka (a surname)
さん = Mr., Ms. (polite title)
は = topic marker (read "wa")
わたし = I, me
ともだち = friend
と = with, and
こうえん = park
へ = to, toward (read "e")
いきます = go (polite)
いい = good, nice
です = is, am (polite)
ね = isn't it? (seeking agreement)
いっしょ = together
いきません = do not go (polite negative)
よ = (adds emphasis: "you know")
一時 = one o'clock
えき = station
で = at (place of action)
あいましょう = let's meet
はい = yes
たのしみ = looking forward to it
@questions
What will Maria do on Saturday? | Watch a movie | Go to the park | Study | Work
Where will Tanaka go? | To the park | To the cinema | To the station | To school
When and where will they meet? | At one o'clock, at the station | At three o'clock, at the park | At nine o'clock, at school | At one o'clock, at the cinema
`)
