import { parseQuests } from '../courseParser'

// Respelling: modified Hepburn romaji, macron = long vowel. The speech recogniser returns written Japanese, so the learner
// is graded on saying the word itself. Pitch notes (high-low) describe standard Tokyo speech, kept to well-known pairs.
export const japaneseQuests = parseQuests('ja', `
# vowels | 🔤 | The Five Vowels | Five short, clean vowels, never glided | 50
あめ | ame | Rain | Short, clean "ah" and "eh"
いぬ | inu | Dog | "ee" is short, and "u" is relaxed, with the lips not rounded
うみ | umi | Sea | Japanese "u" is flatter than English "oo"
えき | eki | Station | A clean "eh" as in "bed", not "ay"
おかね | okane | Money | A pure "oh" with no "ow" glide
あおい | aoi | Blue | Say each vowel separately: ah-oh-ee

# greetings | 👋 | First Greetings | The phrases you will say every day | 75
おはようございます | ohayō gozaimasu | Good morning | The long "ō" in ohayō lasts two beats
こんにちは | konnichiwa | Hello | The last は is read "wa"; the small ん is its own beat
こんばんは | konbanwa | Good evening | Again the last は is read "wa"
ありがとうございます | arigatō gozaimasu | Thank you | Long "ō"; keep every beat even
すみません | sumimasen | Excuse me, sorry | The "u" in "su" is almost silent
さようなら | sayōnara | Goodbye | Long "ō", then a light flapped "r"

# long | 📏 | Long and Short Vowels | A beat more changes the word | 80
おばさん | obasan | Aunt | Short a: three beats, o-ba-san
おばあさん | obāsan | Grandmother | Long ā: hold the "a" for two beats
おじさん | ojisan | Uncle | Short i
おじいさん | ojīsan | Grandfather | Long ī: hold the "i" for two beats
ゆき | yuki | Snow | Short u
ゆうき | yūki | Courage | Long ū: hold the "u" for two beats
とる | toru | To take | Short o
とおる | tōru | To pass through | Long ō

# small-tsu | ⏸️ | The Small っ | Hold the next consonant for an extra beat | 80
きて | kite | Come (and...) | No pause: ki-te
きって | kitte | Stamp | A short silence after "ki", then "te": kit-te
さか | saka | Slope | No pause
さっか | sakka | Writer | Hold the "k": sak-ka
がっこう | gakkō | School | Hold the "k", then a long ō
ざっし | zasshi | Magazine | Hold the "s": zas-shi
ちょっと | chotto | A little | Hold the "t": chot-to

# n-and-r | 🌀 | ん and the Japanese R | One beat for ん, and a quick tap for r | 85
ほん | hon | Book | The ん is a full beat at the end
でんわ | denwa | Telephone | ん before "w" is a nasal vowel
さんぽ | sanpo | Walk, stroll | ん before p sounds like m
りんご | ringo | Apple | The r is a quick tap, like the "dd" in "ladder"
ラーメン | rāmen | Ramen | Light tap for r, long ā
れきし | rekishi | History | Light tap for r

# pitch | 🎵 | Pitch Pairs | Japanese has pitch accent: the same sounds can differ by high and low | 90
あめ | ame | Rain (雨) | Starts high and drops: HIGH-low
あめ | ame | Candy (飴) | Starts low and rises: low-HIGH
はし | hashi | Chopsticks (箸) | HIGH-low
はし | hashi | Bridge (橋) | low-HIGH
はな | hana | Nose (鼻) | HIGH-low
はな | hana | Flower (花) | low-HIGH
`)
