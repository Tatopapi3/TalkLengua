import { parseDialogues } from '../practiceParser'

// Mandarin dialogues. Each block: @dialogue header, lines (speaker | Chinese | pinyin | English), @glossary (every word that
// appears), @questions (prompt | right answer | wrong answers...). The Chinese is written WITH spaces between words: that is
// the segmentation used for tap-a-word glosses; the stored text has the spaces removed.

export const chineseDialogues = parseDialogues('zh', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet in a classroom
小明 | 你好！ 我 叫 小明。 | nǐ hǎo! wǒ jiào Xiǎomíng. | Hello! My name is Xiaoming.
玛丽亚 | 你好！ 我 叫 玛丽亚。 | nǐ hǎo! wǒ jiào Mǎlìyà. | Hello! My name is Maria.
小明 | 很 高兴 认识 你。 你 是 学生 吗？ | hěn gāoxìng rènshi nǐ. nǐ shì xuésheng ma? | Nice to meet you. Are you a student?
玛丽亚 | 是 的， 我 是 学生。 你 呢？ | shì de, wǒ shì xuésheng. nǐ ne? | Yes, I am a student. And you?
小明 | 我 也 是 学生。 | wǒ yě shì xuésheng. | I am a student too.
玛丽亚 | 太 好 了！ | tài hǎo le! | Great!
@glossary
你好 = hello
我 = I, me
叫 = to be called
小明 = Xiaoming (a name)
玛丽亚 = Maria (a name)
很 = very
高兴 = glad, happy
认识 = to know, to meet
你 = you
是 = to be; yes
学生 = student
吗 = question particle
的 = of; (是的 = yes, that is right)
呢 = and you? (return question)
也 = also, too
太 = too, very
好 = good
了 = (completed or changed state)
@questions
What is the boy's name? | Xiaoming | Maria | Tom | Wang
What does Maria do? | She is a student | She is a teacher | She is a doctor | She is a cook
What does Xiaoming say at the end? | He is a student too | He is a teacher | He is busy | He is hungry

@dialogue cafe | At the Café | ☕ | A1 | A customer orders a drink
服务员 | 你好！ 你 想 喝 什么？ | nǐ hǎo! nǐ xiǎng hē shénme? | Hello! What would you like to drink?
客人 | 我 要 一 杯 咖啡。 | wǒ yào yì bēi kāfēi. | I would like a cup of coffee.
服务员 | 要 热 的 还是 冰 的？ | yào rè de háishi bīng de? | Hot or iced?
客人 | 热 的， 谢谢。 多少 钱？ | rè de, xièxie. duōshao qián? | Hot, thank you. How much is it?
服务员 | 二十 块。 | èrshí kuài. | Twenty yuan.
客人 | 好 的， 给 你。 | hǎo de, gěi nǐ. | OK, here you are.
@glossary
你好 = hello
你 = you
想 = would like to
喝 = to drink
什么 = what
我 = I, me
要 = to want
一 = one
杯 = cup, glass (measure word)
咖啡 = coffee
热 = hot
的 = of, (hot one)
还是 = or (in questions)
冰 = iced, ice
谢谢 = thank you
多少 = how much
钱 = money
二十 = twenty
块 = yuan (spoken)
好 = good, OK
给 = to give
@questions
What does the customer order? | Coffee | Tea | Juice | Water
Hot or iced? | Hot | Iced | Both | Neither
How much is it? | Twenty yuan | Twelve yuan | Two hundred yuan | Two yuan

@dialogue directions | Asking for Directions | 🗺️ | A1 | A tourist asks a passer-by the way to the station
玛丽亚 | 请问， 车站 在 哪儿？ | qǐngwèn, chēzhàn zài nǎr? | Excuse me, where is the station?
路人 | 车站 在 前面。 | chēzhàn zài qiánmiàn. | The station is ahead.
玛丽亚 | 远 吗？ | yuǎn ma? | Is it far?
路人 | 不 远， 很 近。 走 五 分钟。 | bù yuǎn, hěn jìn. zǒu wǔ fēnzhōng. | Not far, it is close. Five minutes on foot.
玛丽亚 | 在 左边 还是 右边？ | zài zuǒbian háishi yòubian? | On the left or on the right?
路人 | 在 银行 右边。 | zài yínháng yòubian. | It is on the right of the bank.
玛丽亚 | 谢谢！ | xièxie! | Thank you!
路人 | 不 客气。 | bú kèqi. | You are welcome.
@glossary
请问 = excuse me, may I ask
车站 = station
在 = to be at, in
哪儿 = where
前面 = ahead, in front
远 = far
吗 = question particle
不 = not
很 = very
近 = near
走 = to walk
五 = five
分钟 = minutes
左边 = left side
还是 = or (in questions)
右边 = right side
银行 = bank
谢谢 = thank you
客气 = polite (不客气 = you are welcome)
@questions
Where does Maria want to go? | The station | The bank | The school | The hospital
How long is the walk? | Five minutes | Fifteen minutes | One hour | Fifty minutes
Where is it? | On the right of the bank | On the left of the bank | In front of the school | Behind the hospital

@dialogue shop | Buying a Bag | 🛍️ | A1 | A customer asks about a bag in a shop
玛丽亚 | 你好， 这个 包 多少 钱？ | nǐ hǎo, zhè ge bāo duōshao qián? | Hello, how much is this bag?
店员 | 一百 块。 | yìbǎi kuài. | A hundred yuan.
玛丽亚 | 太 贵 了。 有 便宜 一点儿 的 吗？ | tài guì le. yǒu piányi yìdiǎnr de ma? | Too expensive. Do you have a cheaper one?
店员 | 有。 这个 八十 块。 | yǒu. zhè ge bāshí kuài. | Yes. This one is eighty yuan.
玛丽亚 | 好， 我 要 这个。 | hǎo, wǒ yào zhè ge. | OK, I will take this one.
店员 | 好 的。 谢谢！ | hǎo de. xièxie! | OK. Thank you!
@glossary
你好 = hello
这个 = this one
包 = bag
多少 = how much
钱 = money
一百 = one hundred
块 = yuan (spoken)
太 = too
贵 = expensive
了 = (completed or changed state)
有 = to have, there is
便宜 = cheap
一点儿 = a little
的 = of, (cheaper one)
吗 = question particle
八十 = eighty
好 = good, OK
我 = I, me
要 = to want, to take
谢谢 = thank you
@questions
How much is the first bag? | A hundred yuan | Eighty yuan | Ten yuan | Eight yuan
What does Maria ask for? | A cheaper one | A bigger one | A red one | A newer one
Which bag does she buy? | The eighty-yuan bag | The hundred-yuan bag | Both bags | Neither bag

@dialogue family | Talking About Family | 👨‍👩‍👧 | A1 | Two classmates talk about their families
小明 | 你 家 有 几 口 人？ | nǐ jiā yǒu jǐ kǒu rén? | How many people are in your family?
玛丽亚 | 四 口 人。 有 爸爸、 妈妈、 哥哥 和 我。 | sì kǒu rén. yǒu bàba, māma, gēge hé wǒ. | Four. My dad, my mum, my older brother and me.
小明 | 你 爸爸 做 什么 工作？ | nǐ bàba zuò shénme gōngzuò? | What does your dad do?
玛丽亚 | 他 是 老师。 妈妈 是 医生。 | tā shì lǎoshī. māma shì yīshēng. | He is a teacher. My mum is a doctor.
小明 | 你 哥哥 呢？ | nǐ gēge ne? | And your older brother?
玛丽亚 | 他 是 大学生， 今年 二十 岁。 | tā shì dàxuéshēng, jīnnián èrshí suì. | He is a university student, twenty years old this year.
@glossary
你 = you
家 = family, home
有 = to have, there is
几 = how many (small numbers)
口 = measure word for family members
人 = person, people
四 = four
爸爸 = dad
妈妈 = mum
哥哥 = older brother
和 = and
我 = I, me
做 = to do
什么 = what
工作 = work, job
他 = he
是 = to be
老师 = teacher
医生 = doctor
呢 = and…? (return question)
大学生 = university student
今年 = this year
二十 = twenty
岁 = years old
@questions
How many people are in Maria's family? | Four | Three | Five | Twenty
What does Maria's dad do? | He is a teacher | He is a doctor | He is a student | He is a cook
How old is her older brother? | Twenty | Twelve | Twenty-five | Four

@dialogue plans | Making Plans | 📅 | A1 | Two friends decide what to do on Saturday
小明 | 星期六 你 做 什么？ | xīngqī liù nǐ zuò shénme? | What are you doing on Saturday?
玛丽亚 | 我 想 去 公园。 你 呢？ | wǒ xiǎng qù gōngyuán. nǐ ne? | I would like to go to the park. And you?
小明 | 我 也 想 去！ 我们 一起 去 吧。 | wǒ yě xiǎng qù! wǒmen yìqǐ qù ba. | I want to go too! Let us go together.
玛丽亚 | 好 啊！ 几 点 见面？ | hǎo a! jǐ diǎn jiànmiàn? | Great! What time shall we meet?
小明 | 上午 十 点， 在 公园 门口。 | shàngwǔ shí diǎn, zài gōngyuán ménkǒu. | At ten in the morning, at the park entrance.
玛丽亚 | 好 的， 星期六 见！ | hǎo de, xīngqī liù jiàn! | OK, see you on Saturday!
@glossary
星期六 = Saturday
你 = you
做 = to do
什么 = what
我 = I, me
想 = would like to
去 = to go
公园 = park
呢 = and you? (return question)
也 = also, too
我们 = we, us
一起 = together
吧 = (suggestion: "let us")
好 = good, OK
啊 = (friendly or excited tone)
几 = how many, what (time)
点 = o'clock
见面 = to meet
上午 = morning
十 = ten
在 = at
门口 = entrance
的 = of (好的 = OK)
见 = to see (再见 = goodbye)
@questions
Where will they go? | To the park | To the cinema | To school | To the station
What time will they meet? | Ten in the morning | Ten at night | Two in the afternoon | Six in the evening
Where will they meet? | At the park entrance | At the station | At school | At the cinema
`)
