import { parseSoundLessons } from '../courseParser'

// Mandarin (Putonghua) in Simplified characters. Pinyin with tone marks. Sound-guide rows are
// spelling | pinyin of the example | example (hanzi) | English | note. Character rows are
// character | pinyin | example word | example pinyin | example meaning | note (the NOTE is the character's meaning).
// Quiz questions are multiple choice only, so nobody needs a Chinese keyboard.

export const chineseSoundLessons = parseSoundLessons('zh', `
# initials | 🔤 | Pinyin Initials | The 21 starting sounds, and the pairs that English speakers mix up
intro: Pinyin spells Mandarin with the Roman alphabet, but the letters do not always sound like English. Most syllables have an initial (the starting consonant) and a final (the rest). Many initials come in pairs that differ only by a puff of air: b/p, d/t, g/k, j/q, zh/ch, z/c. Hold a hand in front of your mouth: p, t, k, q, ch and c should blow air onto it; b, d, g, j, zh and z should not.
b | bàba | 爸爸 | dad | Like "b" in "spy": no puff of air.
p | péngyou | 朋友 | friend | Like "p" in "pie", with a strong puff of air.
m | māma | 妈妈 | mum | Like English "m".
f | fēijī | 飞机 | airplane | Like English "f".
d | dà | 大 | big | Like "d" in "sty": no puff of air.
t | tiān | 天 | sky, day | Like "t" in "top", with a puff of air.
n | nǐ | 你 | you | Like English "n".
l | lái | 来 | to come | Like English "l".
g | gēge | 哥哥 | older brother | Like "g" in "sky": no puff of air.
k | kàn | 看 | to look | Like "k" in "key", with a puff of air.
h | hǎo | 好 | good | A little rougher than English "h", from the back of the throat.
j | jiā | 家 | home | Like "j" in "jeep", with the tongue flat behind the lower teeth. No puff.
q | qī | 七 | seven | Like "ch" in "cheese", with a puff of air and a flat tongue.
x | xiǎo | 小 | small | Like "sh" in "she", but with a smiling mouth and a flat tongue.
zh | zhōng | 中 | middle | Like "j" in "jungle", with the tongue tip curled back. No puff.
ch | chī | 吃 | to eat | Like "ch" in "church", tongue tip curled back, with a puff.
sh | shì | 是 | to be | Like "sh" in "shirt", tongue tip curled back.
r | rén | 人 | person | Like "r" in "rain", but with the tongue curled back and a light buzz.
z | zài | 在 | to be at | Like the "ds" in "kids": no puff of air.
c | cài | 菜 | dish, vegetable | Like the "ts" in "cats", with a puff of air.
s | sān | 三 | three | Like English "s".
y, w | yī, wǒ | 一, 我 | one, I | y and w are the glides for i and u at the start of a syllable: yī, wǒ.
## quiz
mc | Initials | Which initial is pronounced WITH a puff of air? | p | b | d | g
mc | Initials | Which initial is NOT aspirated? | zh | ch | q | k
mc | Initials | Which pair differs only by a puff of air? | z and c | n and l | f and h | r and l
mc | Initials | How is "x" in 小 (xiǎo) pronounced? | Like "sh" in "she", with a flat tongue | Like English "x" in "box" | Like "z" in "zoo" | Like "ks"
mc | Initials | How is "q" in 七 (qī) pronounced? | Like "ch" in "cheese" with a puff of air | Like "k" | Like "kw" | Silent
mca | Initials | Listen. Which syllable did you hear? | chī | chī | zī | cī | shī
mc | Initials | Which initial is made with the tongue tip curled back? | zh | z | j | x
mc | Initials | In 你 (nǐ), how is the initial said? | Like English "n" | Like "l" | Like "ng" | Like "m"

# finals | 🔡 | Pinyin Finals | The vowel part of the syllable, and the spellings that hide
intro: The final is everything after the initial. Some are simple (a, o, e, i, u, ü) and some combine (ai, ei, ao, ou) or end in -n or -ng (an, ang, en, eng). Three things to remember: the vowel "i" after zh, ch, sh, r, z, c, s is a buzz, not "ee" (shì, sì); ü needs rounded lips, and is written u after j, q, x (qù, xué); and -n versus -ng changes the word (xīn vs xīng).
a | bà | 爸 | dad | Open "ah", like "father".
o | mō | 摸 | to touch | Like "aw" in "law", with rounded lips.
e | hē | 喝 | to drink | Like "uh" in "huh", with the tongue back. Not "eh".
i | nǐ | 你 | you | Like "ee" in "see". After zh, ch, sh, r, z, c, s it is a buzz.
u | wǔ | 五 | five | Like "oo" in "moon".
ü | nǚ | 女 | female | Say "ee" with your lips rounded as for "oo".
ai | ài | 爱 | to love | Like "eye".
ei | shéi | 谁 | who | Like "ay" in "day".
ao | hǎo | 好 | good | Like "ow" in "now".
ou | shǒu | 手 | hand | Like "oh" in "go".
an | shān | 山 | mountain | Like "an" in "ant", with the tongue touching the ridge behind your top teeth.
ang | shàng | 上 | up, on | Like "ahng", back of the tongue raised; no "n" sound.
en | rén | 人 | person | Like "un" in "sun".
eng | péng | 朋 | friend | Like "ung" in "lung".
ong | zhōng | 中 | middle | Like "oong", with rounded lips.
ia | jiā | 家 | home | "ee" glides into "ah".
ie | xiè | 谢 | to thank | "ee" glides into "eh".
iu | liù | 六 | six | Spelled iu but sounds like "yoh" (really i + ou).
ian | tiān | 天 | sky, day | Sounds like "yen".
in | nín | 您 | you (polite) | Like "een".
ing | qǐng | 请 | please | Like "eeng".
ua | huā | 花 | flower | "oo" glides into "ah".
uo | wǒ | 我 | I, me | "oo" glides into "aw".
ui | shuǐ | 水 | water | Spelled ui but sounds like "way".
un | chūn | 春 | spring | Spelled un but sounds like "wen".
üe | yuè | 月 | moon, month | ü glides into "eh".
er | èr | 二 | two | The tongue curls back through the whole sound.
## quiz
mc | Finals | How is "i" pronounced in 是 (shì)? | A buzz, not "ee" | Like "ee" in "see" | Like "eye" | Silent
mc | Finals | What is the pinyin ü like? | "ee" with rounded lips | "oo" with spread lips | "uh" | "ow"
mc | Finals | How is ui in 水 (shuǐ) really pronounced? | like "way" | like "wee" | like "oo-ee" said fast | like "you"
mc | Finals | Why is 去 written qù and not qü? | ü is written u after j, q, x | It is a typo | The tone mark replaces it | It is silent
mc | Finals | Which final ends in the "ng" sound? | ang | an | en | in
mc | Finals | Which pair of words differ only by -n and -ng? | xīn / xīng | mā / má | shì / sì | bā / pā
mca | Finals | Listen. Which syllable did you hear? | liù | liù | lù | lóu | niú
mc | Finals | How is iu in 六 (liù) really pronounced? | like "yoh" | like "you" | like "leeoo" | like "loo"

# tones | 🎵 | The Four Tones and Tone Changes | The same syllable, five different meanings
intro: Mandarin has four tones plus a neutral one, and the tone is part of the word. Tone 1 is high and flat (mā), tone 2 rises like a question (má), tone 3 dips down and back up (mǎ), tone 4 falls sharply like an order (mà), and the neutral tone is short and light (ma). Say them in a sing-song way at first, then in words. The tone mark goes over the main vowel: a or e first, then the o in ou, otherwise the last vowel.
mā | mā | 妈 | mother | Tone 1: high and flat, like holding a note.
má | má | 麻 | hemp, numb | Tone 2: rising, like asking "what?".
mǎ | mǎ | 马 | horse | Tone 3: dips low and rises. In speech it often stays low.
mà | mà | 骂 | to scold | Tone 4: falling sharply.
ma | ma | 吗 | question particle | Neutral: light and short, with no tone mark.
mǎi / mài | mǎi / mài | 买 / 卖 | to buy / to sell | Tone 3 vs tone 4: the whole meaning flips.
tāng / táng | tāng / táng | 汤 / 糖 | soup / sugar | Tone 1 vs tone 2.
3 + 3 | nǐ hǎo | 你好 | hello | Two third tones in a row: the first rises. Say "ní hǎo"; it is still written nǐ hǎo.
不 + tone 4 | bú shì | 不是 | is not | 不 is bù, but before a fourth tone it becomes bú.
不 + 1, 2, 3 | bù hǎo | 不好 | not good | Before tones 1, 2 and 3, 不 stays bù.
一 + tone 4 | yí ge | 一个 | one (of something) | 一 is yī, but before a fourth tone it becomes yí.
一 + 1, 2, 3 | yì tiān | 一天 | one day | Before tones 1, 2 and 3, 一 becomes yì.
neutral | xièxie | 谢谢 | thank you | The second syllable is short and light, with no tone mark.
## quiz
mc | Tones | Which tone is high and flat? | Tone 1 | Tone 2 | Tone 3 | Tone 4
mc | Tones | Which tone falls sharply? | Tone 4 | Tone 1 | Tone 2 | Tone 3
mc | Tones | What does 马 (mǎ) mean? | horse | mother | hemp | to scold
mc | Tones | What does 妈 (mā) mean? | mother | horse | to scold | question particle
mc | Tone changes | How do you say 你好 (nǐ hǎo)? | ní hǎo (the first third tone rises) | nǐ hǎo with two dips | nī hāo | nì hào
mc | Tone changes | How is 不是 pronounced? | bú shì | bù shì | bǔ shì | bū shì
mc | Tone changes | How is 一个 pronounced? | yí ge | yī ge | yǐ ge | yì ge
mca | Tones | Listen. Which word did you hear? | mǎi | mǎi | mài | mā | má
mc | Tones | What is the difference between 买 (mǎi) and 卖 (mài)? | buy vs sell | big vs small | go vs come | eat vs drink
mc | Tones | Where does the tone mark go in "hǎo"? | on the a | on the o | on the h | on both vowels

# hanzi-1 | 我 | First Hanzi 1: Pronouns and Little Words | The characters you will see in almost every sentence
intro: Hanzi (Chinese characters) are written with strokes in a set order, usually top to bottom and left to right. Each character is one syllable, and most words are two characters. This first set has the pronouns and the small words that build sentences. Use the Strokes button to watch each one drawn, then trace it. The note is the character's meaning.
chartype: hanzi
## characters
我 | wǒ | 我们 | wǒmen | we | I, me
你 | nǐ | 你好 | nǐ hǎo | hello | you
他 | tā | 他们 | tāmen | they (men or mixed) | he, him
她 | tā | 她们 | tāmen | they (all women) | she, her
好 | hǎo | 你好 | nǐ hǎo | hello | good, well
是 | shì | 是的 | shì de | yes, that is right | to be
不 | bù | 不好 | bù hǎo | not good | not, no
了 | le | 好了 | hǎo le | all right, done | marks a finished action or a change
的 | de | 我的 | wǒ de | my, mine | possessive particle
有 | yǒu | 有人 | yǒu rén | someone | to have, there is
在 | zài | 在家 | zài jiā | at home | to be at, in
人 | rén | 中国人 | Zhōngguó rén | Chinese person | person
这 | zhè | 这个 | zhè ge | this one | this
那 | nà | 那个 | nà ge | that one | that
们 | men | 我们 | wǒmen | we | makes pronouns plural
什 | shén | 什么 | shénme | what | in 什么
么 | me | 什么 | shénme | what | in 什么
吗 | ma | 好吗 | hǎo ma | OK? | turns a statement into a yes/no question
呢 | ne | 你呢 | nǐ ne | and you? | "and what about…?"
很 | hěn | 很好 | hěn hǎo | very good | very
都 | dōu | 都好 | dōu hǎo | all are fine | all, both
## quiz
mc | Hanzi | Which character means "you"? | 你 | 我 | 他 | 好
mc | Hanzi | What does 我 mean? | I, me | you | he | we
mc | Hanzi | Which is the question particle? | 吗 | 的 | 了 | 呢
mc | Hanzi | What does 我们 mean? | we | they | I | you
mc | Hanzi | How is 你好 read? | nǐ hǎo | nǐ hào | nī hāo | ní háo
mc | Hanzi | What does 不 mean? | not | very | all | also
mca | Hanzi | Listen. Which character did you hear? | 是 | 是 | 不 | 有 | 在
mc | Hanzi | Which character makes pronouns plural (我 → 我们)? | 们 | 的 | 了 | 都

# hanzi-2 | 一 | First Hanzi 2: Numbers, Nature and School | One to ten, sun and moon, and the first words you will say in class
intro: Chinese numbers are very regular: eleven is "ten-one" (十一) and twenty is "two-ten" (二十). The months are simply "number + 月": 一月 is January, so 十二月 (ten-two month) is December. Many characters began as little pictures: 日 is a sun, 月 a moon, 山 a mountain with peaks, 口 a mouth.
chartype: hanzi
## characters
一 | yī | 一个 | yí ge | one (of something) | one
二 | èr | 二月 | èr yuè | February | two
三 | sān | 三点 | sān diǎn | three o'clock | three
四 | sì | 四月 | sì yuè | April | four
五 | wǔ | 五个 | wǔ ge | five (of something) | five
六 | liù | 六月 | liù yuè | June | six
七 | qī | 七点 | qī diǎn | seven o'clock | seven
八 | bā | 八个 | bā ge | eight (of something) | eight
九 | jiǔ | 九月 | jiǔ yuè | September | nine
十 | shí | 十点 | shí diǎn | ten o'clock | ten
日 | rì | 生日 | shēngrì | birthday | sun, day
月 | yuè | 一月 | yī yuè | January | moon, month
水 | shuǐ | 喝水 | hē shuǐ | to drink water | water
火 | huǒ | 火车 | huǒchē | train | fire
木 | mù | 木头 | mùtou | wood | tree, wood
山 | shān | 山上 | shān shàng | on the mountain | mountain
口 | kǒu | 人口 | rénkǒu | population | mouth
本 | běn | 一本书 | yì běn shū | a book | measure word for books
学 | xué | 学生 | xuésheng | student | to study
生 | shēng | 学生 | xuésheng | student | to be born, student
年 | nián | 今年 | jīnnián | this year | year
天 | tiān | 今天 | jīntiān | today | sky, day
## quiz
mc | Hanzi | Which character is "three"? | 三 | 二 | 四 | 五
mc | Hanzi | What does 十 mean? | ten | seven | one | hundred
mc | Hanzi | What is 四月? | April | June | August | four months
mc | Hanzi | What does 月 mean? | moon, month | sun | fire | water
mc | Hanzi | What does 学生 mean? | student | teacher | school | study
mc | Hanzi | How is 今天 read? | jīntiān | jīnnián | jīnrì | jìntiān
mca | Hanzi | Listen. Which number did you hear? | 八 | 八 | 六 | 九 | 七
mc | Hanzi | Which character is a drawing of a mountain? | 山 | 水 | 火 | 口

# hanzi-3 | 说 | First Hanzi 3: Verbs, Greetings and Wanting | Eat, drink, see, say, want, can: the characters you will use most
intro: A last set of everyday characters: the verbs eat, drink, look, speak, come and go, the greeting characters, and the four small words for wanting and being able to: 想, 要, 会 and 能. Many of these combine with others you know: 再 + 见 = 再见 (goodbye, literally "again see").
chartype: hanzi
## characters
中 | zhōng | 中国 | Zhōngguó | China | middle
大 | dà | 大学 | dàxué | university | big
小 | xiǎo | 小学 | xiǎoxué | primary school | small
来 | lái | 来了 | lái le | has come | to come
去 | qù | 去学校 | qù xuéxiào | go to school | to go
吃 | chī | 吃饭 | chī fàn | to eat a meal | to eat
喝 | hē | 喝水 | hē shuǐ | to drink water | to drink
看 | kàn | 看书 | kàn shū | to read | to look, to watch
说 | shuō | 说话 | shuōhuà | to speak | to say, to speak
爱 | ài | 我爱你 | wǒ ài nǐ | I love you | to love
谢 | xiè | 谢谢 | xièxie | thank you | to thank
请 | qǐng | 请坐 | qǐng zuò | please sit | please
再 | zài | 再见 | zàijiàn | goodbye | again
见 | jiàn | 再见 | zàijiàn | goodbye | to see, to meet
家 | jiā | 回家 | huí jiā | to go home | home, family
国 | guó | 中国 | Zhōngguó | China | country
会 | huì | 会说 | huì shuō | can speak | can (have learned how)
能 | néng | 能来 | néng lái | can come | can (be able to)
想 | xiǎng | 想吃 | xiǎng chī | want to eat | to want, to think
要 | yào | 要喝 | yào hē | want to drink | to want, will
## quiz
mc | Hanzi | Which character means "to eat"? | 吃 | 喝 | 看 | 说
mc | Hanzi | What does 再见 mean? | goodbye | hello | thank you | sorry
mc | Hanzi | What does 去 mean? | to go | to come | to see | to want
mc | Hanzi | What does 中国 mean? | China | middle school | the country | the world
mc | Hanzi | Which character means "to drink"? | 喝 | 吃 | 看 | 想
mc | Hanzi | What does 谢谢 mean? | thank you | please | sorry | goodbye
mca | Hanzi | Listen. Which word did you hear? | 再见 | 再见 | 你好 | 谢谢 | 对不起
mc | Hanzi | Which character means "can" (have learned how to)? | 会 | 能 | 要 | 想
`)
