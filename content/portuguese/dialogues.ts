import { parseDialogues } from '../practiceParser'

// Brazilian Portuguese dialogues. Each block: @dialogue header, lines (speaker | Portuguese | respelling | English),
// @glossary (every word that appears), @questions (prompt | right answer | wrong answers...).

export const portugueseDialogues = parseDialogues('pt', `
@dialogue meet | Meeting for the First Time | 🤝 | A1 | Two people meet at a party
Ana | Oi! Tudo bem? | OY! TOO-doo BAY~? | Hi! How are you?
Pedro | Tudo bem! Meu nome é Pedro. | TOO-doo BAY~! MAY-oo NOH-mee EH PEH-droo. | All good! My name is Pedro.
Ana | Muito prazer, Pedro. Eu sou a Ana. | MOO~-too prah-ZEHR, PEH-droo. AY-oo SOH ah AH~-nah. | Nice to meet you, Pedro. I'm Ana.
Pedro | Você é brasileira? | voh-SAY EH brah-zee-LAY-rah? | Are you Brazilian?
Ana | Sou, sim! Sou de Recife. E você? | SOH, SEE~! SOH jee heh-SEE-fee. ee voh-SAY? | Yes, I am! I'm from Recife. And you?
Pedro | Eu sou de São Paulo. | AY-oo SOH jee SOW~ POW-loo. | I'm from São Paulo.
@glossary
oi = hi
tudo = everything
bem = well
meu = my
nome = name
é = is
pedro = Pedro
muito = very, much
prazer = pleasure ("muito prazer" = nice to meet you)
eu = I
sou = I am
a = the (feminine)
ana = Ana
você = you
brasileira = Brazilian (woman)
sim = yes
de = from
recife = Recife, a city in Brazil
e = and
são = Saint (São Paulo)
paulo = Paulo (São Paulo is a big city)
@questions
Where is Ana from? | Recife | São Paulo | Rio de Janeiro | Salvador
Where is Pedro from? | São Paulo | Recife | Brasília | Belo Horizonte
What does Pedro ask Ana? | If she is Brazilian | If she is a student | Where she lives | What her name is

@dialogue cafe | At the Bakery Café | ☕ | A1 | Ordering a coffee and a snack
Attendant | Bom dia! O que você vai querer? | BOH~ JEE-ah! oo kee voh-SAY vy keh-REHR? | Good morning! What would you like?
Customer | Bom dia! Um café com leite, por favor. | BOH~ JEE-ah! OO~ kah-FEH koh~ LAY-chee, poor fah-VOR. | Good morning! A coffee with milk, please.
Attendant | Mais alguma coisa? | MYS ow-GOO-mah KOY-zah? | Anything else?
Customer | Sim, um pão de queijo. | SEE~, OO~ POW~ jee KAY-zhoo. | Yes, a cheese bread.
Attendant | São oito reais. | SOW~ OY-too heh-AYS. | That's eight reais.
Customer | Posso pagar com cartão? | POH-soo pah-GAR koh~ kar-TOW~? | Can I pay by card?
@glossary
bom = good
dia = day
o = the (masculine)
que = what
você = you
vai = are going to
querer = to want
um = a, one
café = coffee
com = with
leite = milk
por = for
favor = favor ("por favor" = please)
mais = more
alguma = some, any (feminine)
coisa = thing
sim = yes
pão = bread
de = of
queijo = cheese
são = are (it's, that's)
oito = eight
reais = reais (Brazilian money)
posso = can I
pagar = to pay
cartão = card
@questions
What does the customer order to drink? | Coffee with milk | Orange juice | Tea | Water
What else does the customer order? | Cheese bread | A cake | A sandwich | Nothing
How much is it? | Eight reais | Ten reais | Five reais | Eighteen reais

@dialogue directions | Asking the Way | 🧭 | A1 | Finding the subway
Tourist | Com licença, onde fica o metrô? | koh~ lee-SEH~-sah, OH~-jee FEE-kah oo meh-TROH? | Excuse me, where is the subway?
Local | Siga reto por duas quadras. | SEE-gah HEH-too poor DOO-ahs KWAH-drahs. | Go straight for two blocks.
Local | Depois vire à esquerda. | deh-POYS VEE-ree ah ehs-KEHR-dah. | Then turn left.
Tourist | É longe daqui? | EH LOH~-zhee dah-KEE? | Is it far from here?
Local | Não, é perto. Uns cinco minutos a pé. | NOW~, EH PEHR-too. OO~s SEE~-koo mee-NOO-toos ah PEH. | No, it's close. About five minutes on foot.
Tourist | Muito obrigado! | MOO~-too oh-bree-GAH-doo! | Thank you very much!
@glossary
com = with
licença = permission ("com licença" = excuse me)
onde = where
fica = is located
o = the (masculine)
metrô = subway
siga = go, follow
reto = straight
por = for, along
duas = two (feminine)
quadras = blocks
depois = then, afterwards
vire = turn
à = to the (feminine)
esquerda = left
é = is
longe = far
daqui = from here
não = no
perto = close
uns = about, some
cinco = five
minutos = minutes
a = on, at
pé = foot ("a pé" = on foot)
muito = very, much
obrigado = thank you (said by a man)
@questions
Where does the tourist want to go? | The subway | The bank | The beach | The pharmacy
How many blocks straight? | Two | Five | Ten | One
How long does it take on foot? | About five minutes | About fifty minutes | One hour | Twenty minutes

@dialogue shopping | Buying a Shirt | 👕 | A1 | Asking the price and getting a discount
Customer | Quanto custa esta camisa? | KWAH~-too KOOS-tah EHS-tah kah-MEE-zah? | How much does this shirt cost?
Seller | Custa cinquenta reais. | KOOS-tah see~-KWEH~-tah heh-AYS. | It costs fifty reais.
Customer | Está caro. Tem desconto? | ehs-TAH KAH-roo. TAY~ dees-KOH~-too? | It's expensive. Is there a discount?
Seller | Para você, quarenta reais. | PAH-rah voh-SAY, kwah-REH~-tah heh-AYS. | For you, forty reais.
Customer | Ótimo! Eu levo. | AW-chee-moo! AY-oo LEH-voo. | Great! I'll take it.
Seller | Quer uma sacola? | KEHR OO-mah sah-KOH-lah? | Do you want a bag?
@glossary
quanto = how much
custa = costs
esta = this (feminine)
camisa = shirt
cinquenta = fifty
reais = reais (Brazilian money)
está = is
caro = expensive
tem = is there, has
desconto = discount
para = for
você = you
quarenta = forty
ótimo = great
eu = I
levo = I take
quer = do you want
uma = a (feminine)
sacola = bag
@questions
What is the first price? | Fifty reais | Forty reais | Thirty reais | Ten reais
What is the final price? | Forty reais | Fifty reais | Twenty reais | Sixty reais
What does the seller offer at the end? | A bag | A receipt | A discount card | Another shirt

@dialogue weekend | Weekend Plans | 🏖️ | A2 | Two friends talk about Saturday
Lucas | O que você vai fazer no sábado? | oo kee voh-SAY vy fah-ZEHR noo SAH-bah-doo? | What are you going to do on Saturday?
Marina | Vou à praia com meus amigos. E você? | VOH ah PRY-ah koh~ MAY-oos ah-MEE-goos. ee voh-SAY? | I'm going to the beach with my friends. And you?
Lucas | Eu vou estudar português em casa. | AY-oo VOH ehs-too-DAR pohr-too-GEHS ay~ KAH-zah. | I'm going to study Portuguese at home.
Marina | Que chato! Venha com a gente! | kee SHAH-too! VEH~-nyah koh~ ah ZHEH~-chee! | How boring! Come with us!
Lucas | Está bem, eu vou! | ehs-TAH BAY~, AY-oo VOH! | Okay, I'll go!
@glossary
o = the (masculine), what ("o que")
que = what
você = you
vai = are going to
fazer = to do
no = on (the)
sábado = Saturday
vou = I'm going
à = to the (feminine)
praia = beach
com = with
meus = my (plural)
amigos = friends
e = and
eu = I
estudar = to study
português = Portuguese
em = at, in
casa = home
chato = boring, a bummer
venha = come
a = the
gente = people ("a gente" = we, us)
está = is
bem = well ("está bem" = okay)
@questions
What is Marina doing on Saturday? | Going to the beach | Studying | Working | Going to the doctor
What does Lucas plan to do at first? | Study Portuguese | Go to the beach | Watch a movie | Visit his family
What does Lucas decide in the end? | To go with Marina | To stay home | To go to work | To call a friend

@dialogue pharmacy | At the Pharmacy | 💊 | A2 | Describing symptoms and getting medicine
Pharmacist | Boa tarde! Em que posso ajudar? | BOH-ah TAR-jee! ay~ kee POH-soo ah-zhoo-DAR? | Good afternoon! How can I help?
Customer | Estou com dor de cabeça e febre. | ehs-TOH koh~ DOR jee kah-BAY-sah ee FEH-bree. | I have a headache and a fever.
Pharmacist | Desde quando? | DEHZ-jee KWAH~-doo? | Since when?
Customer | Desde ontem. Também estou com tosse. | DEHZ-jee OH~-tay~. tah~-BAY~ ehs-TOH koh~ TOH-see. | Since yesterday. I also have a cough.
Pharmacist | Tome este remédio duas vezes por dia. | TOH-mee EHS-chee heh-MEH-jee-oo DOO-ahs VAY-zees poor JEE-ah. | Take this medicine twice a day.
Customer | Obrigada. Vou descansar. | oh-bree-GAH-dah. VOH dehs-kah~-SAR. | Thank you. I'll rest.
@glossary
boa = good (feminine)
tarde = afternoon
em = in
que = what
posso = can I
ajudar = to help
estou = I am
com = with
dor = pain
de = of
cabeça = head
e = and
febre = fever
desde = since
quando = when
ontem = yesterday
também = also, too
tosse = cough
tome = take
este = this (masculine)
remédio = medicine
duas = two (feminine)
vezes = times
por = per
dia = day
obrigada = thank you (said by a woman)
vou = I'm going to
descansar = to rest
@questions
What are the customer's symptoms? | A headache and a fever | A stomachache | A sore throat | Back pain
Since when has the customer felt unwell? | Since yesterday | Since today | Since Monday | Since last week
How many times a day should the customer take the medicine? | Twice | Once | Three times | Four times
`)
