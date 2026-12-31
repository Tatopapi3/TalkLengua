import { parseDecks } from '../practiceParser'

// Mandarin vocabulary decks (Simplified characters). One card per line: target | pinyin | English | example | example in English.
// Pinyin has tone marks; a neutral tone has none (māma, xièxie). Typed answers accept the hanzi, or pinyin with tone marks,
// tone numbers (ni3 hao3) or no tones at all.

export const chineseDecks = parseDecks('zh', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you will use every day
你好 | nǐ hǎo | Hello | 你好，我叫小明。 | Hello, my name is Xiaoming.
您好 | nín hǎo | Hello (polite) | 老师，您好！ | Hello, teacher!
早上好 | zǎoshang hǎo | Good morning | 早上好，大家好。 | Good morning, everyone.
晚上好 | wǎnshang hǎo | Good evening | 晚上好，欢迎光临。 | Good evening, welcome.
晚安 | wǎn'ān | Good night | 晚安，明天见。 | Good night, see you tomorrow.
再见 | zàijiàn | Goodbye | 再见，老师。 | Goodbye, teacher.
明天见 | míngtiān jiàn | See you tomorrow | 好的，明天见！ | OK, see you tomorrow!
谢谢 | xièxie | Thank you | 谢谢你的帮助。 | Thank you for your help.
不客气 | bú kèqi | You are welcome | 不客气，没问题。 | You are welcome, no problem.
对不起 | duìbuqǐ | Sorry | 对不起，我来晚了。 | Sorry, I am late.
没关系 | méi guānxi | It does not matter | 没关系，没问题。 | It does not matter, no problem.
请 | qǐng | Please | 请进。 | Please come in.
请问 | qǐngwèn | Excuse me, may I ask | 请问，你叫什么名字？ | Excuse me, what is your name?
欢迎 | huānyíng | Welcome | 欢迎你来中国。 | Welcome to China.
很高兴认识你 | hěn gāoxìng rènshi nǐ | Nice to meet you | 你好，很高兴认识你。 | Hello, nice to meet you.
我叫 | wǒ jiào | My name is | 我叫玛丽亚。 | My name is Maria.
好的 | hǎo de | OK, good | 好的，没问题。 | OK, no problem.

## numbers | Numbers & Counting | 🔢 | A1 | Zero to a hundred, and the little words for counting
零 | líng | zero | 今天零度。 | It is zero degrees today.
一 | yī | one | 我有一个朋友。 | I have one friend.
二 | èr | two | 二月很冷。 | February is cold.
三 | sān | three | 我有三本书。 | I have three books.
四 | sì | four | 他有四个孩子。 | He has four children.
五 | wǔ | five | 现在五点。 | It is five o'clock.
六 | liù | six | 我六点起床。 | I get up at six.
七 | qī | seven | 一个星期有七天。 | A week has seven days.
八 | bā | eight | 他八岁。 | He is eight years old.
九 | jiǔ | nine | 我九点上课。 | My class starts at nine.
十 | shí | ten | 这里有十个人。 | There are ten people here.
十一 | shíyī | eleven | 他十一岁。 | He is eleven years old.
二十 | èrshí | twenty | 我二十岁。 | I am twenty years old.
一百 | yìbǎi | one hundred | 这个一百块。 | This is a hundred yuan.
两 | liǎng | two (before a measure word) | 我有两个姐姐。 | I have two older sisters.
半 | bàn | half | 现在三点半。 | It is half past three.
第一 | dì-yī | first | 这是我第一次来中国。 | This is my first time in China.
多少 | duōshao | how many, how much | 这个多少钱？ | How much is this?

## family | People & Family | 👨‍👩‍👧 | A1 | Me, you, friends and the people in your family
我 | wǒ | I, me | 我是学生。 | I am a student.
你 | nǐ | you | 你好吗？ | How are you?
他 | tā | he, him | 他是我的朋友。 | He is my friend.
她 | tā | she, her | 她是老师。 | She is a teacher.
我们 | wǒmen | we, us | 我们都是学生。 | We are all students.
朋友 | péngyou | friend | 我有两个中国朋友。 | I have two Chinese friends.
家人 | jiārén | family members | 我的家人很好。 | My family is well.
爸爸 | bàba | dad | 我爸爸是医生。 | My dad is a doctor.
妈妈 | māma | mum | 我妈妈是老师。 | My mum is a teacher.
哥哥 | gēge | older brother | 我有一个哥哥。 | I have an older brother.
姐姐 | jiějie | older sister | 我姐姐很高。 | My older sister is tall.
弟弟 | dìdi | younger brother | 我弟弟八岁。 | My younger brother is eight.
妹妹 | mèimei | younger sister | 我妹妹喜欢猫。 | My younger sister likes cats.
孩子 | háizi | child | 他们有两个孩子。 | They have two children.
老师 | lǎoshī | teacher | 老师很好。 | The teacher is nice.
学生 | xuésheng | student | 他是大学生。 | He is a university student.
中国人 | Zhōngguó rén | Chinese person | 她是中国人。 | She is Chinese.

## food | Food & Drink | 🍜 | A1 | What to order, what to eat and how to say it is delicious
饭 | fàn | meal, cooked rice | 我们去吃饭。 | Let us go and eat.
米饭 | mǐfàn | cooked rice | 我要一碗米饭。 | I would like a bowl of rice.
面条 | miàntiáo | noodles | 我喜欢吃面条。 | I like eating noodles.
面包 | miànbāo | bread | 早上我吃面包。 | I eat bread in the morning.
鸡蛋 | jīdàn | egg | 我要两个鸡蛋。 | I would like two eggs.
鱼 | yú | fish | 这个鱼很好吃。 | This fish is delicious.
肉 | ròu | meat | 我不吃肉。 | I do not eat meat.
菜 | cài | dish, vegetable | 这个菜很好吃。 | This dish is delicious.
水果 | shuǐguǒ | fruit | 我喜欢吃水果。 | I like eating fruit.
苹果 | píngguǒ | apple | 我要一个苹果。 | I would like an apple.
水 | shuǐ | water | 请给我一杯水。 | Please give me a glass of water.
茶 | chá | tea | 我喝茶，不喝咖啡。 | I drink tea, not coffee.
咖啡 | kāfēi | coffee | 他想喝咖啡。 | He would like a coffee.
牛奶 | niúnǎi | milk | 我早上喝牛奶。 | I drink milk in the morning.
啤酒 | píjiǔ | beer | 他不喝啤酒。 | He does not drink beer.
果汁 | guǒzhī | juice | 我要一杯果汁。 | I would like a glass of juice.
好吃 | hǎochī | delicious | 中国菜很好吃。 | Chinese food is delicious.
饿 | è | hungry | 我很饿。 | I am very hungry.

## places | Places & Directions | 🗺️ | A1 | Where things are and how to ask the way
家 | jiā | home | 我在家。 | I am at home.
学校 | xuéxiào | school | 我去学校。 | I go to school.
大学 | dàxué | university | 他在大学学习。 | He studies at university.
公司 | gōngsī | company | 我在公司工作。 | I work at a company.
商店 | shāngdiàn | shop | 那家商店很大。 | That shop is big.
超市 | chāoshì | supermarket | 超市在那儿。 | The supermarket is over there.
饭馆 | fànguǎn | restaurant | 这家饭馆很好。 | This restaurant is good.
医院 | yīyuàn | hospital | 医院很近。 | The hospital is near.
银行 | yínháng | bank | 银行在哪儿？ | Where is the bank?
邮局 | yóujú | post office | 邮局在左边。 | The post office is on the left.
厕所 | cèsuǒ | toilet | 请问，厕所在哪儿？ | Excuse me, where is the toilet?
公园 | gōngyuán | park | 我们去公园。 | We go to the park.
车站 | chēzhàn | station | 车站在前面。 | The station is ahead.
左边 | zuǒbian | left | 银行在左边。 | The bank is on the left.
右边 | yòubian | right | 超市在右边。 | The supermarket is on the right.
前面 | qiánmiàn | ahead, in front | 一直往前面走。 | Go straight ahead.
这儿 | zhèr | here | 请坐这儿。 | Please sit here.
那儿 | nàr | there | 他在那儿。 | He is there.
远 | yuǎn | far | 学校很远。 | The school is far.
近 | jìn | near | 我家很近。 | My home is near.

## time | Time & Days | 🕒 | A1 | Today, tomorrow, the clock and the days of the week
今天 | jīntiān | today | 今天星期三。 | Today is Wednesday.
明天 | míngtiān | tomorrow | 明天我去学校。 | I go to school tomorrow.
昨天 | zuótiān | yesterday | 昨天我在家。 | Yesterday I was at home.
今年 | jīnnián | this year | 今年我去中国。 | This year I am going to China.
现在 | xiànzài | now | 现在几点？ | What time is it now?
早上 | zǎoshang | morning | 早上我喝茶。 | I drink tea in the morning.
中午 | zhōngwǔ | noon | 中午我吃饭。 | I eat at noon.
晚上 | wǎnshang | evening, night | 晚上我看书。 | I read in the evening.
点 | diǎn | o'clock | 现在三点。 | It is three o'clock.
分钟 | fēnzhōng | minute | 十分钟后见。 | See you in ten minutes.
星期一 | xīngqī yī | Monday | 星期一我去学校。 | I go to school on Monday.
星期二 | xīngqī èr | Tuesday | 星期二我很忙。 | I am busy on Tuesday.
星期三 | xīngqī sān | Wednesday | 星期三有考试。 | There is an exam on Wednesday.
星期四 | xīngqī sì | Thursday | 星期四我休息。 | I rest on Thursday.
星期五 | xīngqī wǔ | Friday | 星期五我见朋友。 | I meet a friend on Friday.
星期六 | xīngqī liù | Saturday | 星期六我去买东西。 | I go shopping on Saturday.
星期天 | xīngqītiān | Sunday | 星期天我在家。 | I am at home on Sunday.
每天 | měitiān | every day | 我每天学习中文。 | I study Chinese every day.
月 | yuè | month | 一年有十二个月。 | A year has twelve months.
号 | hào | day of the month | 今天五号。 | Today is the 5th.

## shopping | Shopping & Money | 🛍️ | A1 | Asking prices, buying things and paying
钱 | qián | money | 我没有钱。 | I have no money.
块 | kuài | yuan (spoken) | 这个五块钱。 | This is five yuan.
多少钱 | duōshao qián | how much | 这个多少钱？ | How much is this?
贵 | guì | expensive | 这个太贵了。 | This is too expensive.
便宜 | piányi | cheap | 那个很便宜。 | That one is cheap.
买 | mǎi | to buy | 我想买一本书。 | I would like to buy a book.
卖 | mài | to sell | 这家商店卖鞋。 | This shop sells shoes.
这个 | zhè ge | this one | 我要这个。 | I want this one.
那个 | nà ge | that one | 那个多少钱？ | How much is that one?
衣服 | yīfu | clothes | 这件衣服很漂亮。 | This piece of clothing is pretty.
鞋 | xié | shoes | 我想买一双鞋。 | I would like to buy a pair of shoes.
包 | bāo | bag | 我的包在这儿。 | My bag is here.
手机 | shǒujī | mobile phone | 我的手机在桌子上。 | My phone is on the table.
一点儿 | yìdiǎnr | a little | 便宜一点儿，好吗？ | A little cheaper, OK?
太贵了 | tài guì le | too expensive | 这个太贵了。 | This is too expensive.
要 | yào | to want | 我要这个。 | I want this one.

## transport | Transport & Travel | 🚆 | A1 | Getting around town and travelling
火车 | huǒchē | train | 我坐火车去北京。 | I take the train to Beijing.
地铁 | dìtiě | subway | 地铁很方便。 | The subway is convenient.
公共汽车 | gōnggòng qìchē | bus | 我坐公共汽车去学校。 | I take the bus to school.
出租车 | chūzūchē | taxi | 我们坐出租车去。 | We take a taxi.
飞机 | fēijī | airplane | 飞机很快。 | Airplanes are fast.
汽车 | qìchē | car | 他有一辆汽车。 | He has a car.
自行车 | zìxíngchē | bicycle | 我骑自行车上学。 | I ride my bicycle to school.
票 | piào | ticket | 我要两张票。 | I want two tickets.
护照 | hùzhào | passport | 请给我你的护照。 | Please give me your passport.
酒店 | jiǔdiàn | hotel | 酒店在车站附近。 | The hotel is near the station.
旅行 | lǚxíng | to travel | 我喜欢旅行。 | I like to travel.
坐 | zuò | to sit, to travel by | 我坐地铁去公司。 | I take the subway to work.
到 | dào | to arrive | 我九点到。 | I arrive at nine.
走 | zǒu | to walk, to go | 我们走路去。 | We go on foot.
地图 | dìtú | map | 请给我一张地图。 | Please give me a map.
路 | lù | road | 这条路很长。 | This road is long.

## feelings | Feelings & Describing Things | 😊 | A1 | How you feel and what things are like
高兴 | gāoxìng | happy | 我很高兴。 | I am very happy.
难过 | nánguò | sad | 他今天很难过。 | He is sad today.
累 | lèi | tired | 我很累。 | I am tired.
忙 | máng | busy | 今天我很忙。 | I am busy today.
好 | hǎo | good | 今天天气很好。 | The weather is good today.
大 | dà | big | 这个房子很大。 | This house is big.
小 | xiǎo | small | 我的房间很小。 | My room is small.
新 | xīn | new | 这是新手机。 | This is a new phone.
旧 | jiù | old (of things) | 这是旧书。 | This is an old book.
热 | rè | hot | 今天很热。 | It is hot today.
冷 | lěng | cold | 今天很冷。 | It is cold today.
漂亮 | piàoliang | pretty | 她很漂亮。 | She is pretty.
安静 | ānjìng | quiet | 这里很安静。 | It is quiet here.
喜欢 | xǐhuan | to like | 我喜欢中国菜。 | I like Chinese food.
爱 | ài | to love | 我爱我的家人。 | I love my family.
有意思 | yǒu yìsi | interesting | 这本书很有意思。 | This book is interesting.
难 | nán | difficult | 汉语不太难。 | Chinese is not too difficult.
容易 | róngyì | easy | 这个很容易。 | This is easy.

## verbs | Everyday Verbs | 🏃 | A1 | The actions you will use most
吃 | chī | to eat | 我们去吃饭。 | Let us go and eat.
喝 | hē | to drink | 你想喝什么？ | What would you like to drink?
看 | kàn | to look, to watch | 我看电视。 | I watch TV.
听 | tīng | to listen | 我喜欢听音乐。 | I like listening to music.
说 | shuō | to speak, to say | 我会说一点儿中文。 | I can speak a little Chinese.
读 | dú | to read aloud, to study | 请读这个字。 | Please read this character.
写 | xiě | to write | 我写汉字。 | I write Chinese characters.
去 | qù | to go | 我去学校。 | I go to school.
来 | lái | to come | 他明天来。 | He comes tomorrow.
回 | huí | to return | 我六点回家。 | I go home at six.
做 | zuò | to do, to make | 你做什么工作？ | What work do you do?
睡觉 | shuìjiào | to sleep | 我十点睡觉。 | I go to bed at ten.
起床 | qǐchuáng | to get up | 我七点起床。 | I get up at seven.
学习 | xuéxí | to study | 我每天学习中文。 | I study Chinese every day.
工作 | gōngzuò | to work | 我在公司工作。 | I work at a company.
玩 | wán | to play | 孩子们在公园玩。 | The children play in the park.
见面 | jiànmiàn | to meet | 我们明天见面。 | We meet tomorrow.
知道 | zhīdào | to know | 我不知道。 | I do not know.

## school | School & Work | 💼 | A1 | The classroom, the office and the words around them
书 | shū | book | 我有一本书。 | I have a book.
笔 | bǐ | pen | 请给我一支笔。 | Please give me a pen.
本子 | běnzi | notebook | 这是我的本子。 | This is my notebook.
课 | kè | lesson, class | 今天有两节课。 | There are two classes today.
作业 | zuòyè | homework | 我有很多作业。 | I have a lot of homework.
考试 | kǎoshì | exam | 明天有考试。 | There is an exam tomorrow.
汉语 | Hànyǔ | Chinese language | 我在学汉语。 | I am learning Chinese.
英语 | Yīngyǔ | English language | 她会说英语。 | She can speak English.
问题 | wèntí | question, problem | 我有一个问题。 | I have a question.
答案 | dá'àn | answer | 这是对的答案。 | This is the right answer.
同事 | tóngshì | colleague | 他是我的同事。 | He is my colleague.
会议 | huìyì | meeting | 会议三点开始。 | The meeting starts at three.
老板 | lǎobǎn | boss | 我的老板很忙。 | My boss is busy.
休息 | xiūxi | to rest | 我们休息一下。 | Let us rest for a moment.
电脑 | diànnǎo | computer | 我的电脑很新。 | My computer is new.
电话 | diànhuà | telephone | 请给我打电话。 | Please call me.
词典 | cídiǎn | dictionary | 我用词典学汉语。 | I use a dictionary to learn Chinese.

## body | Body & Health | 🏥 | A1 | Parts of the body and saying you are not well
头 | tóu | head | 我头疼。 | I have a headache.
脸 | liǎn | face | 我洗脸。 | I wash my face.
眼睛 | yǎnjing | eye | 她的眼睛很大。 | She has big eyes.
耳朵 | ěrduo | ear | 我的耳朵疼。 | My ear hurts.
嘴 | zuǐ | mouth | 请张开嘴。 | Please open your mouth.
鼻子 | bízi | nose | 他的鼻子很高。 | He has a tall nose.
手 | shǒu | hand | 我洗手。 | I wash my hands.
脚 | jiǎo | foot | 我的脚疼。 | My foot hurts.
肚子 | dùzi | stomach | 我肚子疼。 | I have a stomachache.
身体 | shēntǐ | body, health | 身体很重要。 | Health is important.
病 | bìng | illness | 他有病了。 | He is ill.
药 | yào | medicine | 我吃药。 | I take medicine.
疼 | téng | to hurt | 我头很疼。 | My head hurts a lot.
发烧 | fāshāo | to have a fever | 他发烧了。 | He has a fever.
感冒 | gǎnmào | a cold | 我感冒了。 | I have a cold.
医生 | yīshēng | doctor | 我去看医生。 | I go to see the doctor.

## weather | Weather & Nature | 🌤️ | A1 | The sky, the weather and the world around you
天气 | tiānqì | weather | 今天天气很好。 | The weather is nice today.
晴天 | qíngtiān | sunny day | 明天是晴天。 | Tomorrow is a sunny day.
下雨 | xià yǔ | to rain | 今天下雨。 | It is raining today.
下雪 | xià xuě | to snow | 冬天会下雪。 | It snows in winter.
阴天 | yīntiān | cloudy day | 今天是阴天。 | Today is cloudy.
风 | fēng | wind | 今天风很大。 | The wind is strong today.
天 | tiān | sky | 天很蓝。 | The sky is very blue.
山 | shān | mountain | 那座山很高。 | That mountain is high.
河 | hé | river | 河很长。 | The river is long.
海 | hǎi | sea | 我想去海边。 | I would like to go to the seaside.
树 | shù | tree | 这棵树很大。 | This tree is big.
花 | huā | flower | 这些花很漂亮。 | These flowers are pretty.
月亮 | yuèliang | moon | 今天的月亮很圆。 | The moon is round today.
太阳 | tàiyáng | sun | 太阳出来了。 | The sun has come out.
狗 | gǒu | dog | 我有一只狗。 | I have a dog.
猫 | māo | cat | 我妹妹喜欢猫。 | My younger sister likes cats.

## colors | Colours & Describing | 🎨 | A1 | Colours and a few words for how things look
颜色 | yánsè | colour | 你喜欢什么颜色？ | What colour do you like?
红色 | hóngsè | red | 她喜欢红色。 | She likes red.
蓝色 | lánsè | blue | 天是蓝色的。 | The sky is blue.
白色 | báisè | white | 我有一件白色的衣服。 | I have a white piece of clothing.
黑色 | hēisè | black | 他的包是黑色的。 | His bag is black.
黄色 | huángsè | yellow | 这朵花是黄色的。 | This flower is yellow.
绿色 | lǜsè | green | 我喜欢绿色的茶。 | I like green tea.
棕色 | zōngsè | brown | 这只狗是棕色的。 | This dog is brown.
粉色 | fěnsè | pink | 妹妹喜欢粉色。 | My younger sister likes pink.
橙色 | chéngsè | orange | 这是橙色的。 | This is orange.
紫色 | zǐsè | purple | 她有一个紫色的包。 | She has a purple bag.
灰色 | huīsè | grey | 今天的天是灰色的。 | The sky is grey today.
金色 | jīnsè | gold | 他有一块金色的表。 | He has a gold watch.
亮 | liàng | bright | 这个房间很亮。 | This room is bright.
暗 | àn | dark | 这里很暗。 | It is dark here.
`)
