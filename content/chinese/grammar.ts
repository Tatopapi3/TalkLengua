import { parseGrammarUnits } from '../courseParser'

// Mandarin A1 (about HSK 1), Simplified characters. Examples are written | English | pinyin. Every quiz is multiple choice
// (the FIRST option is correct; the parser shuffles), so no Chinese keyboard is needed.

export const chineseGrammarUnits = parseGrammarUnits('zh', `
# A1 | Word Order and 是 | Subject, verb, object, and "to be" without conjugation
## explanation
Basic word order is Subject + Verb + Object, just like English: 我喝水 (Wǒ hē shuǐ), "I drink water".
Chinese verbs never change form. 是 (shì) means "am / is / are" for every person: 我是学生 (I am a student), 他是老师 (He is a teacher).
是 joins two nouns. It is NOT used before an adjective: say 我很忙 (I am busy), not 我是忙.
Pronouns: 我 (I), 你 (you), 他 (he), 她 (she), 它 (it), and add 们 for plurals: 我们 (we), 你们 (you, plural), 他们 (they).
## examples
我是学生。 | I am a student. | Wǒ shì xuésheng.
她是我的老师。 | She is my teacher. | Tā shì wǒ de lǎoshī.
你们是中国人吗？ | Are you (all) Chinese? | Nǐmen shì Zhōngguó rén ma?
我喝水。 | I drink water. | Wǒ hē shuǐ.
他们吃饭。 | They are eating. | Tāmen chī fàn.
## lesson | S + V + O and 是
Order: who + does what + to what. The verb never changes, so 是 is the same for everyone.
Plural: add 们 to the pronoun (我们, 你们, 他们). Possession: add 的 (我的 = my).
## quiz
mc | 是 | How do you say "I am a student"? | 我是学生。 | 是我学生。 | 我学生是。 | 学生我是。
mc | 是 | What does 她是老师 mean? | She is a teacher. | He is a teacher. | She is a student. | I am a teacher.
mc | Pronouns | How do you say "we"? | 我们 | 你们 | 他们 | 我的
mc | Verbs | Which sentence is correct? | 他是中国人。 | 他们是中国人了吗。 | 他是不中国人。 | 他中国人是。
mc | Word order | What does 我喝水 mean? | I drink water. | Water drinks me. | I want water. | I do not drink water.
mc | 的 | What does 我的 mean? | my | I | we | me too

# A1 | Questions with 吗, 呢 and Question Words | Asking without changing the word order
## explanation
For a yes/no question, add 吗 (ma) at the end of a statement: 你是学生吗？ (Are you a student?) Word order does not change.
呢 (ne) asks "and what about…?": 我很好，你呢？ (I am fine, and you?)
Question words take the place of the answer: 什么 (shénme, what), 谁 (shéi, who), 哪儿 / 哪里 (nǎr / nǎlǐ, where), 几 (jǐ, how many, small numbers), 多少 (duōshao, how many/much), 怎么 (zěnme, how).
Never add 吗 to a sentence that already has a question word.
## examples
你好吗？ | How are you? | Nǐ hǎo ma?
你叫什么名字？ | What is your name? | Nǐ jiào shénme míngzi?
他是谁？ | Who is he? | Tā shì shéi?
厕所在哪儿？ | Where is the toilet? | Cèsuǒ zài nǎr?
这个多少钱？ | How much is this? | Zhè ge duōshao qián?
## lesson | 吗, 呢 and question words
Yes/no: statement + 吗. "And you?": 你呢？ Information: put 什么 / 谁 / 哪儿 / 几 where the answer goes.
Answer a 吗 question by repeating the verb: 你是学生吗？ 是。 / 不是。
## quiz
mc | Questions | How do you turn 你是学生 into a question? | 你是学生吗？ | 吗你是学生？ | 你吗是学生？ | 你是吗学生？
mc | Questions | What does 你呢 mean? | And you? | Who are you? | Where are you? | Are you?
mc | Question words | Which word means "who"? | 谁 | 什么 | 哪儿 | 几
mc | Question words | Which word means "where"? | 哪儿 | 谁 | 什么 | 怎么
mc | Questions | Which sentence is wrong? | 你叫什么名字吗？ | 你叫什么名字？ | 你是学生吗？ | 他是谁？
mc | Questions | What does 这个多少钱 ask? | How much is this? | Who is this? | Where is this? | What is this?

# A1 | Saying No: 不 and 没 | Two negatives and when to use each
## explanation
不 (bù) negates present and future actions, and states: 我不喝咖啡 (I don't drink coffee), 他不是老师 (He is not a teacher), 不好 (not good).
没 (méi) negates 有 (to have) and completed actions: 我没有钱 (I have no money), 昨天我没去 (Yesterday I didn't go).
Always 没有 for "does not have", never 不有.
Remember the tone change: 不 becomes bú before a fourth tone (不是 bú shì, 不对 bú duì).
Short answers: 不 / 不是 / 不对 / 没有.
## examples
我不是老师。 | I am not a teacher. | Wǒ bú shì lǎoshī.
他不喝茶。 | He does not drink tea. | Tā bù hē chá.
我没有钱。 | I do not have money. | Wǒ méiyǒu qián.
这个不好。 | This is not good. | Zhè ge bù hǎo.
我没吃饭。 | I have not eaten. | Wǒ méi chī fàn.
## lesson | 不 vs 没
不 = not (habit, now, will), and with 是 and adjectives. 没(有) = did not / do not have.
不 goes directly before the verb or adjective it negates. 不 becomes bú before a fourth tone.
## quiz
mc | Negation | How do you say "I do not have money"? | 我没有钱。 | 我不有钱。 | 我有不钱。 | 没我有钱。
mc | Negation | How do you say "He is not a teacher"? | 他不是老师。 | 他没是老师。 | 他是不老师。 | 他老师不是。
mc | Negation | Which negates 有? | 没 | 不 | 吗 | 呢
mc | Tone change | How is 不是 pronounced? | bú shì | bù shì | bǔ shì | bū shì
mc | Negation | What does 我不喝茶 mean? | I do not drink tea. | I did not drink tea. | I have no tea. | I drank tea.
mc | Negation | What does 我没吃饭 mean? | I have not eaten. | I do not eat. | I will not eat. | I eat a lot.

# A1 | Having and Being: 有 and 在 | Possession, existence and location
## explanation
有 (yǒu) means "to have" and also "there is / there are": 我有一本书 (I have a book), 这里有一个人 (There is a person here).
在 (zài) says where something is: 书在桌子上 (The book is on the table), 他在家 (He is at home).
Location words come after the noun: 上 (on), 下 (under), 里 (inside), 前 (in front), 后 (behind).
Question: 你有……吗？ and negative: 没有 (not 不有).
Difference: 有 introduces something that exists (place + 有 + thing), 在 says where a known thing is (thing + 在 + place).
## examples
我有一个哥哥。 | I have an older brother. | Wǒ yǒu yí ge gēge.
这里有一家商店。 | There is a shop here. | Zhèlǐ yǒu yì jiā shāngdiàn.
书在桌子上。 | The book is on the table. | Shū zài zhuōzi shàng.
我妈妈在家。 | My mother is at home. | Wǒ māma zài jiā.
你有没有笔？ | Do you have a pen? | Nǐ yǒu méiyǒu bǐ?
## lesson | 有 vs 在
有: [place] + 有 + [thing] (there is), or [person] + 有 + [thing] (has).
在: [thing / person] + 在 + [place]. Add a location word after the place noun: 桌子上, 家里.
Negative of both: 没有 / 不在.
## quiz
mc | 有 and 在 | How do you say "My mother is at home"? | 我妈妈在家。 | 我妈妈有家。 | 我妈妈是家。 | 在我妈妈家。
mc | 有 and 在 | How do you say "I have a brother"? | 我有一个哥哥。 | 我在一个哥哥。 | 我是一个哥哥。 | 我一个哥哥有。
mc | 有 and 在 | What does 书在桌子上 mean? | The book is on the table. | The table has a book. | The book is a table. | I have a table.
mc | 有 and 在 | Which verb says where something is? | 在 | 有 | 是 | 不
mc | Negation | How do you say "I do not have a pen"? | 我没有笔。 | 我不有笔。 | 我不在笔。 | 我没在笔。
mc | Location | What does 上 mean in 桌子上? | on top of | under | inside | behind

# A1 | Measure Words | Between a number and a noun, Chinese needs a counter
## explanation
Between a number (or 这 / 那) and a noun, Chinese uses a measure word, like "a cup of" or "a sheet of" in English, but it is used for everything: 一个人 (one person), 两本书 (two books), 三杯水 (three cups of water).
The most useful: 个 (gè) is the general one for people and many things; 本 (běn) for books; 杯 (bēi) for cups and glasses; 张 (zhāng) for flat things (paper, tickets, tables); 只 (zhī) for small animals; 件 (jiàn) for clothes and matters.
Use 两 (liǎng) rather than 二 before a measure word: 两个人 (two people), not 二个人.
Pattern: number or 这/那 + measure word + noun: 这本书 (this book), 那个人 (that person).
## examples
我有两个哥哥。 | I have two older brothers. | Wǒ yǒu liǎng ge gēge.
这是一本书。 | This is a book. | Zhè shì yì běn shū.
请给我一杯水。 | Please give me a glass of water. | Qǐng gěi wǒ yì bēi shuǐ.
那个人是谁？ | Who is that person? | Nà ge rén shì shéi?
我要三张票。 | I want three tickets. | Wǒ yào sān zhāng piào.
## lesson | Number + measure word + noun
Always insert a measure word: 一个人, 两本书, 三杯水. 个 is the safe default.
two = 两 + measure word (两个), but 二 when counting (一, 二, 三) and in 二十.
## quiz
mc | Measure words | Which is the measure word for books? | 本 | 个 | 杯 | 张
mc | Measure words | How do you say "two people"? | 两个人 | 二个人 | 两人个 | 个两人
mc | Measure words | How do you say "a glass of water"? | 一杯水 | 一个水 | 一本水 | 水一杯
mc | Measure words | What does 那个人 mean? | that person | this person | which person | every person
mc | Measure words | How do you say "three tickets"? | 三张票 | 三个票 | 票三张 | 三本票
mc | Measure words | What does 这本书 mean? | this book | this table | that book | one book

# A1 | Numbers, Time and Dates | Counting, the clock, the days and prices
## explanation
Numbers: 一 二 三 四 五 六 七 八 九 十. Beyond ten they are built: 十一 (11), 二十 (20), 二十五 (25), 一百 (100). 0 is 零 (líng).
Time: 点 (diǎn) for o'clock, 分 (fēn) for minutes, 半 (bàn) for half: 三点 (3:00), 三点半 (3:30), 三点十分 (3:10). Ask: 现在几点？ (What time is it now?)
Days: 星期一 (Monday) to 星期六, and 星期天 / 星期日 (Sunday). Months: number + 月 (三月 = March). Dates: number + 号 (五号 = the 5th). Ask: 今天几号？
Time words come BEFORE the verb: 我明天去学校 (I go to school tomorrow).
Prices: 块 (kuài) is the spoken word for yuan: 五块 (5 yuan), 多少钱？ (How much?)
## examples
现在几点？ | What time is it now? | Xiànzài jǐ diǎn?
现在三点半。 | It is half past three. | Xiànzài sān diǎn bàn.
今天星期三。 | Today is Wednesday. | Jīntiān xīngqī sān.
今天五号。 | Today is the 5th. | Jīntiān wǔ hào.
这个五块钱。 | This is five yuan. | Zhè ge wǔ kuài qián.
## lesson | Time, dates and money
Clock: 几点 (what time), 三点 (3 o'clock), 三点半 (3:30). Week: 星期一 ... 星期天. Date: 月 and 号.
Time words go before the verb. 块 = yuan in speech.
## quiz
mc | Numbers | How do you say 25? | 二十五 | 二五十 | 十二五 | 五二十
mc | Time | How do you say "It is 3:30"? | 三点半 | 三半点 | 三分半 | 半三点
mc | Days | What does 星期三 mean? | Wednesday | Tuesday | Friday | Sunday
mc | Dates | What does 今天五号 mean? | Today is the 5th. | Today is Friday. | Today is five o'clock. | Today is May.
mc | Time | Where does a time word like 明天 go? | Before the verb | After the verb | At the very end | After the object
mc | Money | What does 五块钱 mean? | five yuan | five dollars exactly | five people | fifty yuan

# A1 | Adjectives with 很, and 也 and 都 | Describing things, and "also" and "all"
## explanation
Adjectives work like verbs: no 是 is needed. 我很忙 (I am busy), 天气很好 (The weather is good). Normally 很 (hěn, very) goes before the adjective; on its own, a bare adjective suggests a comparison.
Negative: 不 + adjective: 不忙 (not busy), 不太好 (not so good).
Other degree words: 太 (tài, too), 非常 (fēicháng, extremely), 有点儿 (yǒudiǎnr, a little).
也 (yě) means "also" and 都 (dōu) means "all". They go BEFORE the verb, after the subject: 我也是学生 (I am also a student), 我们都是学生 (We are all students). Together: 也都.
## examples
我很好，谢谢。 | I am fine, thank you. | Wǒ hěn hǎo, xièxie.
今天不太热。 | It is not very hot today. | Jīntiān bú tài rè.
这个菜很好吃。 | This dish is delicious. | Zhè ge cài hěn hǎochī.
我也是学生。 | I am a student too. | Wǒ yě shì xuésheng.
我们都喝茶。 | We all drink tea. | Wǒmen dōu hē chá.
## lesson | 很, 也 and 都
Adjective predicate: Subject + 很 + adjective (no 是). Negative: 不 + adjective.
也 = also, 都 = all: put them before the verb or adjective.
## quiz
mc | Adjectives | How do you say "I am very busy"? | 我很忙。 | 我是忙。 | 我忙很。 | 我是很忙的。
mc | Adjectives | How do you say "not very good"? | 不太好 | 太不好 | 不好太 | 好不太
mc | 也 and 都 | How do you say "I am a student too"? | 我也是学生。 | 我是也学生。 | 也我是学生。 | 我是学生也。
mc | 也 and 都 | How do you say "We all drink tea"? | 我们都喝茶。 | 我们喝茶都。 | 都我们喝茶。 | 我们喝都茶。
mc | Adjectives | What does 很好吃 mean? | very delicious | very good-looking | very fast | very far
mc | Adjectives | What does 太 mean? | too (much) | not | also | all

# A1 | Wanting and Ability: 想, 要, 会 and 能 | Four small verbs that modify other verbs
## explanation
想 (xiǎng) = want to / would like to: 我想喝茶 (I would like to drink tea). 要 (yào) = want / will (stronger): 我要一杯咖啡 (I want a coffee).
会 (huì) = can (because you have learned how): 我会说中文 (I can speak Chinese). 能 (néng) = can (are able to / are allowed to): 你能来吗？ (Can you come?)
They go before the main verb, and are negated with 不: 我不想去 (I don't want to go), 我不会游泳 (I can't swim).
可以 (kěyǐ) = may, is it OK to: 我可以坐这儿吗？ (May I sit here?)
## examples
我想喝茶。 | I would like to drink tea. | Wǒ xiǎng hē chá.
我要一杯咖啡。 | I want a coffee. | Wǒ yào yì bēi kāfēi.
我会说中文。 | I can speak Chinese. | Wǒ huì shuō Zhōngwén.
你能来吗？ | Can you come? | Nǐ néng lái ma?
我可以坐这儿吗？ | May I sit here? | Wǒ kěyǐ zuò zhèr ma?
## lesson | 想, 要, 会, 能
想 + verb: would like to. 要 + verb: want to / will. 会 + verb: know how to. 能 / 可以 + verb: be able to / may.
Negative: 不想, 不要, 不会, 不能.
## quiz
mc | Modal verbs | How do you say "I can speak Chinese" (a learned skill)? | 我会说中文。 | 我想说中文。 | 我是说中文。 | 我有说中文。
mc | Modal verbs | How do you say "I would like to drink tea"? | 我想喝茶。 | 我会喝茶。 | 我是喝茶。 | 我有喝茶。
mc | Modal verbs | Which means "Can you come?" (are you able to) | 你能来吗？ | 你想来吗？ | 你是来吗？ | 你有来吗？
mc | Modal verbs | What does 我不会游泳 mean? | I cannot swim. | I do not want to swim. | I did not swim. | I swim a lot.
mc | Modal verbs | Where does 想 go in a sentence? | Before the main verb | After the object | At the very end | After 吗
mc | Modal verbs | What does 可以 mean in 我可以坐这儿吗? | may, is it OK to | must | can (have learned) | will

# A1 | Where and When: Place and Time Before the Verb | Setting the scene
## explanation
In Chinese, WHEN and WHERE come before the verb: 我明天在家吃饭 (I will eat at home tomorrow).
The place is introduced by 在 (zài, at): 他在学校学习 (He studies at school).
Typical order: Subject + Time + 在 + Place + Verb + Object.
和 (hé) means "and" (joining nouns): 我和你 (you and I). 跟 (gēn) or 和 can also mean "with": 我和朋友去 (I go with a friend).
Directions: 去 (qù, go) and 来 (lái, come) take the place directly: 我去学校 (I go to school), 他来我家 (He comes to my home).
## examples
我明天去学校。 | I go to school tomorrow. | Wǒ míngtiān qù xuéxiào.
他在家看书。 | He reads at home. | Tā zài jiā kàn shū.
我们在餐厅吃饭。 | We eat at the restaurant. | Wǒmen zài cāntīng chī fàn.
我和朋友去公园。 | I go to the park with a friend. | Wǒ hé péngyou qù gōngyuán.
你今天在哪儿工作？ | Where do you work today? | Nǐ jīntiān zài nǎr gōngzuò?
## lesson | Time and place before the verb
Time first, then place with 在, then the verb: 我 + 明天 + 在家 + 吃饭.
去 / 来 are followed by the place directly: 去学校, 来我家. 和 = and / with.
## quiz
mc | Word order | How do you say "I eat at home"? | 我在家吃饭。 | 我吃饭在家。 | 在家我吃饭。 | 我吃在家饭。
mc | Word order | How do you say "I go to school tomorrow"? | 我明天去学校。 | 我去学校明天。 | 明天我学校去。 | 我去明天学校。
mc | 和 | What does 我和朋友去 mean? | I go with a friend. | I am a friend. | My friend goes alone. | I have a friend.
mc | 在 | What does 在 mean in 他在学校学习? | at | is | not | also
mc | Word order | Where does a time word go? | Before the verb | After the object | At the very end | After 吗
mc | Word order | What does 他来我家 mean? | He comes to my home. | He is at my home. | He has a home. | My home is far.

# A1 | Completed Actions and Polite Requests: 了 and 请 | Two small words with big jobs
## explanation
了 (le) after a verb often marks a completed action: 我吃了饭 (I ate), 他来了 (He has come). At the end of a sentence it can mean a new situation: 好了 (It is good now / OK).
Do not use 了 for habits or "every day" statements, and its negative is 没 (without 了): 我没吃 (I did not eat).
请 (qǐng) makes a polite request, like "please": 请坐 (Please sit), 请问 (May I ask…), 请给我一杯水 (Please give me a glass of water).
Useful phrases: 谢谢 (thanks), 不客气 (you're welcome), 对不起 (sorry), 没关系 (it doesn't matter), 再见 (goodbye).
## examples
我吃了早饭。 | I ate breakfast. | Wǒ chī le zǎofàn.
他来了。 | He has arrived. | Tā lái le.
请坐。 | Please sit. | Qǐng zuò.
请问，厕所在哪儿？ | Excuse me, where is the toilet? | Qǐngwèn, cèsuǒ zài nǎr?
谢谢！不客气。 | Thank you! You are welcome. | Xièxie! Bú kèqi.
## lesson | 了 and 请
Verb + 了 = the action happened. Sentence-final 了 = a change ("now it is…").
Negate a past action with 没 and drop 了. 请 + verb = please do.
## quiz
mc | 了 | How do you say "I ate (a meal)"? | 我吃了饭。 | 我吃饭了吗不。 | 我是吃饭。 | 我吃不饭。
mc | 了 | How do you say "I did not eat"? | 我没吃饭。 | 我不吃了饭。 | 我没吃了饭。 | 我吃了没饭。
mc | 请 | What does 请坐 mean? | Please sit. | I sit. | Do not sit. | Sit and eat.
mc | Phrases | What do you say to answer 谢谢? | 不客气 | 对不起 | 再见 | 请问
mc | Phrases | What does 对不起 mean? | sorry | thank you | please | hello
mc | Phrases | What does 请问 mean? | Excuse me, may I ask... | Please sit | You are welcome | Goodbye
`)
