import { parseDialogues } from '../practiceParser'

// Korean dialogues. Each block: @dialogue header, lines (speaker | Korean | romanization | English),
// @glossary (every word that appears, as it appears), @questions (prompt | right answer | wrong answers...).

export const koreanDialogues = parseDialogues('ko', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet at a language exchange event
Minsu | 안녕하세요. 저는 민수예요. | an-nyeong-ha-se-yo. jeo-neun min-su-ye-yo. | Hello. I'm Minsu.
Emma | 안녕하세요. 저는 엠마예요. | an-nyeong-ha-se-yo. jeo-neun em-ma-ye-yo. | Hello. I'm Emma.
Minsu | 엠마 씨는 학생이에요? | em-ma ssi-neun hak-saeng-i-e-yo? | Emma, are you a student?
Emma | 네, 저는 학생이에요. 민수 씨는요? | ne, jeo-neun hak-saeng-i-e-yo. min-su ssi-neun-yo? | Yes, I'm a student. And you, Minsu?
Minsu | 저는 회사원이에요. 만나서 반갑습니다. | jeo-neun hoe-sa-wo-ni-e-yo. man-na-seo ban-gap-seum-ni-da. | I'm an office worker. Nice to meet you.
Emma | 저도 반갑습니다. | jeo-do ban-gap-seum-ni-da. | Nice to meet you too.
@glossary
안녕하세요 = hello
저는 = I (topic)
민수예요 = (I) am Minsu
엠마예요 = (I) am Emma
엠마 = Emma
씨는 = Mr./Ms. + topic marker
학생이에요 = (is/am a) student
네 = yes
민수 = Minsu
씨는요 = Mr./Ms. + topic marker, "and you?"
회사원이에요 = (am an) office worker
만나서 = upon meeting
반갑습니다 = (I'm) pleased
저도 = me too
@questions
What is Emma? | A student | An office worker | A teacher | A doctor
What does Minsu do? | He is an office worker | He is a student | He is a teacher | He is a doctor
What do they both say at the end? | Nice to meet you | Goodbye | Thank you | I'm sorry

@dialogue cafe | At the Café | ☕ | A1 | Ordering a drink and a snack
Staff | 어서 오세요. 뭐 드릴까요? | eo-seo o-se-yo. mwo deu-ril-kka-yo? | Welcome. What can I get you?
Customer | 아이스 아메리카노 한 잔 주세요. | a-i-seu a-me-ri-ka-no han jan ju-se-yo. | One iced Americano, please.
Staff | 네. 더 필요한 거 있으세요? | ne. deo pi-ryo-han geo i-sseu-se-yo? | Yes. Do you need anything else?
Customer | 케이크도 하나 주세요. | ke-i-keu-do ha-na ju-se-yo. | A cake as well, please.
Staff | 모두 팔천 원이에요. | mo-du pal-cheon wo-ni-e-yo. | The total is 8,000 won.
Customer | 카드로 계산할게요. | ka-deu-ro gye-san-hal-ge-yo. | I'll pay by card.
@glossary
어서 = quickly, welcome
오세요 = please come
뭐 = what
드릴까요 = shall I give you?
아이스 = iced
아메리카노 = Americano
한 = one (before a counter)
잔 = cup (counter)
주세요 = please give me
네 = yes
더 = more
필요한 = needed
거 = thing
있으세요 = do you have? (honorific)
케이크도 = cake, too
하나 = one
모두 = in total, all
팔천 = 8,000
원이에요 = is ... won
카드로 = by card
계산할게요 = I'll pay
@questions
What does the customer order first? | An iced Americano | A hot tea | A cake | Orange juice
What else does the customer ask for? | A cake | Another coffee | A sandwich | A glass of water
How does the customer pay? | By card | In cash | By phone | They do not pay

@dialogue directions | Asking the Way | 🧭 | A1 | Finding the subway station
Visitor | 실례합니다. 지하철역이 어디예요? | sil-lye-ham-ni-da. ji-ha-cheol-yeo-gi eo-di-ye-yo? | Excuse me. Where is the subway station?
Local | 똑바로 가세요. | ttok-ba-ro ga-se-yo. | Go straight.
Local | 그리고 은행에서 왼쪽으로 가세요. | geu-ri-go eun-haeng-e-seo oen-jjo-geu-ro ga-se-yo. | And turn left at the bank.
Visitor | 여기에서 멀어요? | yeo-gi-e-seo meo-reo-yo? | Is it far from here?
Local | 아니요, 가까워요. 오 분 걸려요. | a-ni-yo, ga-kka-wo-yo. o bun geol-lyeo-yo. | No, it's close. It takes five minutes.
Visitor | 감사합니다. | gam-sa-ham-ni-da. | Thank you.
@glossary
실례합니다 = excuse me
지하철역이 = the subway station (subject)
어디예요 = where is it?
똑바로 = straight
가세요 = please go
그리고 = and, then
은행에서 = at the bank
왼쪽으로 = to the left
여기에서 = from here
멀어요 = it's far
아니요 = no
가까워요 = it's close
오 = five
분 = minutes
걸려요 = it takes (time)
감사합니다 = thank you
@questions
Where does the visitor want to go? | The subway station | The bank | The hospital | The school
Where should the visitor turn left? | At the bank | At the school | At the station | At the park
How long does it take? | Five minutes | Ten minutes | Twenty minutes | One hour

@dialogue shopping | Buying a T-shirt | 👕 | A1 | Asking the price and bargaining a little
Customer | 이 티셔츠 얼마예요? | i ti-syeo-cheu eol-ma-ye-yo? | How much is this T-shirt?
Clerk | 이만 원이에요. | i-man wo-ni-e-yo. | It's 20,000 won.
Customer | 너무 비싸요. 조금 깎아 주세요. | neo-mu bi-ssa-yo. jo-geum kka-kka ju-se-yo. | It's too expensive. Please give me a little discount.
Clerk | 그럼 만 팔천 원에 드릴게요. | geu-reom man pal-cheon wo-ne deu-ril-ge-yo. | Then I'll give it to you for 18,000 won.
Customer | 좋아요. 이거 주세요. | jo-a-yo. i-geo ju-se-yo. | Good. I'll take this one.
Clerk | 감사합니다. 카드예요, 현금이에요? | gam-sa-ham-ni-da. ka-deu-ye-yo, hyeon-geu-mi-e-yo? | Thank you. Is it card or cash?
@glossary
이 = this
티셔츠 = T-shirt
얼마예요 = how much is it?
이만 = 20,000
원이에요 = is ... won
너무 = too, very
비싸요 = it's expensive
조금 = a little
깎아 = cut (the price)
주세요 = please give me
그럼 = then, in that case
만 = 10,000
팔천 = 8,000
원에 = for ... won
드릴게요 = I'll give you
좋아요 = good, okay
이거 = this one
감사합니다 = thank you
카드예요 = it's a card
현금이에요 = it's cash
@questions
What was the first price? | 20,000 won | 18,000 won | 10,000 won | 2,000 won
What is the final price? | 18,000 won | 20,000 won | 8,000 won | 12,000 won
What does the customer ask for? | A discount | A bag | A receipt | A bigger size

@dialogue weekend | Weekend Plans | 🎬 | A2 | Two friends decide what to do on the weekend
Jisu | 주말에 뭐 해요? | ju-ma-re mwo hae-yo? | What are you doing on the weekend?
Tom | 토요일에는 친구를 만나요. | to-yo-i-re-neun chin-gu-reul man-na-yo. | On Saturday I'm meeting a friend.
Jisu | 일요일에는요? | i-ryo-i-re-neun-yo? | And on Sunday?
Tom | 집에서 쉴 거예요. 지수 씨는요? | ji-be-seo swil geo-ye-yo. ji-su ssi-neun-yo? | I'll rest at home. And you, Jisu?
Jisu | 저는 영화를 보고 싶어요. 같이 가요! | jeo-neun yeong-hwa-reul bo-go si-peo-yo. ga-chi ga-yo! | I want to watch a movie. Let's go together!
Tom | 좋아요. 일요일에 봐요. | jo-a-yo. i-ryo-i-re bwa-yo. | Sounds good. Let's watch it on Sunday.
@glossary
주말에 = on the weekend
뭐 = what
해요 = do
토요일에는 = on Saturday (topic)
친구를 = a friend (object)
만나요 = meet
일요일에는요 = and on Sunday?
집에서 = at home
쉴 = to rest
거예요 = will (plan)
지수 = Jisu
씨는요 = Mr./Ms. + topic, "and you?"
저는 = I (topic)
영화를 = a movie (object)
보고 = watch, and
싶어요 = want to
같이 = together
가요 = let's go, go
좋아요 = sounds good
일요일에 = on Sunday
봐요 = let's watch, watch
@questions
What does Tom do on Saturday? | He meets a friend | He watches a movie | He works | He rests at home
What does Tom plan to do on Sunday at first? | Rest at home | Go to the movies | Study | Visit family
What does Jisu want to do? | Watch a movie | Go shopping | Eat out | Go to the park

@dialogue pharmacy | At the Pharmacy | 💊 | A2 | Describing symptoms and getting medicine
Pharmacist | 어서 오세요. 어디가 아프세요? | eo-seo o-se-yo. eo-di-ga a-peu-se-yo? | Welcome. Where does it hurt?
Customer | 머리가 아프고 열이 나요. | meo-ri-ga a-peu-go yeo-ri na-yo. | I have a headache and a fever.
Pharmacist | 언제부터 아팠어요? | eon-je-bu-teo a-pa-sseo-yo? | Since when have you been in pain?
Customer | 어제부터요. 기침도 해요. | eo-je-bu-teo-yo. gi-chim-do hae-yo. | Since yesterday. I also cough.
Pharmacist | 이 약을 하루에 세 번 드세요. | i ya-geul ha-ru-e se beon deu-se-yo. | Take this medicine three times a day.
Customer | 감사합니다. 푹 쉴게요. | gam-sa-ham-ni-da. puk swil-ge-yo. | Thank you. I'll get plenty of rest.
@glossary
어서 = quickly, welcome
오세요 = please come
어디가 = where (subject)
아프세요 = does it hurt? (honorific)
머리가 = head (subject)
아프고 = hurts, and
열이 = fever (subject)
나요 = (I) have, comes out
언제부터 = since when
아팠어요 = it hurt
어제부터요 = since yesterday
기침도 = cough, too
해요 = do
이 = this
약을 = medicine (object)
하루에 = per day
세 = three (before a counter)
번 = times
드세요 = please take, please eat
감사합니다 = thank you
푹 = deeply, fully
쉴게요 = I'll rest
@questions
What are the customer's symptoms? | A headache and a fever | A stomachache | A sore leg | A toothache
Since when has the customer felt unwell? | Since yesterday | Since today | Since last week | Since this morning
How often should the customer take the medicine? | Three times a day | Once a day | Twice a day | Once a week
`)
