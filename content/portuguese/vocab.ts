import { parseDecks } from '../practiceParser'

// Brazilian Portuguese vocabulary decks. One card per line: target | respelling | English | example | example in English.
// Respelling: syllables joined by hyphens, STRESSED syllable in CAPITALS, ~ = nasal vowel (the app's convention).
// Brazilian sounds: final -o = "oo", final -e = "ee", di/ti = "jee"/"chee", initial r and rr = "h", final l is a soft "oo".
// Verbs are listed in the infinitive; the examples show them conjugated.

export const portugueseDecks = parseDecks('pt', `
## greetings | Greetings & Politeness | 👋 | A1 | Hello, thank you, sorry and the phrases you use every day
olá | oh-LAH | Hello | Olá! Tudo bem? | Hello! How are you?
oi | OY | Hi | Oi, tudo bem? | Hi, how's it going?
bom dia | BOH~ JEE-ah | Good morning | Bom dia! Como vai? | Good morning! How are you?
boa tarde | BOH-ah TAR-jee | Good afternoon | Boa tarde, senhora. | Good afternoon, ma'am.
boa noite | BOH-ah NOY-chee | Good evening, good night | Boa noite! Até amanhã. | Good night! See you tomorrow.
tudo bem? | TOO-doo BAY~ | How's it going? All good? | Oi, tudo bem? Tudo bem! | Hi, how are you? Good!
como vai? | KOH-moo VY | How are you? | Como vai você? | How are you?
obrigado | oh-bree-GAH-doo | Thank you (said by a man) | Muito obrigado! | Thank you very much!
obrigada | oh-bree-GAH-dah | Thank you (said by a woman) | Obrigada pela ajuda. | Thank you for the help.
de nada | jee NAH-dah | You're welcome | De nada, foi um prazer. | You're welcome, it was a pleasure.
por favor | poor fah-VOR | Please | Um café, por favor. | A coffee, please.
desculpe | dees-KOOL-pee | Sorry, excuse me | Desculpe, não entendi. | Sorry, I didn't understand.
com licença | koh~ lee-SEH~-sah | Excuse me (to pass or interrupt) | Com licença, posso entrar? | Excuse me, may I come in?
tchau | CHOW | Bye | Tchau! Até logo. | Bye! See you soon.
até logo | ah-TEH LOH-goo | See you soon | Até logo, pessoal! | See you soon, everyone!
até amanhã | ah-TEH ah-mah-NYAH~ | See you tomorrow | Tchau, até amanhã! | Bye, see you tomorrow!
prazer | prah-ZEHR | Nice to meet you | Muito prazer! | Nice to meet you!
sim | SEE~ | Yes | Sim, claro. | Yes, of course.
não | NOW~ | No | Não, obrigado. | No, thank you.

## numbers | Numbers | 🔢 | A1 | Count from zero to a thousand, for prices, ages and phone numbers
zero | ZEH-roo | Zero | O placar é zero a zero. | The score is zero to zero.
um | OO~ | One | Tenho um irmão. | I have one brother.
dois | DOYS | Two | Tenho dois gatos. | I have two cats.
três | TREHS | Three | São três horas. | It's three o'clock.
quatro | KWAH-troo | Four | Somos quatro pessoas. | There are four of us.
cinco | SEE~-koo | Five | Tenho cinco reais. | I have five reais.
seis | SAYS | Six | Acordo às seis horas. | I wake up at six o'clock.
sete | SEH-chee | Seven | Ela tem sete anos. | She is seven years old.
oito | OY-too | Eight | O jogo começa às oito. | The game starts at eight.
nove | NOH-vee | Nine | A aula termina às nove. | The class ends at nine.
dez | DEHS | Ten | São dez reais. | It's ten reais.
onze | OH~-zee | Eleven | Moro no apartamento onze. | I live in apartment eleven.
doze | DOH-zee | Twelve | Tenho doze livros. | I have twelve books.
quinze | KEE~-zee | Fifteen | A aula tem quinze alunos. | The class has fifteen students.
vinte | VEE~-chee | Twenty | Tenho vinte anos. | I'm twenty years old.
trinta | TREE~-tah | Thirty | Ele tem trinta anos. | He is thirty years old.
cinquenta | see~-KWEH~-tah | Fifty | A camisa custa cinquenta reais. | The shirt costs fifty reais.
cem | SAY~ | One hundred | Isto custa cem reais. | This costs one hundred reais.
mil | MEE-oo | One thousand | O celular custa mil reais. | The phone costs one thousand reais.

## family | Family & People | 👨‍👩‍👧 | A1 | The people closest to you
família | fah-MEE-lyah | Family | Minha família é grande. | My family is big.
pai | PY | Father | Meu pai trabalha num banco. | My father works at a bank.
mãe | MY~ | Mother | Minha mãe cozinha muito bem. | My mother cooks very well.
pais | PYS | Parents | Meus pais moram em São Paulo. | My parents live in São Paulo.
irmão | eer-MOW~ | Brother | Tenho um irmão mais novo. | I have a younger brother.
irmã | eer-MAH~ | Sister | Minha irmã é médica. | My sister is a doctor.
filho | FEE-lyoo | Son | Eles têm um filho. | They have a son.
filha | FEE-lyah | Daughter | Minha filha tem cinco anos. | My daughter is five years old.
avô | ah-VOH | Grandfather | Meu avô mora no Rio. | My grandfather lives in Rio.
avó | ah-VAW | Grandmother | Minha avó faz bolo. | My grandmother bakes cake.
tio | CHEE-oo | Uncle | Meu tio é professor. | My uncle is a teacher.
tia | CHEE-ah | Aunt | Minha tia mora perto. | My aunt lives nearby.
primo | PREE-moo | Cousin (male) | Meu primo joga futebol. | My cousin plays soccer.
prima | PREE-mah | Cousin (female) | Minha prima estuda medicina. | My cousin studies medicine.
marido | mah-REE-doo | Husband | Meu marido gosta de cozinhar. | My husband likes to cook.
esposa | ehs-POH-zah | Wife | Minha esposa trabalha em casa. | My wife works from home.
amigo | ah-MEE-goo | Friend (male) | Ele é meu melhor amigo. | He is my best friend.
amiga | ah-MEE-gah | Friend (female) | Ela é minha amiga. | She is my friend.
criança | kree-AH~-sah | Child | A criança está dormindo. | The child is sleeping.
bebê | beh-BAY | Baby | O bebê está feliz. | The baby is happy.
namorado | nah-moh-RAH-doo | Boyfriend | Meu namorado é brasileiro. | My boyfriend is Brazilian.

## food | Food & Drink | 🍽️ | A1 | Everyday dishes, drinks and how to say you are hungry or thirsty
água | AH-gwah | Water | Quero um copo de água. | I want a glass of water.
pão | POW~ | Bread | Como pão no café da manhã. | I eat bread for breakfast.
arroz | ah-HOHS | Rice | Arroz e feijão são comuns. | Rice and beans are common.
feijão | fay-ZHOW~ | Beans | Gosto de feijão. | I like beans.
carne | KAR-nee | Meat | Não como carne. | I don't eat meat.
frango | FRAH~-goo | Chicken | Hoje temos frango. | Today we have chicken.
peixe | PAY-shee | Fish | O peixe está fresco. | The fish is fresh.
ovo | OH-voo | Egg | Quero um ovo. | I want an egg.
queijo | KAY-zhoo | Cheese | Gosto de queijo. | I like cheese.
salada | sah-LAH-dah | Salad | Pedi uma salada. | I ordered a salad.
fruta | FROO-tah | Fruit | Como fruta todo dia. | I eat fruit every day.
maçã | mah-SAH~ | Apple | Quero uma maçã. | I want an apple.
banana | bah-NAH~-nah | Banana | A banana está madura. | The banana is ripe.
laranja | lah-RAH~-zhah | Orange | Bebo suco de laranja. | I drink orange juice.
batata | bah-TAH-tah | Potato | Quero batata frita. | I want french fries.
sopa | SOH-pah | Soup | A sopa está quente. | The soup is hot.
café | kah-FEH | Coffee | Tomo café de manhã. | I drink coffee in the morning.
leite | LAY-chee | Milk | Quero leite com café. | I want milk with coffee.
suco | SOO-koo | Juice | Um suco, por favor. | A juice, please.
cerveja | sehr-VAY-zhah | Beer | Uma cerveja gelada, por favor. | A cold beer, please.
chá | SHAH | Tea | Gosto de chá quente. | I like hot tea.
sorvete | sohr-VEH-chee | Ice cream | Quero sorvete de chocolate. | I want chocolate ice cream.
bolo | BOH-loo | Cake | O bolo está delicioso. | The cake is delicious.
delicioso | deh-lee-see-OH-zoo | Delicious | Esse bolo está delicioso. | This cake is delicious.
açúcar | ah-SOO-kar | Sugar | Café sem açúcar, por favor. | Coffee without sugar, please.
com fome | koh~ FOH-mee | Hungry | Estou com fome. | I'm hungry.
com sede | koh~ SAY-jee | Thirsty | Estou com sede. | I'm thirsty.

## places | Places & Directions | 🧭 | A1 | Where things are and how to ask the way
onde | OH~-jee | Where | Onde fica o banheiro? | Where is the bathroom?
aqui | ah-KEE | Here | Moro aqui. | I live here.
ali | ah-LEE | Over there | O banco é ali. | The bank is over there.
esquerda | ehs-KEHR-dah | Left | Vire à esquerda. | Turn left.
direita | jee-RAY-tah | Right | Vire à direita. | Turn right.
reto | HEH-too | Straight | Siga reto. | Go straight.
em frente | ay~ FREH~-chee | In front, straight ahead | O hotel fica em frente à praça. | The hotel is in front of the square.
perto | PEHR-too | Near, close | A farmácia é perto. | The pharmacy is close.
longe | LOH~-zhee | Far | A escola é longe. | The school is far.
rua | HOO-ah | Street | Moro nesta rua. | I live on this street.
esquina | ehs-KEE-nah | Corner | O café fica na esquina. | The cafe is on the corner.
praça | PRAH-sah | Square, plaza | A praça é bonita. | The square is pretty.
banco | BAH~-koo | Bank | O banco abre às dez. | The bank opens at ten.
farmácia | fahr-MAH-see-ah | Pharmacy | Preciso ir à farmácia. | I need to go to the pharmacy.
hospital | ohs-pee-TAH-oo | Hospital | O hospital é grande. | The hospital is big.
escola | ehs-KOH-lah | School | Meus filhos vão à escola. | My children go to school.
restaurante | heh-stow-RAH~-chee | Restaurant | Vamos ao restaurante. | Let's go to the restaurant.
supermercado | soo-pehr-mehr-KAH-doo | Supermarket | Compro frutas no supermercado. | I buy fruit at the supermarket.
banheiro | bah-NYAY-roo | Bathroom | O banheiro está ocupado. | The bathroom is occupied.
estação | ehs-tah-SOW~ | Station | A estação é perto daqui. | The station is near here.
ônibus | OH-nee-boos | Bus | Pego o ônibus todo dia. | I take the bus every day.
metrô | meh-TROH | Subway | O metrô é rápido. | The subway is fast.
praia | PRY-ah | Beach | Gosto de ir à praia. | I like going to the beach.
parque | PAR-kee | Park | Caminho no parque. | I walk in the park.
casa | KAH-zah | House, home | Minha casa é pequena. | My house is small.

## shopping | Shopping & Money | 🛍️ | A1 | Asking prices, choosing things and paying
quanto custa? | KWAH~-too KOOS-tah | How much does it cost? | Quanto custa esta camisa? | How much does this shirt cost?
reais | heh-AYS | Reais (Brazilian money) | Custa vinte reais. | It costs twenty reais.
dinheiro | jee-NYAY-roo | Money, cash | Não tenho dinheiro. | I don't have money.
caro | KAH-roo | Expensive | Está muito caro. | It's very expensive.
barato | bah-RAH-too | Cheap | Aqui é barato. | It's cheap here.
loja | LOH-zhah | Shop | A loja abre às nove. | The shop opens at nine.
mercado | mehr-KAH-doo | Market | Compro frutas no mercado. | I buy fruit at the market.
feira | FAY-rah | Street market | A feira é aos domingos. | The street market is on Sundays.
cartão | kar-TOW~ | Card | Posso pagar com cartão? | Can I pay by card?
troco | TROH-koo | Change (money back) | O senhor tem troco? | Do you have change, sir?
sacola | sah-KOH-lah | Bag | Quer uma sacola? | Do you want a bag?
recibo | heh-SEE-boo | Receipt | Preciso do recibo. | I need the receipt.
roupa | HOH-pah | Clothes | Preciso de roupa nova. | I need new clothes.
camisa | kah-MEE-zah | Shirt | Quero uma camisa azul. | I want a blue shirt.
calça | KOW-sah | Pants | A calça é muito grande. | The pants are too big.
sapato | sah-PAH-too | Shoe | Preciso de um sapato novo. | I need a new shoe.
bolsa | BOW-sah | Handbag | Minha bolsa é preta. | My bag is black.
tamanho | tah-MAH~-nyoo | Size | Qual é o seu tamanho? | What's your size?
desconto | dees-KOH~-too | Discount | Tem desconto? | Is there a discount?
promoção | proh-moh-SOW~ | Sale, special offer | Hoje tem promoção. | There's a sale today.
comprar | koh~-PRAR | To buy | Quero comprar um presente. | I want to buy a gift.
pagar | pah-GAR | To pay | Posso pagar aqui? | Can I pay here?
vender | veh~-DEHR | To sell | Eles vendem frutas. | They sell fruit.
trocar | troh-KAR | To exchange | Posso trocar este tamanho? | Can I exchange this size?

## time | Time & Days | ⏰ | A1 | Days of the week, parts of the day and how often you do things
hoje | OH-zhee | Today | Hoje é sábado. | Today is Saturday.
amanhã | ah-mah-NYAH~ | Tomorrow | Amanhã eu trabalho. | Tomorrow I work.
ontem | OH~-tay~ | Yesterday | Ontem choveu muito. | Yesterday it rained a lot.
agora | ah-GOH-rah | Now | Estou ocupado agora. | I'm busy now.
manhã | mah-NYAH~ | Morning | Corro de manhã. | I run in the morning.
tarde | TAR-jee | Afternoon | Estudo à tarde. | I study in the afternoon.
noite | NOY-chee | Night, evening | À noite eu leio. | At night I read.
segunda-feira | seh-GOO~-dah FAY-rah | Monday | Na segunda-feira eu trabalho. | On Monday I work.
terça-feira | TEHR-sah FAY-rah | Tuesday | A reunião é na terça-feira. | The meeting is on Tuesday.
quarta-feira | KWAR-tah FAY-rah | Wednesday | Na quarta-feira tenho aula. | On Wednesday I have class.
quinta-feira | KEE~-tah FAY-rah | Thursday | Na quinta-feira vou ao médico. | On Thursday I'm going to the doctor.
sexta-feira | SEHS-tah FAY-rah | Friday | Sexta-feira é meu dia favorito. | Friday is my favorite day.
sábado | SAH-bah-doo | Saturday | No sábado vou à praia. | On Saturday I go to the beach.
domingo | doh-MEE~-goo | Sunday | No domingo almoço com a família. | On Sunday I have lunch with my family.
fim de semana | FEE~ jee seh-MAH~-nah | Weekend | O que você faz no fim de semana? | What do you do on the weekend?
semana | seh-MAH~-nah | Week | Esta semana estou ocupado. | This week I'm busy.
mês | MAYS | Month | O mês passou rápido. | The month went by fast.
ano | AH~-noo | Year | Este ano vou viajar. | This year I'm going to travel.
hora | OH-rah | Hour, time | Que horas são? | What time is it?
meio-dia | MAY-oo JEE-ah | Noon | Almoço ao meio-dia. | I have lunch at noon.
sempre | SEH~-pree | Always | Sempre tomo café. | I always drink coffee.
nunca | NOO~-kah | Never | Nunca como carne. | I never eat meat.
às vezes | ahs VAY-zees | Sometimes | Às vezes caminho no parque. | Sometimes I walk in the park.
cedo | SAY-doo | Early | Acordo cedo. | I wake up early.
todo dia | TOH-doo JEE-ah | Every day | Estudo português todo dia. | I study Portuguese every day.

## feelings | Feelings & States | 😊 | A2 | How you feel, what you like and who you miss
feliz | feh-LEES | Happy | Estou muito feliz hoje. | I'm very happy today.
triste | TREES-chee | Sad | Ela está triste. | She is sad.
com raiva | koh~ HY-vah | Angry | Estou com raiva. | I'm angry.
cansado | kah~-SAH-doo | Tired | Estou cansado depois do trabalho. | I'm tired after work.
com sono | koh~ SOH-noo | Sleepy | Estou com sono. | I'm sleepy.
com medo | koh~ MAY-doo | Afraid | Estou com medo do escuro. | I'm afraid of the dark.
nervoso | nehr-VOH-zoo | Nervous | Estou nervoso com a prova. | I'm nervous about the test.
animado | ah-nee-MAH-doo | Excited | Estou animado com a viagem. | I'm excited about the trip.
entediado | eh~-teh-jee-AH-doo | Bored | Estou entediado em casa. | I'm bored at home.
preocupado | preh-oh-koo-PAH-doo | Worried | Estou preocupado com você. | I'm worried about you.
sozinho | soh-ZEE-nyoo | Alone | Moro sozinho. | I live alone.
surpreso | soor-PRAY-zoo | Surprised | Fiquei surpreso com a notícia. | I was surprised by the news.
envergonhado | eh~-vehr-goh-NYAH-doo | Embarrassed | Ele está envergonhado. | He is embarrassed.
orgulhoso | ohr-goo-LYOH-zoo | Proud | Estou orgulhoso de você. | I'm proud of you.
gostar | gohs-TAR | To like | Eu gosto de música. | I like music.
amar | ah-MAR | To love | Eu amo minha família. | I love my family.
adorar | ah-doh-RAR | To adore, to love | Eu adoro viajar. | I love traveling.
odiar | oh-jee-AR | To hate | Eu odeio acordar cedo. | I hate waking up early.
sentir | seh~-CHEER | To feel, to be sorry | Eu sinto muito. | I'm very sorry.
saudade | sow-DAH-jee | Longing, missing someone | Tenho saudade da minha avó. | I miss my grandmother.
humor | oo-MOR | Mood | Hoje estou de bom humor. | Today I'm in a good mood.
tranquilo | trah~-KWEE-loo | Calm | Estou tranquilo. | I'm calm.
bem | BAY~ | Well | Estou bem, obrigado. | I'm well, thank you.
mal | MAH-oo | Bad, unwell | Estou mal hoje. | I'm feeling bad today.

## verbs | Everyday Verbs | 🏃 | A1 | The actions you need most (infinitive, with an example conjugated)
ser | SEHR | To be (identity, traits) | Eu sou brasileiro. | I am Brazilian.
estar | ehs-TAR | To be (state, place) | Eu estou em casa. | I am at home.
ter | TEHR | To have | Eu tenho dois filhos. | I have two children.
ir | EER | To go | Eu vou ao trabalho. | I go to work.
fazer | fah-ZEHR | To do, to make | Eu faço o jantar. | I make dinner.
falar | fah-LAR | To speak | Eu falo português. | I speak Portuguese.
comer | koh-MEHR | To eat | Eu como arroz. | I eat rice.
beber | beh-BEHR | To drink | Eu bebo água. | I drink water.
dormir | dohr-MEER | To sleep | Eu durmo oito horas. | I sleep eight hours.
acordar | ah-kohr-DAR | To wake up | Eu acordo às seis. | I wake up at six.
trabalhar | trah-bah-LYAR | To work | Eu trabalho num banco. | I work at a bank.
estudar | ehs-too-DAR | To study | Eu estudo português. | I study Portuguese.
morar | moh-RAR | To live (reside) | Eu moro no Rio. | I live in Rio.
querer | keh-REHR | To want | Eu quero um café. | I want a coffee.
poder | poh-DEHR | To be able to, can | Eu posso ajudar. | I can help.
saber | sah-BEHR | To know (a fact) | Eu sei a resposta. | I know the answer.
ver | VEHR | To see, to watch | Eu vejo um filme. | I watch a movie.
ouvir | oh-VEER | To hear, to listen | Eu ouço música. | I listen to music.
ler | LEHR | To read | Eu leio um livro. | I read a book.
escrever | ehs-kreh-VEHR | To write | Eu escrevo um e-mail. | I write an email.
chegar | sheh-GAR | To arrive | Eu chego às nove. | I arrive at nine.
sair | sah-EER | To leave, to go out | Eu saio de casa às oito. | I leave home at eight.
esperar | ehs-peh-RAR | To wait, to hope | Eu espero o ônibus. | I wait for the bus.
ajudar | ah-zhoo-DAR | To help | Você pode me ajudar? | Can you help me?
entender | eh~-teh~-DEHR | To understand | Eu entendo um pouco. | I understand a little.
aprender | ah-preh~-DEHR | To learn | Eu aprendo todo dia. | I learn every day.
pedir | peh-JEER | To ask for, to order | Eu peço um suco. | I ask for a juice.
abrir | ah-BREER | To open | Eu abro a janela. | I open the window.

## adjectives | Describing Things | 🎨 | A1 | Size, temperature, speed and other words for describing the world (masculine forms)
grande | GRAH~-jee | Big | A casa é grande. | The house is big.
pequeno | peh-KAY-noo | Small | O quarto é pequeno. | The room is small.
bonito | boh-NEE-too | Pretty, nice-looking | O jardim é bonito. | The garden is pretty.
feio | FAY-oo | Ugly | O tempo está feio. | The weather is bad.
novo | NOH-voo | New | Comprei um carro novo. | I bought a new car.
velho | VEH-lyoo | Old | Meu celular é velho. | My phone is old.
bom | BOH~ | Good | O filme é bom. | The movie is good.
ruim | hoo-EE~ | Bad | O café está ruim. | The coffee is bad.
quente | KEH~-chee | Hot | A sopa está quente. | The soup is hot.
frio | FREE-oo | Cold | O suco está frio. | The juice is cold.
fácil | FAH-see-oo | Easy | O exercício é fácil. | The exercise is easy.
difícil | jee-FEE-see-oo | Difficult | A prova é difícil. | The test is hard.
rápido | HAH-pee-doo | Fast | O trem é rápido. | The train is fast.
lento | LEH~-too | Slow | O computador está lento. | The computer is slow.
barulhento | bah-roo-LYEH~-too | Noisy | O bar é barulhento. | The bar is noisy.
silencioso | see-leh~-see-OH-zoo | Quiet | O quarto é silencioso. | The room is quiet.
limpo | LEE~-poo | Clean | O quarto está limpo. | The room is clean.
sujo | SOO-zhoo | Dirty | O carro está sujo. | The car is dirty.
cheio | SHAY-oo | Full | O ônibus está cheio. | The bus is full.
vazio | vah-ZEE-oo | Empty | O copo está vazio. | The glass is empty.
alto | AH-oo-too | Tall, high | Meu irmão é alto. | My brother is tall.
baixo | BY-shoo | Short, low | Meu primo é baixo. | My cousin is short.
doce | DOH-see | Sweet | O bolo é doce. | The cake is sweet.
ocupado | oh-koo-PAH-doo | Busy | Estou ocupado hoje. | I'm busy today.
importante | ee~-pohr-TAH~-chee | Important | Isso é importante. | That is important.
diferente | jee-feh-REH~-chee | Different | Meu irmão é diferente de mim. | My brother is different from me.

## work-school | Work & School | 💼 | A2 | Jobs, the office, classes and the things you use every day
trabalho | trah-BAH-lyoo | Work, job | Tenho muito trabalho hoje. | I have a lot of work today.
emprego | eh~-PRAY-goo | Job, employment | Procuro um emprego. | I'm looking for a job.
profissão | proh-fee-SOW~ | Profession | Qual é a sua profissão? | What is your profession?
empresa | eh~-PRAY-zah | Company | Trabalho numa empresa grande. | I work at a big company.
escritório | ehs-kree-TOH-ryoo | Office | O escritório fica no centro. | The office is downtown.
reunião | heh-oo-nee-OW~ | Meeting | A reunião é às três. | The meeting is at three.
colega | koh-LEH-gah | Colleague | Meu colega é simpático. | My colleague is nice.
chefe | SHEH-fee | Boss | O chefe está na reunião. | The boss is in the meeting.
professor | proh-feh-SOR | Teacher (male) | O professor explica bem. | The teacher explains well.
aluno | ah-LOO-noo | Student (male) | Sou aluno de português. | I'm a Portuguese student.
aula | OW-lah | Class, lesson | A aula começa às oito. | The class starts at eight.
prova | PROH-vah | Test, exam | Amanhã tenho prova. | Tomorrow I have a test.
lição | lee-SOW~ | Lesson | A lição de hoje é fácil. | Today's lesson is easy.
dever de casa | deh-VEHR jee KAH-zah | Homework | Faço o dever de casa. | I do my homework.
livro | LEE-vroo | Book | Leio um livro. | I read a book.
caderno | kah-DEHR-noo | Notebook | Escrevo no caderno. | I write in the notebook.
caneta | kah-NAY-tah | Pen | Preciso de uma caneta. | I need a pen.
computador | koh~-poo-tah-DOR | Computer | Trabalho no computador. | I work on the computer.
celular | seh-loo-LAR | Cell phone | Meu celular está sem bateria. | My phone is out of battery.
salário | sah-LAH-ryoo | Salary | O salário é bom. | The salary is good.
férias | FEH-ryahs | Vacation | Estou de férias. | I'm on vacation.
universidade | oo-nee-vehr-see-DAH-jee | University | Estudo na universidade. | I study at the university.

## health | Body & Health | 🩺 | A2 | Parts of the body and what to say at the pharmacy or the doctor
cabeça | kah-BAY-sah | Head | Estou com dor de cabeça. | I have a headache.
rosto | HOHS-too | Face | Lavo o rosto de manhã. | I wash my face in the morning.
olho | OH-lyoo | Eye | Meu olho está vermelho. | My eye is red.
nariz | nah-REES | Nose | Estou com o nariz entupido. | My nose is stuffed up.
boca | BOH-kah | Mouth | Abra a boca, por favor. | Open your mouth, please.
orelha | oh-RAY-lyah | Ear | Minha orelha dói. | My ear hurts.
mão | MOW~ | Hand | Lavo as mãos. | I wash my hands.
pé | PEH | Foot | Meu pé dói. | My foot hurts.
perna | PEHR-nah | Leg | Minha perna dói. | My leg hurts.
braço | BRAH-soo | Arm | Meu braço dói. | My arm hurts.
barriga | bah-HEE-gah | Belly, stomach | Estou com dor de barriga. | I have a stomachache.
garganta | gahr-GAH~-tah | Throat | Estou com dor de garganta. | I have a sore throat.
costas | KOHS-tahs | Back | Tenho dor nas costas. | I have back pain.
dente | DEH~-chee | Tooth | Estou com dor de dente. | I have a toothache.
dor | DOR | Pain | Sinto dor aqui. | I feel pain here.
doente | doh-EH~-chee | Sick | Meu filho está doente. | My son is sick.
febre | FEH-bree | Fever | Estou com febre. | I have a fever.
gripe | GREE-pee | Flu | Estou com gripe. | I have the flu.
tosse | TOH-see | Cough | Estou com tosse. | I have a cough.
remédio | heh-MEH-jee-oo | Medicine | Tomo um remédio. | I take medicine.
médico | MEH-jee-koo | Doctor (male) | Preciso de um médico. | I need a doctor.
saúde | sah-OO-jee | Health | Saúde é importante. | Health is important.
descansar | dehs-kah~-SAR | To rest | Preciso descansar. | I need to rest.
consulta | koh~-SOO-oo-tah | Appointment | Tenho consulta amanhã. | I have an appointment tomorrow.

## travel | Travel & Transport | ✈️ | A2 | Getting around, booking a room and asking for help on a trip
viagem | vee-AH-zhay~ | Trip | A viagem foi ótima. | The trip was great.
viajar | vee-ah-ZHAR | To travel | Gosto de viajar. | I like to travel.
passagem | pah-SAH-zhay~ | Ticket (travel) | Comprei a passagem. | I bought the ticket.
passaporte | pah-sah-POR-chee | Passport | Não esqueça o passaporte. | Don't forget your passport.
mala | MAH-lah | Suitcase | Minha mala é pesada. | My suitcase is heavy.
aeroporto | ah-eh-roh-POR-too | Airport | Vou ao aeroporto. | I'm going to the airport.
avião | ah-vee-OW~ | Airplane | O avião sai às dez. | The plane leaves at ten.
trem | TRAY~ | Train | Vou de trem. | I'm going by train.
táxi | TAHK-see | Taxi | Pego um táxi. | I take a taxi.
carro | KAH-hoo | Car | Vamos de carro. | We're going by car.
bicicleta | bee-see-KLEH-tah | Bicycle | Ando de bicicleta. | I ride a bike.
hotel | oh-TEH-oo | Hotel | O hotel é perto da praia. | The hotel is near the beach.
quarto | KWAR-too | Room, bedroom | Quero um quarto para duas pessoas. | I want a room for two people.
reserva | heh-ZEHR-vah | Reservation | Tenho uma reserva. | I have a reservation.
mapa | MAH-pah | Map | Preciso de um mapa. | I need a map.
turista | too-REES-tah | Tourist | Sou turista. | I'm a tourist.
passeio | pah-SAY-oo | Outing, tour | O passeio é divertido. | The tour is fun.
foto | FOH-too | Photo | Posso tirar uma foto? | May I take a photo?
chegada | sheh-GAH-dah | Arrival | A chegada é às seis. | Arrival is at six.
saída | sah-EE-dah | Exit, departure | Onde fica a saída? | Where is the exit?
entrada | eh~-TRAH-dah | Entrance | A entrada é por aqui. | The entrance is this way.
ingresso | ee~-GREH-soo | Ticket (event, museum) | Quanto custa o ingresso? | How much is the ticket?
`)
