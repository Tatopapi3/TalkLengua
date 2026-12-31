import { parseQuests } from '../courseParser'

// Respelling = pinyin with tone marks. The speech recogniser returns written Chinese, so the learner is graded on saying
// the word itself, with the right tones. Tips describe standard Mandarin (Putonghua).
export const chineseQuests = parseQuests('zh', `
# tones | 🎵 | The Four Tones | Same syllable, five meanings: get the tune right | 60
妈 | mā | Mother | Tone 1: high and flat, hold the note
麻 | má | Hemp, numb | Tone 2: rise, like asking "what?"
马 | mǎ | Horse | Tone 3: dip down and come back up
骂 | mà | To scold | Tone 4: fall sharply, like an order
吗 | ma | Question particle | Neutral: short, light and quiet
买 | mǎi | To buy | Tone 3, then compare with 卖 (mài, to sell)
卖 | mài | To sell | Tone 4: a short, sharp fall

# greetings | 👋 | First Greetings | The phrases you will say every day | 75
你好 | nǐ hǎo | Hello | Say "ní hǎo": the first third tone rises
谢谢 | xièxie | Thank you | The second 谢 is light and short
对不起 | duìbuqǐ | Sorry | The last syllable dips, the middle one is light
再见 | zàijiàn | Goodbye | Two falling tones, one after the other
请问 | qǐngwèn | Excuse me, may I ask | Tone 3 then tone 4
不客气 | bú kèqi | You are welcome | 不 becomes bú before a fourth tone

# retroflex | 🌀 | zh, ch, sh vs z, c, s | Curl the tongue back, or keep it flat | 85
知道 | zhīdào | To know | zh: tongue tip curled back, no puff of air
吃饭 | chīfàn | To eat | ch: curled back, with a puff of air
是 | shì | To be | sh: curled back; the vowel is a buzz, not "ee"
字 | zì | Character | z: flat tongue, no puff
次 | cì | Time (occasion) | c: flat tongue, with a puff
三 | sān | Three | s: flat tongue

# jqx | 🔡 | j, q and x | Three sounds made with a flat tongue and a smile | 85
家 | jiā | Home | j: no puff, tongue flat behind the lower teeth
七 | qī | Seven | q: like "ch" in "cheese", with a puff of air
西 | xī | West | x: like "sh" in "she", with a smile
去 | qù | To go | q + ü, spelled u after q
想 | xiǎng | To want | x + iang, tone 3
学 | xué | To study | x + üe, spelled u after x

# u-umlaut | 😗 | The ü Sound | Say "ee" with your lips rounded | 80
女 | nǚ | Female | n + ü: round the lips for "oo", say "ee"
绿 | lǜ | Green | l + ü, tone 4
鱼 | yú | Fish | y + ü, written yu
月 | yuè | Moon, month | ü glides into "eh"
去 | qù | To go | After q the ü is spelled u
雨 | yǔ | Rain | Tone 3: dip with rounded lips

# aspirated | 💨 | Puff of Air or Not | b/p, d/t, g/k change the word | 90
爸 | bà | Dad | b: no puff, like "p" in "spy"
怕 | pà | To fear | p: a strong puff of air
到 | dào | To arrive | d: no puff
套 | tào | A set, a cover | t: a strong puff of air
个 | gè | General measure word | g: no puff
课 | kè | Lesson | k: a strong puff of air
`)
