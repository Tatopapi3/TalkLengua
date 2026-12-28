import { parseDecks } from '../practiceParser'

// Korean vocabulary decks. One card per line: target | romanization | English | example | example in English.
// Romanization follows the app's convention: syllables joined by hyphens, spelled the way they are pronounced.
// Verbs and adjectives are shown in the polite -요 form, the same form the grammar units teach.

export const koreanDecks = parseDecks('ko', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you use every day
안녕하세요 | an-nyeong-ha-se-yo | Hello | 안녕하세요! 저는 민수예요. | Hello! I'm Minsu.
안녕히 가세요 | an-nyeong-hi ga-se-yo | Goodbye (to someone who is leaving) | 안녕히 가세요. 내일 봐요. | Goodbye. See you tomorrow.
안녕히 계세요 | an-nyeong-hi gye-se-yo | Goodbye (to someone who is staying) | 안녕히 계세요. 감사합니다. | Goodbye. Thank you.
감사합니다 | gam-sa-ham-ni-da | Thank you (formal) | 도와주셔서 감사합니다. | Thank you for helping me.
고마워요 | go-ma-wo-yo | Thanks (polite, softer) | 정말 고마워요. | Thank you so much.
죄송합니다 | joe-song-ham-ni-da | I'm sorry (formal) | 늦어서 죄송합니다. | I'm sorry for being late.
미안해요 | mi-an-hae-yo | I'm sorry (polite) | 미안해요, 제가 몰랐어요. | I'm sorry, I didn't know.
괜찮아요 | gwaen-cha-na-yo | It's okay | 괜찮아요. 걱정하지 마세요. | It's okay. Don't worry.
네 | ne | Yes | 네, 맞아요. | Yes, that's right.
아니요 | a-ni-yo | No | 아니요, 괜찮아요. | No, I'm fine.
반갑습니다 | ban-gap-seum-ni-da | Nice to meet you | 만나서 반갑습니다. | Nice to meet you.
잘 지내요? | jal ji-nae-yo | How are you doing? | 요즘 잘 지내요? | Have you been well lately?
처음 뵙겠습니다 | cheo-eum boep-get-seum-ni-da | How do you do? (first meeting) | 처음 뵙겠습니다. 김지수입니다. | How do you do? I'm Kim Jisu.
잘 먹겠습니다 | jal meok-get-seum-ni-da | Thank you for the meal (before eating) | 잘 먹겠습니다. 정말 맛있어 보여요. | Thank you for the meal. It looks so delicious.
잘 먹었습니다 | jal meo-geot-seum-ni-da | Thank you for the meal (after eating) | 잘 먹었습니다. 맛있었어요. | Thank you for the meal. It was delicious.
실례합니다 | sil-lye-ham-ni-da | Excuse me | 실례합니다. 화장실이 어디예요? | Excuse me. Where is the restroom?
잠시만요 | jam-si-man-yo | Just a moment | 잠시만요, 금방 갈게요. | Just a moment, I'll be right there.
어서 오세요 | eo-seo o-se-yo | Welcome (come in) | 어서 오세요! 이쪽으로 앉으세요. | Welcome! Please sit over here.

## numbers-sino | Numbers (Sino-Korean) | 🔢 | A1 | The numbers for dates, money, phone numbers, floors and minutes
일 | il | One | 일 층에 있어요. | It's on the first floor.
이 | i | Two | 이 번 버스를 타세요. | Take bus number two.
삼 | sam | Three | 삼 월에 만나요. | Let's meet in March.
사 | sa | Four | 사 층이에요. | It's the fourth floor.
오 | o | Five | 오 분만 기다려 주세요. | Please wait just five minutes.
육 | yuk | Six | 육 번 버스를 기다려요. | I'm waiting for bus number six.
칠 | chil | Seven | 칠 번 출구로 나오세요. | Come out of exit number seven.
팔 | pal | Eight | 팔 층에 살아요. | I live on the eighth floor.
구 | gu | Nine | 구 월이에요. | It's September.
십 | sip | Ten | 십 분 후에 만나요. | Let's meet in ten minutes.
이십 | i-sip | Twenty | 이십 분 걸려요. | It takes twenty minutes.
삼십 | sam-sip | Thirty | 삼십 분 후에 시작해요. | It starts in thirty minutes.
오십 | o-sip | Fifty | 오십 퍼센트 할인이에요. | It's a fifty percent discount.
백 | baek | One hundred | 백 원이에요. | It's one hundred won.
천 | cheon | One thousand | 천 원이에요. | It's one thousand won.
만 | man | Ten thousand | 이거 만 원이에요. | This is ten thousand won.
영 | yeong | Zero | 기온이 영 도예요. | The temperature is zero degrees.

## numbers-native | Native Numbers & Counters | 🧮 | A1 | The numbers for hours, ages and counting things, plus the counters that go with them
하나 | ha-na | One | 사과 하나 주세요. | One apple, please.
둘 | dul | Two (두 before a counter) | 커피 두 잔 주세요. | Two coffees, please.
셋 | set | Three (세 before a counter) | 세 명이에요. | There are three of us.
넷 | net | Four (네 before a counter) | 네 시에 만나요. | Let's meet at four o'clock.
다섯 | da-seot | Five | 다섯 시예요. | It's five o'clock.
여섯 | yeo-seot | Six | 여섯 시에 일어나요. | I get up at six.
일곱 | il-gop | Seven | 일곱 시에 저녁을 먹어요. | I eat dinner at seven.
여덟 | yeo-deol | Eight | 여덟 시에 출근해요. | I go to work at eight.
아홉 | a-hop | Nine | 아홉 시에 자요. | I go to sleep at nine.
열 | yeol | Ten | 열 개 주세요. | Please give me ten.
스물 | seu-mul | Twenty (스무 before a counter) | 스무 살이에요. | I'm twenty years old.
서른 | seo-reun | Thirty | 서른 살이에요. | I'm thirty years old.
마흔 | ma-heun | Forty | 마흔 살이에요. | I'm forty years old.
개 | gae | Counter for things | 사과 세 개 주세요. | Three apples, please.
명 | myeong | Counter for people | 두 명이에요. | There are two of us.
잔 | jan | Counter for cups and glasses | 물 한 잔 주세요. | A glass of water, please.
살 | sal | Counter for age (years old) | 몇 살이에요? | How old are you?
마리 | ma-ri | Counter for animals | 고양이가 두 마리 있어요. | I have two cats.
병 | byeong | Counter for bottles | 맥주 한 병 주세요. | One bottle of beer, please.

## family | Family & People | 👨‍👩‍👧 | A1 | The people closest to you, and the words that change depending on who is speaking
가족 | ga-jok | Family | 우리 가족은 네 명이에요. | My family has four people.
아버지 | a-beo-ji | Father | 아버지는 회사원이에요. | My father is an office worker.
어머니 | eo-meo-ni | Mother | 어머니는 선생님이에요. | My mother is a teacher.
아빠 | a-ppa | Dad | 아빠, 물 주세요. | Dad, please give me some water.
엄마 | eom-ma | Mom | 엄마는 요리를 잘해요. | My mom cooks well.
부모님 | bu-mo-nim | Parents | 부모님은 부산에 살아요. | My parents live in Busan.
형 | hyeong | Older brother (said by a man) | 형은 학생이에요. | My older brother is a student.
오빠 | o-ppa | Older brother (said by a woman) | 오빠는 서울에 살아요. | My older brother lives in Seoul.
누나 | nu-na | Older sister (said by a man) | 누나는 의사예요. | My older sister is a doctor.
언니 | eon-ni | Older sister (said by a woman) | 언니는 회사에서 일해요. | My older sister works at a company.
동생 | dong-saeng | Younger brother or sister | 동생은 고등학생이에요. | My younger sibling is a high school student.
남동생 | nam-dong-saeng | Younger brother | 남동생이 한 명 있어요. | I have one younger brother.
여동생 | yeo-dong-saeng | Younger sister | 여동생이 한 명 있어요. | I have one younger sister.
할아버지 | ha-ra-beo-ji | Grandfather | 할아버지는 공원에 가요. | My grandfather goes to the park.
할머니 | hal-meo-ni | Grandmother | 할머니는 김치를 만들어요. | My grandmother makes kimchi.
아들 | a-deul | Son | 아들이 두 명 있어요. | I have two sons.
딸 | ttal | Daughter | 딸은 초등학생이에요. | My daughter is an elementary school student.
남편 | nam-pyeon | Husband | 남편은 요리를 좋아해요. | My husband likes cooking.
아내 | a-nae | Wife | 아내는 은행에서 일해요. | My wife works at a bank.
친구 | chin-gu | Friend | 친구를 만나요. | I'm meeting a friend.

## food | Food & Drink | 🍜 | A1 | Dishes, ingredients and drinks, and how to say that something is delicious or spicy
물 | mul | Water | 물 한 잔 주세요. | A glass of water, please.
밥 | bap | Cooked rice, a meal | 밥을 먹어요. | I eat a meal.
김치 | gim-chi | Kimchi | 김치는 맛있어요. | Kimchi is delicious.
비빔밥 | bi-bim-bap | Bibimbap (mixed rice) | 비빔밥 하나 주세요. | One bibimbap, please.
불고기 | bul-go-gi | Bulgogi (marinated beef) | 불고기를 좋아해요. | I like bulgogi.
삼겹살 | sam-gyeop-sal | Grilled pork belly | 저녁에 삼겹살을 먹어요. | We're eating grilled pork belly for dinner.
국 | guk | Soup | 국이 뜨거워요. | The soup is hot.
라면 | ra-myeon | Instant noodles | 라면을 먹어요. | I eat ramen noodles.
빵 | ppang | Bread | 아침에 빵을 먹어요. | I eat bread in the morning.
고기 | go-gi | Meat | 고기를 좋아해요. | I like meat.
생선 | saeng-seon | Fish (as food) | 생선은 맛있어요. | Fish is tasty.
채소 | chae-so | Vegetables | 채소를 많이 먹어요. | I eat a lot of vegetables.
과일 | gwa-il | Fruit | 과일을 좋아해요. | I like fruit.
사과 | sa-gwa | Apple | 사과 두 개 주세요. | Two apples, please.
달걀 | dal-gyal | Egg | 달걀을 먹어요. | I eat eggs.
커피 | keo-pi | Coffee | 커피를 마셔요. | I drink coffee.
차 | cha | Tea | 따뜻한 차를 마셔요. | I drink warm tea.
우유 | u-yu | Milk | 우유를 사요. | I buy milk.
맥주 | maek-ju | Beer | 맥주 한 병 주세요. | One bottle of beer, please.
주스 | ju-seu | Juice | 오렌지 주스 주세요. | An orange juice, please.
맛있어요 | ma-si-sseo-yo | It's delicious | 이 음식은 정말 맛있어요. | This food is really delicious.
매워요 | mae-wo-yo | It's spicy | 김치찌개는 매워요. | Kimchi stew is spicy.
배고파요 | bae-go-pa-yo | I'm hungry | 배고파요. 밥 먹어요. | I'm hungry. Let's eat.

## places | Places & Directions | 🧭 | A1 | Where things are, how to get there and how to ask
어디 | eo-di | Where | 화장실이 어디예요? | Where is the restroom?
여기 | yeo-gi | Here | 여기 앉으세요. | Please sit here.
거기 | geo-gi | There | 거기에 가요. | I'm going there.
저기 | jeo-gi | Over there | 저기에 은행이 있어요. | There is a bank over there.
왼쪽 | oen-jjok | Left | 왼쪽으로 가세요. | Go to the left.
오른쪽 | o-reun-jjok | Right | 오른쪽에 식당이 있어요. | There is a restaurant on the right.
앞 | ap | Front | 은행 앞에서 만나요. | Let's meet in front of the bank.
뒤 | dwi | Back, behind | 학교 뒤에 공원이 있어요. | There is a park behind the school.
옆 | yeop | Next to | 식당 옆에 가게가 있어요. | There is a shop next to the restaurant.
위 | wi | Above, on top | 책이 책상 위에 있어요. | The book is on the desk.
아래 | a-rae | Below, under | 의자 아래에 가방이 있어요. | The bag is under the chair.
똑바로 | ttok-ba-ro | Straight ahead | 똑바로 가세요. | Go straight.
길 | gil | Road, way | 길이 복잡해요. | The road is busy.
역 | yeok | Station | 서울역에서 만나요. | Let's meet at Seoul Station.
지하철 | ji-ha-cheol | Subway | 지하철을 타요. | I take the subway.
버스 | beo-seu | Bus | 버스를 기다려요. | I'm waiting for the bus.
은행 | eun-haeng | Bank | 은행에서 일해요. | I work at a bank.
병원 | byeong-won | Hospital | 병원에 가요. | I'm going to the hospital.
화장실 | hwa-jang-sil | Restroom | 화장실은 이층에 있어요. | The restroom is on the second floor.
식당 | sik-dang | Restaurant | 이 식당은 맛있어요. | This restaurant is good.
학교 | hak-gyo | School | 학교에 가요. | I go to school.
공원 | gong-won | Park | 공원에서 걸어요. | I walk in the park.
가까워요 | ga-kka-wo-yo | It's close | 집이 가까워요. | My house is close.
멀어요 | meo-reo-yo | It's far | 학교가 멀어요. | The school is far.

## shopping | Shopping & Money | 🛍️ | A1 | Asking prices, choosing things and paying
얼마예요? | eol-ma-ye-yo | How much is it? | 이거 얼마예요? | How much is this?
원 | won | Won (Korean currency) | 오천 원이에요. | It's five thousand won.
비싸요 | bi-ssa-yo | It's expensive | 너무 비싸요. | It's too expensive.
싸요 | ssa-yo | It's cheap | 여기는 싸요. | It's cheap here.
가게 | ga-ge | Shop | 가게가 문을 열었어요. | The shop is open.
시장 | si-jang | Market | 시장에서 과일을 사요. | I buy fruit at the market.
마트 | ma-teu | Supermarket | 마트에서 우유를 사요. | I buy milk at the supermarket.
돈 | don | Money | 돈이 없어요. | I have no money.
카드 | ka-deu | Card | 카드로 계산할게요. | I'll pay by card.
현금 | hyeon-geum | Cash | 현금으로 낼게요. | I'll pay in cash.
영수증 | yeong-su-jeung | Receipt | 영수증 주세요. | Please give me a receipt.
봉지 | bong-ji | Plastic bag | 봉지 필요해요? | Do you need a bag?
주세요 | ju-se-yo | Please give me | 물 주세요. | Please give me some water.
깎아 주세요 | kka-kka ju-se-yo | Please give me a discount | 조금 깎아 주세요. | Please give me a little discount.
이거 | i-geo | This one | 이거 주세요. | I'll take this one.
저거 | jeo-geo | That one over there | 저거 얼마예요? | How much is that one over there?
그거 | geu-geo | That one | 그거 좋아요. | That one is good.
옷 | ot | Clothes | 옷을 사요. | I buy clothes.
신발 | sin-bal | Shoes | 신발이 커요. | The shoes are big.
가방 | ga-bang | Bag | 가방이 예뻐요. | The bag is pretty.
할인 | ha-rin | Discount | 오늘 할인이에요. | There is a discount today.
환불 | hwan-bul | Refund | 환불해 주세요. | Please give me a refund.

## time | Time & Days | ⏰ | A1 | Days of the week, parts of the day and how often you do things
오늘 | o-neul | Today | 오늘은 월요일이에요. | Today is Monday.
내일 | nae-il | Tomorrow | 내일 만나요. | Let's meet tomorrow.
어제 | eo-je | Yesterday | 어제는 일요일이었어요. | Yesterday was Sunday.
지금 | ji-geum | Now | 지금 가요. | I'm going now.
아침 | a-chim | Morning | 아침에 커피를 마셔요. | I drink coffee in the morning.
점심 | jeom-sim | Lunch, midday | 점심에 비빔밥을 먹어요. | I eat bibimbap for lunch.
저녁 | jeo-nyeok | Evening, dinner | 저녁에 운동해요. | I exercise in the evening.
밤 | bam | Night | 밤에 자요. | I sleep at night.
월요일 | wo-ryo-il | Monday | 월요일에 일해요. | I work on Monday.
화요일 | hwa-yo-il | Tuesday | 화요일에 수업이 있어요. | I have class on Tuesday.
수요일 | su-yo-il | Wednesday | 수요일에 친구를 만나요. | I meet a friend on Wednesday.
목요일 | mo-gyo-il | Thursday | 목요일은 바빠요. | Thursday is busy.
금요일 | geu-myo-il | Friday | 금요일에 영화를 봐요. | I watch a movie on Friday.
토요일 | to-yo-il | Saturday | 토요일에 쉬어요. | I rest on Saturday.
일요일 | i-ryo-il | Sunday | 일요일에 교회에 가요. | I go to church on Sunday.
주말 | ju-mal | Weekend | 주말에 뭐 해요? | What are you doing on the weekend?
시간 | si-gan | Time, hour | 시간이 없어요. | I don't have time.
시 | si | O'clock | 세 시에 만나요. | Let's meet at three o'clock.
분 | bun | Minute | 십 분 기다려요. | I wait for ten minutes.
반 | ban | Half, half past | 두 시 반이에요. | It's half past two.
매일 | mae-il | Every day | 매일 한국어를 공부해요. | I study Korean every day.
요즘 | yo-jeum | These days | 요즘 바빠요. | I'm busy these days.
항상 | hang-sang | Always | 항상 커피를 마셔요. | I always drink coffee.
보통 | bo-tong | Usually | 보통 일곱 시에 일어나요. | I usually get up at seven.

## feelings | Feelings & States | 😊 | A2 | How you feel, and how to say what you like and dislike
기뻐요 | gi-ppeo-yo | I'm glad | 선물을 받아서 기뻐요. | I'm glad because I received a present.
슬퍼요 | seul-peo-yo | I'm sad | 영화가 슬퍼요. | The movie is sad.
화나요 | hwa-na-yo | I'm angry | 너무 화나요. | I'm so angry.
피곤해요 | pi-gon-hae-yo | I'm tired | 오늘 많이 피곤해요. | I'm very tired today.
졸려요 | jol-lyeo-yo | I'm sleepy | 저는 지금 졸려요. | I'm sleepy now.
배불러요 | bae-bul-leo-yo | I'm full | 많이 먹어서 배불러요. | I'm full because I ate a lot.
목말라요 | mong-mal-la-yo | I'm thirsty | 목말라요. 물 주세요. | I'm thirsty. Please give me water.
행복해요 | haeng-bok-hae-yo | I'm happy | 가족과 있으면 행복해요. | I'm happy when I'm with my family.
걱정돼요 | geok-jeong-dwae-yo | I'm worried | 시험이 걱정돼요. | I'm worried about the exam.
외로워요 | oe-ro-wo-yo | I'm lonely | 혼자 있으면 외로워요. | I feel lonely when I'm alone.
무서워요 | mu-seo-wo-yo | I'm scared | 밤길이 무서워요. | Walking at night is scary.
신나요 | sin-na-yo | I'm excited | 내일 여행이라서 신나요. | I'm excited because the trip is tomorrow.
심심해요 | sim-sim-hae-yo | I'm bored | 집에 있으면 심심해요. | I'm bored when I'm at home.
부끄러워요 | bu-kkeu-reo-wo-yo | I'm shy, embarrassed | 노래하면 부끄러워요. | I get embarrassed when I sing.
좋아해요 | jo-a-hae-yo | I like | 저는 음악을 좋아해요. | I like music.
싫어해요 | si-reo-hae-yo | I dislike | 동생은 채소를 싫어해요. | My younger sibling dislikes vegetables.
사랑해요 | sa-rang-hae-yo | I love you | 엄마, 사랑해요. | Mom, I love you.
보고 싶어요 | bo-go si-peo-yo | I miss you | 친구가 보고 싶어요. | I miss my friend.
기분 | gi-bun | Mood, feeling | 오늘 기분이 좋아요. | I'm in a good mood today.

## verbs | Everyday Verbs | 🏃 | A1 | The actions you need most, in the polite -요 form
가요 | ga-yo | go | 학교에 가요. | I go to school.
와요 | wa-yo | come | 친구가 와요. | A friend is coming.
먹어요 | meo-geo-yo | eat | 저는 밥을 먹어요. | I eat rice.
마셔요 | ma-syeo-yo | drink | 커피를 마셔요. | I drink coffee.
자요 | ja-yo | sleep | 저는 열한 시에 자요. | I go to sleep at eleven.
일어나요 | i-reo-na-yo | get up | 일곱 시에 일어나요. | I get up at seven.
봐요 | bwa-yo | see, watch | 영화를 봐요. | I watch a movie.
들어요 | deu-reo-yo | listen, hear | 음악을 들어요. | I listen to music.
말해요 | mal-hae-yo | speak, say | 한국어로 말해요. | I speak in Korean.
읽어요 | il-geo-yo | read | 책을 읽어요. | I read a book.
써요 | sseo-yo | write | 편지를 써요. | I write a letter.
해요 | hae-yo | do | 숙제를 해요. | I do my homework.
사요 | sa-yo | buy | 우유를 사요. | I buy milk.
줘요 | jwo-yo | give | 친구에게 선물을 줘요. | I give a present to a friend.
만나요 | man-na-yo | meet | 친구를 만나요. | I meet a friend.
알아요 | a-ra-yo | know | 저는 그 사람을 알아요. | I know that person.
몰라요 | mol-la-yo | don't know | 잘 몰라요. | I don't know well.
있어요 | i-sseo-yo | have, exist | 시간이 있어요. | I have time.
없어요 | eop-sseo-yo | don't have, doesn't exist | 돈이 없어요. | I have no money.
공부해요 | gong-bu-hae-yo | study | 한국어를 공부해요. | I study Korean.
일해요 | il-hae-yo | work | 은행에서 일해요. | I work at a bank.
살아요 | sa-ra-yo | live | 서울에 살아요. | I live in Seoul.
기다려요 | gi-da-ryeo-yo | wait | 버스를 기다려요. | I'm waiting for the bus.
배워요 | bae-wo-yo | learn | 요리를 배워요. | I'm learning to cook.

## adjectives | Describing Things | 🎨 | A1 | Size, temperature, speed and other words for describing the world
좋아요 | jo-a-yo | good | 날씨가 좋아요. | The weather is good.
나빠요 | na-ppa-yo | bad | 기분이 나빠요. | I feel bad.
커요 | keo-yo | big | 집이 커요. | The house is big.
작아요 | ja-ga-yo | small | 방이 작아요. | The room is small.
많아요 | ma-na-yo | there are many, a lot | 사람이 많아요. | There are a lot of people.
적어요 | jeo-geo-yo | there are few, a little | 돈이 적어요. | I have only a little money.
예뻐요 | ye-ppeo-yo | pretty | 꽃이 예뻐요. | The flowers are pretty.
멋있어요 | meo-si-sseo-yo | cool, stylish | 그 옷이 멋있어요. | Those clothes look cool.
뜨거워요 | tteu-geo-wo-yo | hot (to the touch) | 국이 뜨거워요. | The soup is hot.
차가워요 | cha-ga-wo-yo | cold (to the touch) | 물이 차가워요. | The water is cold.
더워요 | deo-wo-yo | hot (weather) | 여름에는 더워요. | It's hot in summer.
추워요 | chu-wo-yo | cold (weather) | 겨울에는 추워요. | It's cold in winter.
쉬워요 | swi-wo-yo | easy | 한글은 쉬워요. | Hangul is easy.
어려워요 | eo-ryeo-wo-yo | difficult | 한국어는 어려워요. | Korean is difficult.
재미있어요 | jae-mi-i-sseo-yo | fun, interesting | 이 영화는 재미있어요. | This movie is fun.
빨라요 | ppal-la-yo | fast | 지하철이 빨라요. | The subway is fast.
느려요 | neu-ryeo-yo | slow | 인터넷이 느려요. | The internet is slow.
길어요 | gi-reo-yo | long | 이 길은 길어요. | This road is long.
짧아요 | jjal-ba-yo | short | 머리가 짧아요. | The hair is short.
조용해요 | jo-yong-hae-yo | quiet | 도서관은 조용해요. | The library is quiet.
시끄러워요 | si-kkeu-reo-wo-yo | noisy | 여기는 시끄러워요. | It's noisy here.
깨끗해요 | kkae-kkeu-tae-yo | clean | 방이 깨끗해요. | The room is clean.
바빠요 | ba-ppa-yo | busy | 오늘 바빠요. | I'm busy today.
달라요 | dal-la-yo | different | 우리는 많이 달라요. | We are very different.

## work-school | Work & School | 💼 | A2 | Jobs, the office, classes and the things you use every day
학생 | hak-saeng | Student | 저는 학생이에요. | I'm a student.
선생님 | seon-saeng-nim | Teacher | 선생님은 친절해요. | The teacher is kind.
회사 | hoe-sa | Company | 회사에 가요. | I go to the office.
회사원 | hoe-sa-won | Office worker | 아버지는 회사원이에요. | My father is an office worker.
일 | il | Work, job, task | 오늘 일이 많아요. | I have a lot of work today.
직업 | ji-geop | Occupation | 직업이 뭐예요? | What is your job?
사무실 | sa-mu-sil | Office (room) | 사무실은 삼 층이에요. | The office is on the third floor.
회의 | hoe-ui | Meeting | 오후에 회의가 있어요. | I have a meeting in the afternoon.
동료 | dong-ryo | Colleague | 동료와 점심을 먹어요. | I eat lunch with a colleague.
사장님 | sa-jang-nim | Boss, company president | 사장님은 지금 안 계세요. | The boss isn't here right now.
숙제 | suk-je | Homework | 숙제가 많아요. | I have a lot of homework.
시험 | si-heom | Exam | 내일 시험이 있어요. | I have an exam tomorrow.
수업 | su-eop | Class, lesson | 수업은 아홉 시에 시작해요. | The class starts at nine.
책 | chaek | Book | 책을 읽어요. | I read a book.
연필 | yeon-pil | Pencil | 연필이 필요해요. | I need a pencil.
컴퓨터 | keom-pyu-teo | Computer | 컴퓨터로 일해요. | I work on a computer.
전화 | jeon-hwa | Phone, phone call | 전화가 와요. | The phone is ringing.
이메일 | i-me-il | Email | 이메일을 보내요. | I send an email.
출근해요 | chul-geun-hae-yo | go to work | 여덟 시에 출근해요. | I go to work at eight.
퇴근해요 | toe-geun-hae-yo | leave work | 여섯 시에 퇴근해요. | I leave work at six.
대학교 | dae-hak-gyo | University | 대학교에서 공부해요. | I study at university.
월급 | wol-geup | Monthly salary | 월급날이 기다려져요. | I'm looking forward to payday.
휴가 | hyu-ga | Vacation, time off | 다음 주에 휴가예요. | I'm on vacation next week.

## health | Body & Health | 🩺 | A2 | Parts of the body and what to say at a pharmacy or clinic
머리 | meo-ri | Head, hair | 머리가 아파요. | I have a headache.
얼굴 | eol-gul | Face | 얼굴이 빨개요. | Your face is red.
눈 | nun | Eye (also: snow) | 눈이 아파요. | My eyes hurt.
코 | ko | Nose | 코가 막혀요. | My nose is blocked.
입 | ip | Mouth | 입을 크게 벌리세요. | Please open your mouth wide.
귀 | gwi | Ear | 귀가 아파요. | My ear hurts.
손 | son | Hand | 손을 씻어요. | I wash my hands.
발 | bal | Foot | 발이 아파요. | My foot hurts.
다리 | da-ri | Leg | 다리가 아파요. | My legs hurt.
어깨 | eo-kkae | Shoulder | 어깨가 아파요. | My shoulder hurts.
배 | bae | Stomach, belly | 배가 아파요. | I have a stomachache.
목 | mok | Neck, throat | 목이 아파요. | I have a sore throat.
허리 | heo-ri | Lower back, waist | 허리가 아파요. | My lower back hurts.
아파요 | a-pa-yo | It hurts, I'm sick | 많이 아파요. | It hurts a lot.
감기 | gam-gi | A cold | 감기에 걸렸어요. | I caught a cold.
열이 나요 | yeo-ri na-yo | I have a fever | 어제부터 열이 나요. | I've had a fever since yesterday.
기침 | gi-chim | Cough | 기침이 나요. | I have a cough.
약 | yak | Medicine | 약을 먹어요. | I take medicine.
약국 | yak-guk | Pharmacy | 약국에서 약을 사요. | I buy medicine at the pharmacy.
의사 | ui-sa | Doctor | 의사를 만나요. | I'm seeing a doctor.
건강 | geon-gang | Health | 건강이 제일 중요해요. | Health is the most important thing.
쉬어요 | swi-eo-yo | rest | 집에서 푹 쉬어요. | I rest well at home.

## travel | Travel & Transport | ✈️ | A2 | Getting around, booking a room and asking for help on a trip
여행 | yeo-haeng | Trip, travel | 한국 여행을 가요. | I'm going on a trip to Korea.
공항 | gong-hang | Airport | 공항에 가요. | I'm going to the airport.
비행기 | bi-haeng-gi | Airplane | 비행기를 타요. | I take a plane.
기차 | gi-cha | Train | 기차로 부산에 가요. | I go to Busan by train.
택시 | taek-si | Taxi | 택시를 타요. | I take a taxi.
표 | pyo | Ticket | 표 두 장 주세요. | Two tickets, please.
예약해요 | ye-ya-kae-yo | reserve, book | 호텔을 예약해요. | I'm booking a hotel.
호텔 | ho-tel | Hotel | 호텔은 역 근처에 있어요. | The hotel is near the station.
방 | bang | Room | 방이 깨끗해요. | The room is clean.
여권 | yeo-gwon | Passport | 여권을 보여 주세요. | Please show me your passport.
짐 | jim | Luggage | 짐이 무거워요. | My luggage is heavy.
지도 | ji-do | Map | 지도를 봐요. | I look at the map.
관광 | gwan-gwang | Sightseeing | 서울에서 관광해요. | I go sightseeing in Seoul.
사진 | sa-jin | Photo | 사진을 찍어요. | I take photos.
출발해요 | chul-bal-hae-yo | depart, leave | 기차가 열 시에 출발해요. | The train leaves at ten.
도착해요 | do-cha-kae-yo | arrive | 열두 시에 도착해요. | I arrive at twelve.
갈아타요 | ga-ra-ta-yo | transfer | 시청역에서 갈아타요. | I transfer at City Hall Station.
타요 | ta-yo | ride, take | 버스를 타요. | I take the bus.
내려요 | nae-ryeo-yo | get off | 다음 역에서 내려요. | I get off at the next station.
출구 | chul-gu | Exit | 이 번 출구로 나가세요. | Please go out through exit two.
입구 | ip-gu | Entrance | 입구는 저쪽이에요. | The entrance is over there.
환전 | hwan-jeon | Currency exchange | 공항에서 환전해요. | I exchange money at the airport.
`)
