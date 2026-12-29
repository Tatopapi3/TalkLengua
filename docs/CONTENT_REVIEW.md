# Content for native-speaker review

Everything in `content/<lang>/{vocab,listening,dialogues}.ts` was written by the developer with AI assistance and checked
by script (`npm run test:content`) for structure, not for linguistic accuracy. A native or fluent speaker should read it
before it is presented as authoritative. The files are plain text, one entry per line, so they can be reviewed without
reading code. Please send corrections as a list of `id: old -> new`, using the card ids (e.g. `pt-v-food-07`).

## Portuguese (Brazilian, pt-BR)

Respellings are English-speaker approximations of the São Paulo / Rio accent. Please confirm or fix:

- **Nasal vowels.** The convention is `~` after the vowel (`BOH~`, `SEE~`), but nasal "e" before a consonant is written
  inconsistently: `TREE~-tah` (trinta), `see~-KWEH~-tah` (cinquenta), `KEH~-chee` (quente), `LEH~-too` (lento) use `EH~`
  or `EE~`, while word-final -em uses `AY~` (`BAY~`, `TAY~`, `OH~-tay~` for "ontem"). Likely fine, but please check
  `tenho` (`TAY~-nyoo`), `gente` (`ZHEH~-chee`) and `venha` (`VEH~-nyah`).
- **Final l** written as a soft "oo": `MEE-oo` (mil), `MAH-oo` (mal), `hoh-TEH-oo`-style endings, `FAH-see-oo` (fácil),
  `AH-oo-too` (alto), `KOW-sah` (calça), `BOW-sah` (bolsa), `koh~-SOO-oo-tah` (consulta), `ahs-tah-SOW~` (estação).
- **Stressed vowels** of: `AW-chee-moo` (ótimo), `heh-MEH-jee-oo` (remédio), `eh~-PRAY-goo` (emprego), `ehs-POH-zah` (esposa).
- **Register and naturalness.** `Siga reto`, `Vire à esquerda`, `Que chato!`, `Venha com a gente!`, `Está bem`, `Mais alguma coisa?`
  are used as written; please confirm they sound natural in everyday speech.
- **Glosses.** Words glossed in dialogues as "(feminine)" or "(man/woman)" should be checked for tone.
- Brazilian vocabulary choices: `ônibus`, `trem`, `celular`, `sorvete`, `geladeira`-style words were chosen over European forms.

## Korean

Romanization follows the app's existing convention: syllables joined by hyphens and spelled as pronounced (so
`ye-ya-kae-yo` for 예약해요, `do-cha-kae-yo` for 도착해요, `kkae-kkeu-tae-yo` for 깨끗해요). Please confirm:

- **Pronounced vs. written romanization** for words with assimilation or aspiration: 예약해요, 도착해요, 깨끗해요, 짧아요
  (`jjal-ba-yo`), 같이 (`ga-chi`), 걸려요 (`geol-lyeo-yo`), 괜찮아요 (`gwaen-cha-na-yo`), 싫어해요 (`si-reo-hae-yo`).
- **Number readings** in the Sino-Korean deck: 이 번 버스 (bus 2), 구 월 (September), 삼 월 (March) are written with spaces
  as they would be in textbooks; real usage often writes them together (2번, 9월). Native counters in the deck use the
  short forms 한 / 두 / 세 / 네 / 스무 before counters, as noted in the cards.
- **Politeness** of the example sentences: all are 해요체 (polite informal), except fixed phrases (감사합니다, 죄송합니다) which
  are 합쇼체. `드릴게요`, `계산할게요`, `쉴게요` appear in dialogues without being taught in the grammar units.
- **Glosses** of particles in dialogues (e.g. "씨는요 = Mr./Ms. + topic marker, 'and you?'").
- **Homographs** that appear as separate cards on purpose: 일 (one, Sino-Korean / work), 이 (two / this), 눈 (eye / snow),
  배 (stomach / pear / ship), 차 (tea / car). The English side states the meaning used.

## What was and was not checked

- Checked by script: every card, sentence and dialogue line is present; ids are unique; every word in a dialogue has a gloss;
  Korean text contains Hangul and plain romanization; comprehension answers are among their options.
- Not checked: spelling accuracy against a dictionary, naturalness, regional differences, and whether the audio (OpenAI
  `tts-1-hd`) pronounces every word correctly. The audio is machine-generated; on a device without a server voice it falls
  back to the browser's own speech synthesis, which can differ.
