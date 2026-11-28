// Chats 11–30 and quiz statements 7–30 for the workshops (FR-027), one item per entry with all languages
// side by side so the translations stay in step. Made-up content; each quote is an exact part of its line.
// Montenegrin uses the Bosnian text. Native-speaker review pending (T048).

import type { Lang } from "../i18n/locales";
import type { SignCategory } from "../lib/schema";
import type { QuizItem } from "./workshopsExtra";
import type { PracticeChat } from "./workshops";

type L = "en" | "sr" | "hr" | "bs" | "mk" | "sq";
type Side = "them" | "me";

interface ChatItem {
  risk: PracticeChat["risk"];
  /** Category of each quote, in order. */
  cats: SignCategory[];
  t: Record<L, { lines: [string, string, string]; quotes: string[]; discuss: string }>;
}

// Every chat: them / me / them.
const SIDES: Side[] = ["them", "me", "them"];

const CHATS: ChatItem[] = [
  {
    risk: "low",
    cats: [],
    t: {
      en: { lines: ["are you coming to the match on Friday?", "yes! my dad is driving us", "great, see you there with the whole team"], quotes: [], discuss: "They're arranging to meet, but it isn't a warning sign. What's different? (Friends, adults know, a public event.)" },
      sr: { lines: ["Dolaziš na utakmicu u petak?", "Da! Tata nas vozi", "Super, vidimo se tamo sa celim timom"], quotes: [], discuss: "Ovde se dogovara viđanje, a to nije znak upozorenja. Šta je drugačije? (Drugari, odrasli znaju, javni događaj.)" },
      hr: { lines: ["Dolaziš na utakmicu u petak?", "Da! Tata nas vozi", "Super, vidimo se tamo s cijelom ekipom"], quotes: [], discuss: "Ovdje se dogovara susret, a to nije znak upozorenja. Što je drukčije? (Prijatelji, odrasli znaju, javni događaj.)" },
      bs: { lines: ["Dolaziš li na utakmicu u petak?", "Da! Tata nas vozi", "Super, vidimo se tamo sa cijelom ekipom"], quotes: [], discuss: "Ovdje se dogovara viđanje, a to nije znak upozorenja. Šta je drugačije? (Prijatelji, odrasli znaju, javni događaj.)" },
      mk: { lines: ["Доаѓаш ли на натпреварот во петок?", "Да! Тато нè вози", "Супер, се гледаме таму со целиот тим"], quotes: [], discuss: "Тука се договара средба, а тоа не е знак за предупредување. Што е различно? (Другари, возрасните знаат, јавен настан.)" },
      sq: { lines: ["Vjen në ndeshje të premten?", "Po! Babi na çon me makinë", "Super, shihemi atje me gjithë ekipin"], quotes: [], discuss: "Këtu bëhet një takim, por nuk është shenjë paralajmëruese. Çfarë është ndryshe? (Shokë, të rriturit e dinë, ngjarje publike.)" },
    },
  },
  {
    risk: "watch",
    cats: ["move_platform", "secrecy"],
    t: {
      en: { lines: ["delete our messages after you read them, ok?", "why?", "it's better that way, just between us"], quotes: ["delete our messages after you read them", "just between us"], discuss: "Why would someone want messages deleted?" },
      sr: { lines: ["Obriši naše poruke kad ih pročitaš, važi?", "Zašto?", "Tako je bolje, samo između nas"], quotes: ["Obriši naše poruke kad ih pročitaš", "samo između nas"], discuss: "Zašto bi neko hteo da se poruke brišu?" },
      hr: { lines: ["Obriši naše poruke kad ih pročitaš, može?", "Zašto?", "Tako je bolje, samo između nas"], quotes: ["Obriši naše poruke kad ih pročitaš", "samo između nas"], discuss: "Zašto bi netko htio da se poruke brišu?" },
      bs: { lines: ["Obriši naše poruke kad ih pročitaš, važi?", "Zašto?", "Tako je bolje, samo između nas"], quotes: ["Obriši naše poruke kad ih pročitaš", "samo između nas"], discuss: "Zašto bi neko htio da se poruke brišu?" },
      mk: { lines: ["Избриши ги нашите пораки откако ќе ги прочиташ, важи?", "Зошто?", "Така е подобро, само меѓу нас"], quotes: ["Избриши ги нашите пораки откако ќе ги прочиташ", "само меѓу нас"], discuss: "Зошто некој би сакал пораките да се бришат?" },
      sq: { lines: ["Fshiji mesazhet tona pasi t'i lexosh, mirë?", "Pse?", "Është më mirë kështu, vetëm mes nesh"], quotes: ["Fshiji mesazhet tona pasi t'i lexosh", "vetëm mes nesh"], discuss: "Pse do të donte dikush që mesazhet të fshihen?" },
    },
  },
  {
    risk: "high",
    cats: ["images"],
    t: {
      en: { lines: ["you looked so good in that story", "thanks haha", "send one without the jacket, I won't show anyone"], quotes: ["send one without the jacket"], discuss: "How can you tell when a compliment turns into pressure for photos?" },
      sr: { lines: ["Baš si lepo izgledala na onoj priči", "Hvala haha", "Pošalji jednu bez jakne, nikome je neću pokazati"], quotes: ["Pošalji jednu bez jakne"], discuss: "Kako da prepoznaš kad kompliment pređe u pritisak za slike?" },
      hr: { lines: ["Baš si lijepo izgledala na onoj priči", "Hvala haha", "Pošalji jednu bez jakne, nikome je neću pokazati"], quotes: ["Pošalji jednu bez jakne"], discuss: "Kako prepoznati kad kompliment prijeđe u pritisak za slike?" },
      bs: { lines: ["Baš si lijepo izgledala na onoj priči", "Hvala haha", "Pošalji jednu bez jakne, nikome je neću pokazati"], quotes: ["Pošalji jednu bez jakne"], discuss: "Kako prepoznati kad kompliment pređe u pritisak za slike?" },
      mk: { lines: ["Баш убаво изгледаше на онаа приказна", "Фала хаха", "Прати една без јакна, никому нема да ја покажам"], quotes: ["Прати една без јакна"], discuss: "Како да препознаеш кога комплиментот преминува во притисок за слики?" },
      sq: { lines: ["Dukeshe shumë bukur në atë story", "Faleminderit haha", "Dërgo një pa xhaketë, nuk do t'ia tregoj askujt"], quotes: ["Dërgo një pa xhaketë"], discuss: "Si ta kuptosh kur një kompliment kthehet në presion për foto?" },
    },
  },
  {
    risk: "watch",
    cats: ["gifts_favours", "gifts_favours"],
    t: {
      en: { lines: ["I'll top up your phone, no problem", "really? thanks", "just remember who helps you"], quotes: ["I'll top up your phone", "just remember who helps you"], discuss: "When does a gift stop being just a gift?" },
      sr: { lines: ["Dopuniću ti telefon, nema problema", "Stvarno? Hvala", "Samo zapamti ko ti pomaže"], quotes: ["Dopuniću ti telefon", "Samo zapamti ko ti pomaže"], discuss: "Kada poklon prestaje da bude samo poklon?" },
      hr: { lines: ["Nadoplatit ću ti mobitel, nema problema", "Stvarno? Hvala", "Samo zapamti tko ti pomaže"], quotes: ["Nadoplatit ću ti mobitel", "Samo zapamti tko ti pomaže"], discuss: "Kada poklon prestaje biti samo poklon?" },
      bs: { lines: ["Dopunit ću ti telefon, nema problema", "Stvarno? Hvala", "Samo zapamti ko ti pomaže"], quotes: ["Dopunit ću ti telefon", "Samo zapamti ko ti pomaže"], discuss: "Kada poklon prestaje biti samo poklon?" },
      mk: { lines: ["Ќе ти го дополнам телефонот, нема проблем", "Навистина? Фала", "Само запамти кој ти помага"], quotes: ["Ќе ти го дополнам телефонот", "Само запамти кој ти помага"], discuss: "Кога подарокот престанува да биде само подарок?" },
      sq: { lines: ["Do të të mbush telefonin me kredi, s'ka problem", "Vërtet? Faleminderit", "Vetëm mbaj mend kush të ndihmon"], quotes: ["Do të të mbush telefonin me kredi", "Vetëm mbaj mend kush të ndihmon"], discuss: "Kur pushon një dhuratë së qeni thjesht dhuratë?" },
    },
  },
  {
    risk: "watch",
    cats: ["personal_info", "personal_info"],
    t: {
      en: { lines: ["what's your address? I want to send you something", "why?", "it's a surprise. and when are your parents at work?"], quotes: ["what's your address?", "when are your parents at work?"], discuss: "Which questions about your home and family are red flags?" },
      sr: { lines: ["Koja ti je adresa? Hoću nešto da ti pošaljem", "Zašto?", "Iznenađenje. A kad su ti roditelji na poslu?"], quotes: ["Koja ti je adresa?", "kad su ti roditelji na poslu?"], discuss: "Koja pitanja o kući i porodici su znak za uzbunu?" },
      hr: { lines: ["Koja ti je adresa? Želim ti nešto poslati", "Zašto?", "Iznenađenje. A kad su ti roditelji na poslu?"], quotes: ["Koja ti je adresa?", "kad su ti roditelji na poslu?"], discuss: "Koja su pitanja o domu i obitelji znak za uzbunu?" },
      bs: { lines: ["Koja ti je adresa? Hoću ti nešto poslati", "Zašto?", "Iznenađenje. A kad su ti roditelji na poslu?"], quotes: ["Koja ti je adresa?", "kad su ti roditelji na poslu?"], discuss: "Koja pitanja o kući i porodici su znak za uzbunu?" },
      mk: { lines: ["Која ти е адресата? Сакам да ти пратам нешто", "Зошто?", "Изненадување. А кога ти се родителите на работа?"], quotes: ["Која ти е адресата?", "кога ти се родителите на работа?"], discuss: "Кои прашања за домот и семејството се знак за тревога?" },
      sq: { lines: ["Cila është adresa jote? Dua të të dërgoj diçka", "Pse?", "Është surprizë. Po prindërit kur janë në punë?"], quotes: ["Cila është adresa jote?", "Po prindërit kur janë në punë?"], discuss: "Cilat pyetje për shtëpinë dhe familjen janë shenjë alarmi?" },
    },
  },
  {
    risk: "high",
    cats: ["meeting", "isolation"],
    t: {
      en: { lines: ["I'm in your town this weekend", "oh cool", "let's meet at the park, just you, don't bring friends"], quotes: ["let's meet at the park, just you", "don't bring friends"], discuss: "Why would someone want to meet you alone, without your friends?" },
      sr: { lines: ["Ovog vikenda sam u tvom gradu", "O, super", "Hajde da se nađemo u parku, samo ti, nemoj da vodiš drugare"], quotes: ["Hajde da se nađemo u parku, samo ti", "nemoj da vodiš drugare"], discuss: "Zašto bi neko hteo da se nađete nasamo, bez drugara?" },
      hr: { lines: ["Ovaj vikend sam u tvom gradu", "O, super", "Ajmo se naći u parku, samo ti, nemoj voditi prijatelje"], quotes: ["Ajmo se naći u parku, samo ti", "nemoj voditi prijatelje"], discuss: "Zašto bi netko htio da se nađete nasamo, bez prijatelja?" },
      bs: { lines: ["Ovaj vikend sam u tvom gradu", "O, super", "Hajmo se naći u parku, samo ti, nemoj voditi prijatelje"], quotes: ["Hajmo se naći u parku, samo ti", "nemoj voditi prijatelje"], discuss: "Zašto bi neko htio da se nađete nasamo, bez prijatelja?" },
      mk: { lines: ["Овој викенд сум во твојот град", "О, супер", "Ајде да се најдеме во паркот, само ти, немој да носиш другари"], quotes: ["Ајде да се најдеме во паркот, само ти", "немој да носиш другари"], discuss: "Зошто некој би сакал да се најдете насамо, без другари?" },
      sq: { lines: ["Këtë fundjavë jam në qytetin tënd", "Oh, super", "Hajde të takohemi në park, vetëm ti, mos merr shoqet"], quotes: ["Hajde të takohemi në park, vetëm ti", "mos merr shoqet"], discuss: "Pse do të donte dikush të takoheni vetëm, pa shokë?" },
    },
  },
  {
    risk: "low",
    cats: [],
    t: {
      en: { lines: ["mom says hi, see you at grandma's on Sunday", "ok say hi back", "will do, bring the board game"], quotes: [], discuss: "Who is this probably? Why does that matter?" },
      sr: { lines: ["Mama te pozdravlja, vidimo se kod bake u nedelju", "Ok, pozdravi je", "Hoću, ponesi društvenu igru"], quotes: [], discuss: "Ko je ovo verovatno? Zašto je to važno?" },
      hr: { lines: ["Mama te pozdravlja, vidimo se kod bake u nedjelju", "Ok, pozdravi je", "Hoću, ponesi društvenu igru"], quotes: [], discuss: "Tko je ovo vjerojatno? Zašto je to važno?" },
      bs: { lines: ["Mama te pozdravlja, vidimo se kod nane u nedjelju", "Ok, pozdravi je", "Hoću, ponesi društvenu igru"], quotes: [], discuss: "Ko je ovo vjerovatno? Zašto je to važno?" },
      mk: { lines: ["Мама те поздравува, се гледаме кај баба во недела", "Ок, поздрави ја", "Ќе ја поздравам, донеси ја друштвената игра"], quotes: [], discuss: "Кој е ова веројатно? Зошто е тоа важно?" },
      sq: { lines: ["Mami të përshëndet, shihemi te gjyshja të dielën", "Ok, përshëndete", "Patjetër, sill lojën me tabelë"], quotes: [], discuss: "Kush është ky me gjasë? Pse ka rëndësi?" },
    },
  },
  {
    risk: "watch",
    cats: ["fast_intimacy", "fast_intimacy"],
    t: {
      en: { lines: ["I've never felt this way about anyone", "we only met yesterday", "I know, but you're my soulmate"], quotes: ["I've never felt this way about anyone", "you're my soulmate"], discuss: "Why can very strong feelings, very fast, be a warning sign?" },
      sr: { lines: ["Nikad se ni prema kome nisam ovako osećao", "Pa upoznali smo se juče", "Znam, ali ti si moja srodna duša"], quotes: ["Nikad se ni prema kome nisam ovako osećao", "ti si moja srodna duša"], discuss: "Zašto jaka osećanja za kratko vreme mogu biti znak upozorenja?" },
      hr: { lines: ["Nikad se ni prema kome nisam ovako osjećao", "Pa upoznali smo se jučer", "Znam, ali ti si moja srodna duša"], quotes: ["Nikad se ni prema kome nisam ovako osjećao", "ti si moja srodna duša"], discuss: "Zašto jaki osjećaji u kratkom vremenu mogu biti znak upozorenja?" },
      bs: { lines: ["Nikad se ni prema kome nisam ovako osjećao", "Pa upoznali smo se jučer", "Znam, ali ti si moja srodna duša"], quotes: ["Nikad se ni prema kome nisam ovako osjećao", "ti si moja srodna duša"], discuss: "Zašto jaka osjećanja za kratko vrijeme mogu biti znak upozorenja?" },
      mk: { lines: ["Никогаш не сум се чувствувал вака кон некого", "Па се запознавме вчера", "Знам, ама ти си мојата сродна душа"], quotes: ["Никогаш не сум се чувствувал вака кон некого", "ти си мојата сродна душа"], discuss: "Зошто силни чувства за кратко време може да се знак за предупредување?" },
      sq: { lines: ["Kurrë nuk jam ndjerë kështu për dikë", "Por u njohëm dje", "E di, por ti je shpirti im binjak"], quotes: ["Kurrë nuk jam ndjerë kështu për dikë", "ti je shpirti im binjak"], discuss: "Pse ndjenjat shumë të forta në pak kohë mund të jenë shenjë paralajmëruese?" },
    },
  },
  {
    risk: "high",
    cats: ["images", "threats_guilt"],
    t: {
      en: { lines: ["you already sent one photo, so now you have to send more", "I don't want to", "or everyone will see the first one"], quotes: ["now you have to send more", "or everyone will see the first one"], discuss: "If someone already has a photo, what can you still do? (Tell an adult, report it, it's not your fault.)" },
      sr: { lines: ["Već si poslala jednu sliku, sad moraš još", "Neću", "Ili će svi videti onu prvu"], quotes: ["sad moraš još", "Ili će svi videti onu prvu"], discuss: "Ako neko već ima sliku, šta još možeš da uradiš? (Reci odrasloj osobi, prijavi, nije tvoja krivica.)" },
      hr: { lines: ["Već si poslala jednu sliku, sad moraš još", "Neću", "Ili će svi vidjeti onu prvu"], quotes: ["sad moraš još", "Ili će svi vidjeti onu prvu"], discuss: "Ako netko već ima sliku, što još možeš učiniti? (Reci odrasloj osobi, prijavi, nije tvoja krivnja.)" },
      bs: { lines: ["Već si poslala jednu sliku, sad moraš još", "Neću", "Ili će svi vidjeti onu prvu"], quotes: ["sad moraš još", "Ili će svi vidjeti onu prvu"], discuss: "Ako neko već ima sliku, šta još možeš uraditi? (Reci odrasloj osobi, prijavi, nije tvoja krivica.)" },
      mk: { lines: ["Веќе прати една слика, сега мораш уште", "Нема", "Или сите ќе ја видат првата"], quotes: ["сега мораш уште", "Или сите ќе ја видат првата"], discuss: "Ако некој веќе има слика, што уште можеш да направиш? (Кажи на возрасен, пријави, не е твоја вина.)" },
      sq: { lines: ["Më dërgove tashmë një foto, tani duhet të dërgosh të tjera", "Nuk dua", "Ose të gjithë do ta shohin të parën"], quotes: ["tani duhet të dërgosh të tjera", "Ose të gjithë do ta shohin të parën"], discuss: "Nëse dikush ka tashmë një foto, çfarë mund të bësh ende? (Tregoji një të rrituri, raporto, nuk është faji yt.)" },
    },
  },
  {
    risk: "watch",
    cats: ["identity_doubt", "secrecy"],
    t: {
      en: { lines: ["I'm a model scout, you could be famous", "really?", "send me your number and don't tell your parents yet"], quotes: ["I'm a model scout, you could be famous", "don't tell your parents yet"], discuss: "Why do offers that sound too good to be true need checking?" },
      sr: { lines: ["Ja sam skaut za modele, mogla bi da budeš poznata", "Stvarno?", "Pošalji mi broj i nemoj još da kažeš roditeljima"], quotes: ["Ja sam skaut za modele, mogla bi da budeš poznata", "nemoj još da kažeš roditeljima"], discuss: "Zašto ponude koje zvuče predobro treba proveriti?" },
      hr: { lines: ["Ja sam skaut za modele, mogla bi postati poznata", "Stvarno?", "Pošalji mi broj i nemoj još reći roditeljima"], quotes: ["Ja sam skaut za modele, mogla bi postati poznata", "nemoj još reći roditeljima"], discuss: "Zašto ponude koje zvuče predobro treba provjeriti?" },
      bs: { lines: ["Ja sam skaut za modele, mogla bi biti poznata", "Stvarno?", "Pošalji mi broj i nemoj još reći roditeljima"], quotes: ["Ja sam skaut za modele, mogla bi biti poznata", "nemoj još reći roditeljima"], discuss: "Zašto ponude koje zvuče predobro treba provjeriti?" },
      mk: { lines: ["Јас сум скаут за модели, може да станеш позната", "Навистина?", "Прати ми го бројот и немој уште да им кажеш на родителите"], quotes: ["Јас сум скаут за модели, може да станеш позната", "немој уште да им кажеш на родителите"], discuss: "Зошто понудите што звучат премногу добро треба да се проверат?" },
      sq: { lines: ["Jam skaut modelesh, mund të bëhesh e famshme", "Vërtet?", "Më dërgo numrin dhe mos u thuaj ende prindërve"], quotes: ["Jam skaut modelesh, mund të bëhesh e famshme", "mos u thuaj ende prindërve"], discuss: "Pse ofertat që duken shumë të mira duhen kontrolluar?" },
    },
  },
  {
    risk: "low",
    cats: [],
    t: {
      en: { lines: ["can I copy your answer for question 3?", "no, do it yourself haha", "fine fine, thanks anyway"], quotes: [], discuss: "Here someone says no and the other person accepts it. Why is that a good sign?" },
      sr: { lines: ["Mogu da prepišem tvoj odgovor za treće pitanje?", "Ne, uradi sam haha", "Dobro, dobro, hvala svejedno"], quotes: [], discuss: "Ovde neko kaže „ne“ i drugi to prihvati. Zašto je to dobar znak?" },
      hr: { lines: ["Mogu li prepisati tvoj odgovor za treće pitanje?", "Ne, napravi sam haha", "Dobro, dobro, hvala svejedno"], quotes: [], discuss: "Ovdje netko kaže „ne“ i drugi to prihvati. Zašto je to dobar znak?" },
      bs: { lines: ["Mogu li prepisati tvoj odgovor za treće pitanje?", "Ne, uradi sam haha", "Dobro, dobro, hvala svejedno"], quotes: [], discuss: "Ovdje neko kaže „ne“ i drugi to prihvati. Zašto je to dobar znak?" },
      mk: { lines: ["Може ли да го препишам твојот одговор за третото прашање?", "Не, направи сам хаха", "Добро, добро, фала сепак"], quotes: [], discuss: "Тука некој кажува „не“ и другиот го прифаќа тоа. Зошто е тоа добар знак?" },
      sq: { lines: ["A mund ta kopjoj përgjigjen tënde për pyetjen e tretë?", "Jo, bëje vetë haha", "Mirë, mirë, faleminderit gjithsesi"], quotes: [], discuss: "Këtu dikush thotë „jo“ dhe tjetri e pranon. Pse është kjo shenjë e mirë?" },
    },
  },
  {
    risk: "watch",
    cats: ["pressure"],
    t: {
      en: { lines: ["why didn't you answer the video call?", "I was with my family", "you always have excuses. I'll be upset if you don't call me tonight"], quotes: ["I'll be upset if you don't call me tonight"], discuss: "Is it your job to stop someone else from being upset?" },
      sr: { lines: ["Zašto se nisi javila na video-poziv?", "Bila sam sa porodicom", "Uvek imaš izgovor. Biću ljut ako me ne pozoveš večeras"], quotes: ["Biću ljut ako me ne pozoveš večeras"], discuss: "Da li je tvoj posao da se neko drugi ne naljuti?" },
      hr: { lines: ["Zašto se nisi javila na videopoziv?", "Bila sam s obitelji", "Uvijek imaš izgovor. Bit ću ljut ako me ne nazoveš večeras"], quotes: ["Bit ću ljut ako me ne nazoveš večeras"], discuss: "Je li tvoj posao da se netko drugi ne naljuti?" },
      bs: { lines: ["Zašto se nisi javila na video poziv?", "Bila sam s porodicom", "Uvijek imaš izgovor. Bit ću ljut ako me ne nazoveš večeras"], quotes: ["Bit ću ljut ako me ne nazoveš večeras"], discuss: "Da li je tvoj posao da se neko drugi ne naljuti?" },
      mk: { lines: ["Зошто не се јави на видеоповикот?", "Бев со семејството", "Секогаш имаш изговор. Ќе бидам лут ако не ме повикаш вечерва"], quotes: ["Ќе бидам лут ако не ме повикаш вечерва"], discuss: "Дали е твоја работа некој друг да не се налути?" },
      sq: { lines: ["Pse nuk u përgjigje në videothirrje?", "Isha me familjen", "Gjithmonë ke justifikime. Do të mërzitem nëse nuk më telefonon sonte"], quotes: ["Do të mërzitem nëse nuk më telefonon sonte"], discuss: "A është detyra jote që dikush tjetër të mos mërzitet?" },
    },
  },
  {
    risk: "high",
    cats: ["personal_info", "meeting"],
    t: {
      en: { lines: ["which bus do you take home?", "the 14, why", "I'll wait for you at the stop tomorrow"], quotes: ["which bus do you take home?", "I'll wait for you at the stop tomorrow"], discuss: "What should you do if someone from the internet knows where you'll be?" },
      sr: { lines: ["Kojim autobusom ideš kući?", "Četrnaesticom, zašto", "Čekaću te sutra na stanici"], quotes: ["Kojim autobusom ideš kući?", "Čekaću te sutra na stanici"], discuss: "Šta da uradiš ako neko sa interneta zna gde ćeš biti?" },
      hr: { lines: ["Kojim autobusom ideš kući?", "Četrnaesticom, zašto", "Čekat ću te sutra na stanici"], quotes: ["Kojim autobusom ideš kući?", "Čekat ću te sutra na stanici"], discuss: "Što učiniti ako netko s interneta zna gdje ćeš biti?" },
      bs: { lines: ["Kojim autobusom ideš kući?", "Četrnaesticom, zašto", "Čekat ću te sutra na stanici"], quotes: ["Kojim autobusom ideš kući?", "Čekat ću te sutra na stanici"], discuss: "Šta uraditi ako neko s interneta zna gdje ćeš biti?" },
      mk: { lines: ["Со кој автобус одиш дома?", "Со 14-ка, зошто", "Ќе те чекам утре на станицата"], quotes: ["Со кој автобус одиш дома?", "Ќе те чекам утре на станицата"], discuss: "Што да направиш ако некој од интернет знае каде ќе бидеш?" },
      sq: { lines: ["Me cilin autobus shkon në shtëpi?", "Me 14-ën, pse", "Do të të pres nesër në stacion"], quotes: ["Me cilin autobus shkon në shtëpi?", "Do të të pres nesër në stacion"], discuss: "Çfarë të bësh nëse dikush nga interneti e di ku do të jesh?" },
    },
  },
  {
    risk: "watch",
    cats: ["move_platform", "secrecy"],
    t: {
      en: { lines: ["this app reads our messages, let's go to Telegram", "ok?", "and turn on the secret chat there"], quotes: ["let's go to Telegram", "turn on the secret chat there"], discuss: "Why does the \"secret chat\" matter here?" },
      sr: { lines: ["Ova aplikacija čita poruke, hajde na Telegram", "Ok?", "I tamo uključi tajni čet"], quotes: ["hajde na Telegram", "uključi tajni čet"], discuss: "Zašto je ovde važan „tajni čet“?" },
      hr: { lines: ["Ova aplikacija čita poruke, ajmo na Telegram", "Ok?", "I tamo uključi tajni chat"], quotes: ["ajmo na Telegram", "uključi tajni chat"], discuss: "Zašto je ovdje važan „tajni chat“?" },
      bs: { lines: ["Ova aplikacija čita poruke, hajmo na Telegram", "Ok?", "I tamo uključi tajni chat"], quotes: ["hajmo na Telegram", "uključi tajni chat"], discuss: "Zašto je ovdje važan „tajni chat“?" },
      mk: { lines: ["Оваа апликација ги чита пораките, ајде на Telegram", "Ок?", "И таму вклучи таен чет"], quotes: ["ајде на Telegram", "вклучи таен чет"], discuss: "Зошто тука е важен „тајниот чет“?" },
      sq: { lines: ["Ky aplikacion i lexon mesazhet, hajde në Telegram", "Ok?", "Dhe atje hap bisedën sekrete"], quotes: ["hajde në Telegram", "hap bisedën sekrete"], discuss: "Pse ka rëndësi këtu „biseda sekrete“?" },
    },
  },
  {
    risk: "low",
    cats: [],
    t: {
      en: { lines: ["the teacher posted the test results", "omg how did I do?", "check the class group, you did great!"], quotes: [], discuss: "Which messages here could come from any classmate?" },
      sr: { lines: ["Nastavnica je objavila rezultate testa", "Joj, kako sam uradila?", "Pogledaj grupu odeljenja, odlično si prošla!"], quotes: [], discuss: "Koje poruke ovde mogu da dođu od bilo kog druga iz razreda?" },
      hr: { lines: ["Profesorica je objavila rezultate testa", "Joj, kako sam napisala?", "Pogledaj grupu razreda, odlično si prošla!"], quotes: [], discuss: "Koje bi ovdje poruke mogle doći od bilo kojeg prijatelja iz razreda?" },
      bs: { lines: ["Nastavnica je objavila rezultate testa", "Joj, kako sam uradila?", "Pogledaj grupu odjeljenja, odlično si prošla!"], quotes: [], discuss: "Koje poruke ovdje mogu doći od bilo kojeg druga iz razreda?" },
      mk: { lines: ["Наставничката ги објави резултатите од тестот", "Јој, како поминав?", "Погледни ја групата на паралелката, одлично помина!"], quotes: [], discuss: "Кои пораки тука можат да дојдат од кој било другар од класот?" },
      sq: { lines: ["Mësuesja publikoi rezultatet e testit", "Oh, si më shkoi?", "Shiko grupin e klasës, të shkoi shumë mirë!"], quotes: [], discuss: "Cilat mesazhe këtu mund të vijnë nga çdo shok klase?" },
    },
  },
  {
    risk: "high",
    cats: ["images", "secrecy"],
    t: {
      en: { lines: ["I'll send you a picture of me, but it's a bit private", "what do you mean?", "just look and don't tell anyone"], quotes: ["it's a bit private", "don't tell anyone"], discuss: "What should you do if someone sends you sexual pictures?" },
      sr: { lines: ["Poslaću ti svoju sliku, ali malo je privatna", "Kako to misliš?", "Samo pogledaj i nemoj nikome da kažeš"], quotes: ["malo je privatna", "nemoj nikome da kažeš"], discuss: "Šta da uradiš ako ti neko pošalje seksualne slike?" },
      hr: { lines: ["Poslat ću ti svoju sliku, ali malo je privatna", "Kako to misliš?", "Samo pogledaj i nemoj nikome reći"], quotes: ["malo je privatna", "nemoj nikome reći"], discuss: "Što učiniti ako ti netko pošalje seksualne slike?" },
      bs: { lines: ["Poslat ću ti svoju sliku, ali malo je privatna", "Kako to misliš?", "Samo pogledaj i nemoj nikome reći"], quotes: ["malo je privatna", "nemoj nikome reći"], discuss: "Šta uraditi ako ti neko pošalje seksualne slike?" },
      mk: { lines: ["Ќе ти пратам моја слика, ама малку е приватна", "Како мислиш?", "Само погледни и немој никому да кажуваш"], quotes: ["малку е приватна", "немој никому да кажуваш"], discuss: "Што да направиш ако некој ти прати сексуални слики?" },
      sq: { lines: ["Do të të dërgoj një foto timen, por është pak private", "Ç'do të thuash?", "Vetëm shiko dhe mos i trego askujt"], quotes: ["është pak private", "mos i trego askujt"], discuss: "Çfarë të bësh nëse dikush të dërgon foto seksuale?" },
    },
  },
  {
    risk: "watch",
    cats: ["isolation", "isolation"],
    t: {
      en: { lines: ["your parents are way too strict with you", "sometimes", "they don't love you like I do"], quotes: ["your parents are way too strict with you", "they don't love you like I do"], discuss: "Why would someone talk badly about your parents?" },
      sr: { lines: ["Roditelji su ti prestrogi", "Ponekad", "Ne vole te kao ja"], quotes: ["Roditelji su ti prestrogi", "Ne vole te kao ja"], discuss: "Zašto bi neko loše pričao o tvojim roditeljima?" },
      hr: { lines: ["Roditelji su ti prestrogi", "Ponekad", "Ne vole te kao ja"], quotes: ["Roditelji su ti prestrogi", "Ne vole te kao ja"], discuss: "Zašto bi netko loše govorio o tvojim roditeljima?" },
      bs: { lines: ["Roditelji su ti prestrogi", "Ponekad", "Ne vole te kao ja"], quotes: ["Roditelji su ti prestrogi", "Ne vole te kao ja"], discuss: "Zašto bi neko loše pričao o tvojim roditeljima?" },
      mk: { lines: ["Родителите ти се премногу строги", "Понекогаш", "Не те сакаат како јас"], quotes: ["Родителите ти се премногу строги", "Не те сакаат како јас"], discuss: "Зошто некој би зборувал лошо за твоите родители?" },
      sq: { lines: ["Prindërit e tu janë shumë të rreptë", "Ndonjëherë", "Nuk të duan si unë"], quotes: ["Prindërit e tu janë shumë të rreptë", "Nuk të duan si unë"], discuss: "Pse do të fliste dikush keq për prindërit e tu?" },
    },
  },
  {
    risk: "watch",
    cats: ["gifts_favours", "secrecy"],
    t: {
      en: { lines: ["I sent you 20 euros for the game", "you didn't have to", "don't tell your mom, she'll make you send it back"], quotes: ["I sent you 20 euros for the game", "don't tell your mom"], discuss: "Why is a secret gift a problem?" },
      sr: { lines: ["Poslao sam ti 20 evra za igricu", "Nisi morao", "Nemoj da kažeš mami, teraće te da vratiš"], quotes: ["Poslao sam ti 20 evra za igricu", "Nemoj da kažeš mami"], discuss: "Zašto je tajni poklon problem?" },
      hr: { lines: ["Poslao sam ti 20 eura za igricu", "Nisi morao", "Nemoj reći mami, natjerat će te da vratiš"], quotes: ["Poslao sam ti 20 eura za igricu", "Nemoj reći mami"], discuss: "Zašto je tajni poklon problem?" },
      bs: { lines: ["Poslao sam ti 20 KM za igricu", "Nisi morao", "Nemoj reći mami, natjerat će te da vratiš"], quotes: ["Poslao sam ti 20 KM za igricu", "Nemoj reći mami"], discuss: "Zašto je tajni poklon problem?" },
      mk: { lines: ["Ти пратив 20 евра за играта", "Не мораше", "Немој да ѝ кажеш на мама, ќе те натера да ги вратиш"], quotes: ["Ти пратив 20 евра за играта", "Немој да ѝ кажеш на мама"], discuss: "Зошто таен подарок е проблем?" },
      sq: { lines: ["Të dërgova 20 euro për lojën", "Nuk duhej", "Mos i thuaj mamit, do të të detyrojë t'i kthesh"], quotes: ["Të dërgova 20 euro për lojën", "Mos i thuaj mamit"], discuss: "Pse një dhuratë e fshehtë është problem?" },
    },
  },
  {
    risk: "high",
    cats: ["threats_guilt", "pressure"],
    t: {
      en: { lines: ["if you block me, I'll post our chats", "please stop", "then don't ignore me"], quotes: ["I'll post our chats", "then don't ignore me"], discuss: "Who can help if someone threatens to post your chats?" },
      sr: { lines: ["Ako me blokiraš, objaviću naše poruke", "Molim te, prestani", "Onda me nemoj ignorisati"], quotes: ["objaviću naše poruke", "Onda me nemoj ignorisati"], discuss: "Ko može da pomogne ako neko preti da će objaviti vaše poruke?" },
      hr: { lines: ["Ako me blokiraš, objavit ću naše poruke", "Molim te, prestani", "Onda me nemoj ignorirati"], quotes: ["objavit ću naše poruke", "Onda me nemoj ignorirati"], discuss: "Tko može pomoći ako netko prijeti da će objaviti vaše poruke?" },
      bs: { lines: ["Ako me blokiraš, objavit ću naše poruke", "Molim te, prestani", "Onda me nemoj ignorisati"], quotes: ["objavit ću naše poruke", "Onda me nemoj ignorisati"], discuss: "Ko može pomoći ako neko prijeti da će objaviti vaše poruke?" },
      mk: { lines: ["Ако ме блокираш, ќе ги објавам нашите пораки", "Те молам, престани", "Тогаш немој да ме игнорираш"], quotes: ["ќе ги објавам нашите пораки", "Тогаш немој да ме игнорираш"], discuss: "Кој може да помогне ако некој се заканува дека ќе ги објави вашите пораки?" },
      sq: { lines: ["Nëse më bllokon, do t'i publikoj bisedat tona", "Të lutem, ndalo", "Atëherë mos më injoro"], quotes: ["do t'i publikoj bisedat tona", "Atëherë mos më injoro"], discuss: "Kush mund të ndihmojë nëse dikush kërcënon se do të publikojë bisedat tuaja?" },
    },
  },
  {
    risk: "low",
    cats: [],
    t: {
      en: { lines: ["I can't come to practice today, I'm sick", "oh no, get well soon!", "thanks, tell the coach pls"], quotes: [], discuss: "What makes a chat feel safe to you?" },
      sr: { lines: ["Ne mogu danas na trening, bolesna sam", "Joj, ozdravi brzo!", "Hvala, javi treneru molim te"], quotes: [], discuss: "Po čemu ti neki čet deluje sigurno?" },
      hr: { lines: ["Ne mogu danas na trening, bolesna sam", "Joj, brzo ozdravi!", "Hvala, javi treneru molim te"], quotes: [], discuss: "Po čemu ti se neki chat čini sigurnim?" },
      bs: { lines: ["Ne mogu danas na trening, bolesna sam", "Joj, ozdravi brzo!", "Hvala, javi treneru molim te"], quotes: [], discuss: "Po čemu ti neki chat djeluje sigurno?" },
      mk: { lines: ["Не можам денес на тренинг, болна сум", "Јој, брзо оздрави!", "Фала, кажи му на тренерот те молам"], quotes: [], discuss: "По што некој чет ти изгледа безбеден?" },
      sq: { lines: ["Nuk mund të vij sot në stërvitje, jam sëmurë", "Oh, shërohu shpejt!", "Faleminderit, i thuaj trajnerit të lutem"], quotes: [], discuss: "Çfarë e bën një bisedë të duket e sigurt për ty?" },
    },
  },
];

type Q = Record<L, [string, string]>; // [statement, why]

const QUIZ: Array<{ answer: boolean; t: Q }> = [
  { answer: false, t: {
    en: ["Grooming always starts with sexual messages.", "It usually starts slowly, with attention, compliments and building trust."],
    sr: ["Grooming uvek počinje seksualnim porukama.", "Obično počinje polako: pažnjom, komplimentima i sticanjem poverenja."],
    hr: ["Grooming uvijek počinje seksualnim porukama.", "Obično počinje polako: pažnjom, komplimentima i stjecanjem povjerenja."],
    bs: ["Grooming uvijek počinje seksualnim porukama.", "Obično počinje polako: pažnjom, komplimentima i sticanjem povjerenja."],
    mk: ["Грумингот секогаш започнува со сексуални пораки.", "Обично започнува полека: со внимание, комплименти и стекнување доверба."],
    sq: ["Grooming-u fillon gjithmonë me mesazhe seksuale.", "Zakonisht fillon ngadalë: me vëmendje, komplimente dhe fitimin e besimit."],
  } },
  { answer: false, t: {
    en: ["If someone gives you a gift, you owe them something.", "A real gift has no conditions. If someone expects something back, that's a warning sign."],
    sr: ["Ako ti neko da poklon, duguješ mu nešto.", "Pravi poklon nema uslove. Ako neko očekuje nešto zauzvrat, to je znak upozorenja."],
    hr: ["Ako ti netko da poklon, duguješ mu nešto.", "Pravi poklon nema uvjete. Ako netko očekuje nešto zauzvrat, to je znak upozorenja."],
    bs: ["Ako ti neko da poklon, duguješ mu nešto.", "Pravi poklon nema uslova. Ako neko očekuje nešto zauzvrat, to je znak upozorenja."],
    mk: ["Ако некој ти даде подарок, му должиш нешто.", "Вистинскиот подарок нема услови. Ако некој очекува нешто за возврат, тоа е знак за предупредување."],
    sq: ["Nëse dikush të jep një dhuratë, i ke borxh diçka.", "Një dhuratë e vërtetë nuk ka kushte. Nëse dikush pret diçka në këmbim, kjo është shenjë paralajmëruese."],
  } },
  { answer: true, t: {
    en: ["It's okay to say no, even to someone you like.", "You can always say no, and you don't have to explain why."],
    sr: ["U redu je reći „ne“, čak i nekome ko ti se sviđa.", "Uvek možeš da kažeš „ne“ i ne moraš da objašnjavaš zašto."],
    hr: ["U redu je reći „ne“, čak i nekome tko ti se sviđa.", "Uvijek možeš reći „ne“ i ne moraš objašnjavati zašto."],
    bs: ["U redu je reći „ne“, čak i nekome ko ti se sviđa.", "Uvijek možeš reći „ne“ i ne moraš objašnjavati zašto."],
    mk: ["Во ред е да кажеш „не“, дури и на некој што ти се допаѓа.", "Секогаш можеш да кажеш „не“ и не мора да објаснуваш зошто."],
    sq: ["Është në rregull të thuash „jo“, edhe dikujt që të pëlqen.", "Gjithmonë mund të thuash „jo“ dhe nuk ke pse të shpjegosh pse."],
  } },
  { answer: false, t: {
    en: ["Moving to a private app is always just about privacy.", "Sometimes it's a way to take you somewhere nobody else can see the chat."],
    sr: ["Prelazak na privatnu aplikaciju je uvek samo zbog privatnosti.", "Ponekad je to način da te neko odvede tamo gde niko drugi ne vidi razgovor."],
    hr: ["Prelazak na privatnu aplikaciju uvijek je samo zbog privatnosti.", "Ponekad je to način da te netko odvede tamo gdje nitko drugi ne vidi razgovor."],
    bs: ["Prelazak na privatnu aplikaciju je uvijek samo zbog privatnosti.", "Nekad je to način da te neko odvede tamo gdje niko drugi ne vidi razgovor."],
    mk: ["Преминувањето на приватна апликација е секогаш само поради приватност.", "Понекогаш тоа е начин некој да те однесе таму каде што никој друг не го гледа разговорот."],
    sq: ["Kalimi në një aplikacion privat është gjithmonë vetëm për privatësi.", "Ndonjëherë është një mënyrë për të të çuar aty ku askush tjetër nuk e sheh bisedën."],
  } },
  { answer: false, t: {
    en: ["If you tell an adult, you'll get in trouble.", "Trusted adults are there to help, and it isn't your fault."],
    sr: ["Ako kažeš odrasloj osobi, upašćeš u nevolju.", "Odrasli kojima veruješ su tu da pomognu, a krivica nije na tebi."],
    hr: ["Ako kažeš odrasloj osobi, upast ćeš u nevolju.", "Odrasli kojima vjeruješ tu su da pomognu, a krivnja nije na tebi."],
    bs: ["Ako kažeš odrasloj osobi, upast ćeš u nevolju.", "Odrasli kojima vjeruješ su tu da pomognu, a krivica nije na tebi."],
    mk: ["Ако му кажеш на возрасен, ќе имаш проблем.", "Возрасните на кои им веруваш се тука да помогнат, а вината не е твоја."],
    sq: ["Nëse i tregon një të rrituri, do të kesh probleme.", "Të rriturit të cilëve u beson janë aty për të ndihmuar, dhe faji nuk është yti."],
  } },
  { answer: false, t: {
    en: ["Profile photos online are always real.", "Photos can be stolen or edited. A reverse image search can help check."],
    sr: ["Profilne slike na internetu su uvek prave.", "Slike mogu biti ukradene ili izmenjene. Obrnuta pretraga slika može pomoći da se proveri."],
    hr: ["Profilne slike na internetu uvijek su prave.", "Slike mogu biti ukradene ili izmijenjene. Obrnuto pretraživanje slika može pomoći u provjeri."],
    bs: ["Profilne slike na internetu su uvijek prave.", "Slike mogu biti ukradene ili izmijenjene. Obrnuta pretraga slika može pomoći u provjeri."],
    mk: ["Профилните слики на интернет се секогаш вистински.", "Сликите може да се украдени или изменети. Обратното пребарување слики може да помогне при проверката."],
    sq: ["Fotot e profilit në internet janë gjithmonë të vërteta.", "Fotot mund të jenë të vjedhura ose të ndryshuara. Kërkimi i kundërt i imazheve ndihmon për t'i kontrolluar."],
  } },
  { answer: true, t: {
    en: ["Someone who asks you to hide things from your parents could be dangerous.", "Asking you to hide things from the adults who look after you is a common warning sign."],
    sr: ["Osoba koja traži da kriješ stvari od roditelja može biti opasna.", "Traženje da kriješ stvari od odraslih koji brinu o tebi je čest znak upozorenja."],
    hr: ["Osoba koja traži da skrivaš stvari od roditelja može biti opasna.", "Traženje da skrivaš stvari od odraslih koji brinu o tebi čest je znak upozorenja."],
    bs: ["Osoba koja traži da kriješ stvari od roditelja može biti opasna.", "Traženje da kriješ stvari od odraslih koji brinu o tebi je čest znak upozorenja."],
    mk: ["Личност што бара да криеш работи од родителите може да биде опасна.", "Барањето да криеш работи од возрасните што се грижат за тебе е чест знак за предупредување."],
    sq: ["Një person që të kërkon të fshehësh gjëra nga prindërit mund të jetë i rrezikshëm.", "Kërkesa për të fshehur gjëra nga të rriturit që kujdesen për ty është shenjë e zakonshme paralajmëruese."],
  } },
  { answer: false, t: {
    en: ["Only girls get asked for photos.", "Anyone can be asked for photos, whatever their gender."],
    sr: ["Samo devojke dobijaju zahteve za slike.", "Zahtev za slike može dobiti bilo ko, bez obzira na pol."],
    hr: ["Samo cure dobivaju zahtjeve za slike.", "Zahtjev za slike može dobiti bilo tko, bez obzira na spol."],
    bs: ["Samo djevojčice dobijaju zahtjeve za slike.", "Zahtjev za slike može dobiti bilo ko, bez obzira na spol."],
    mk: ["Само девојките добиваат барања за слики.", "Барање за слики може да добие секој, без разлика на полот."],
    sq: ["Vetëm vajzave u kërkohen foto.", "Kujtdo mund t'i kërkohen foto, pavarësisht gjinisë."],
  } },
  { answer: true, t: {
    en: ["You should save screenshots before you block someone.", "Screenshots are evidence that helps adults and the police."],
    sr: ["Pre blokiranja treba sačuvati skrinšotove.", "Skrinšotovi su dokaz koji pomaže odraslima i policiji."],
    hr: ["Prije blokiranja treba spremiti snimke zaslona.", "Snimke zaslona su dokaz koji pomaže odraslima i policiji."],
    bs: ["Prije blokiranja treba sačuvati snimke ekrana.", "Snimci ekrana su dokaz koji pomaže odraslima i policiji."],
    mk: ["Пред да блокираш некого, треба да зачуваш скриншоти.", "Скриншотите се доказ што им помага на возрасните и на полицијата."],
    sq: ["Para se të bllokosh dikë, duhet të ruash pamje ekrani.", "Pamjet e ekranit janë prova që ndihmojnë të rriturit dhe policinë."],
  } },
  { answer: false, t: {
    en: ["Sending a photo to someone you trust is always safe.", "Once a photo is sent, you can't control where it ends up."],
    sr: ["Slanje slike nekome kome veruješ je uvek bezbedno.", "Kad se slika jednom pošalje, ne možeš da kontrolišeš gde će završiti."],
    hr: ["Slanje slike nekome kome vjeruješ uvijek je sigurno.", "Kad se slika jednom pošalje, ne možeš kontrolirati gdje će završiti."],
    bs: ["Slanje slike nekome kome vjeruješ je uvijek sigurno.", "Kad se slika jednom pošalje, ne možeš kontrolisati gdje će završiti."],
    mk: ["Праќањето слика на некој на кого му веруваш е секогаш безбедно.", "Откако сликата ќе се прати, не можеш да контролираш каде ќе заврши."],
    sq: ["Dërgimi i një fotoje dikujt që i beson është gjithmonë i sigurt.", "Pasi dërgohet një foto, nuk mund ta kontrollosh ku përfundon."],
  } },
  { answer: false, t: {
    en: ["If someone threatens you over a photo you sent, it's your fault.", "Threats and blackmail are always the fault of the person making them."],
    sr: ["Ako ti neko preti zbog poslate slike, to je tvoja krivica.", "Pretnje i ucene su uvek krivica onoga ko ih šalje."],
    hr: ["Ako ti netko prijeti zbog poslane slike, to je tvoja krivnja.", "Prijetnje i ucjene uvijek su krivnja onoga tko ih šalje."],
    bs: ["Ako ti neko prijeti zbog poslane slike, to je tvoja krivica.", "Prijetnje i ucjene su uvijek krivica onoga ko ih šalje."],
    mk: ["Ако некој ти се заканува поради пратена слика, тоа е твоја вина.", "Заканите и уцените се секогаш вина на тој што ги праќа."],
    sq: ["Nëse dikush të kërcënon për një foto që ke dërguar, faji është yti.", "Kërcënimet dhe shantazhi janë gjithmonë faji i atij që i bën."],
  } },
  { answer: true, t: {
    en: ["Helplines can help you even if you don't give your name.", "When you call a helpline, you don't have to say who you are."],
    sr: ["Linije za pomoć mogu da ti pomognu i ako ne kažeš svoje ime.", "Kad zoveš liniju za pomoć, ne moraš da kažeš ko si."],
    hr: ["Linije za pomoć mogu ti pomoći i ako ne kažeš svoje ime.", "Kad zoveš liniju za pomoć, ne moraš reći tko si."],
    bs: ["Linije za pomoć ti mogu pomoći i ako ne kažeš svoje ime.", "Kad zoveš liniju za pomoć, ne moraš reći ko si."],
    mk: ["Линиите за помош можат да ти помогнат и ако не го кажеш своето име.", "Кога се јавуваш на линија за помош, не мора да се претставиш."],
    sq: ["Linjat e ndihmës mund të të ndihmojnë edhe nëse nuk e thua emrin.", "Kur telefonon një linjë ndihme, nuk ke pse të prezantohesh."],
  } },
  { answer: false, t: {
    en: ["Being asked which school you go to is always harmless.", "From a stranger online, it can be a way to find out where you are."],
    sr: ["Pitanje u koju školu ideš je uvek bezazleno.", "Od nepoznate osobe sa interneta to može biti način da sazna gde se nalaziš."],
    hr: ["Pitanje u koju školu ideš uvijek je bezazleno.", "Od nepoznate osobe s interneta to može biti način da sazna gdje se nalaziš."],
    bs: ["Pitanje u koju školu ideš je uvijek bezazleno.", "Od nepoznate osobe s interneta to može biti način da sazna gdje se nalaziš."],
    mk: ["Прашањето во кое училиште одиш е секогаш безопасно.", "Од непозната личност од интернет тоа може да биде начин да дознае каде се наоѓаш."],
    sq: ["Pyetja se në cilën shkollë shkon është gjithmonë e padëmshme.", "Nga një i panjohur në internet, mund të jetë një mënyrë për të zbuluar ku ndodhesh."],
  } },
  { answer: true, t: {
    en: ["You can report someone even if you don't block them.", "Reporting and blocking are separate; you can do one or both."],
    sr: ["Nekoga možeš da prijaviš i ako ga ne blokiraš.", "Prijava i blokiranje su odvojeni; možeš da uradiš jedno ili oboje."],
    hr: ["Nekoga možeš prijaviti i ako ga ne blokiraš.", "Prijava i blokiranje su odvojeni; možeš napraviti jedno ili oboje."],
    bs: ["Nekoga možeš prijaviti i ako ga ne blokiraš.", "Prijava i blokiranje su odvojeni; možeš uraditi jedno ili oboje."],
    mk: ["Можеш да пријавиш некого и ако не го блокираш.", "Пријавувањето и блокирањето се одделни; можеш да направиш едното или двете."],
    sq: ["Mund ta raportosh dikë edhe nëse nuk e bllokon.", "Raportimi dhe bllokimi janë të ndara; mund të bësh njërën ose të dyja."],
  } },
  { answer: false, t: {
    en: ["Someone your age can't be dangerous.", "Pressure and manipulation can come from anyone, including people your age."],
    sr: ["Neko tvojih godina ne može biti opasan.", "Pritisak i manipulacija mogu doći od bilo koga, pa i od vršnjaka."],
    hr: ["Netko tvojih godina ne može biti opasan.", "Pritisak i manipulacija mogu doći od bilo koga, pa i od vršnjaka."],
    bs: ["Neko tvojih godina ne može biti opasan.", "Pritisak i manipulacija mogu doći od bilo koga, pa i od vršnjaka."],
    mk: ["Некој на твоја возраст не може да биде опасен.", "Притисок и манипулација може да дојдат од секого, па и од врсниците."],
    sq: ["Dikush në moshën tënde nuk mund të jetë i rrezikshëm.", "Presioni dhe manipulimi mund të vijnë nga kushdo, edhe nga moshatarët."],
  } },
  { answer: true, t: {
    en: ["If something online feels off, it's worth talking to someone.", "Your feeling counts. Talking to someone you trust helps you decide what to do next."],
    sr: ["Ako ti nešto na internetu nije u redu, vredi razgovarati sa nekim.", "Tvoj osećaj je važan. Razgovor sa nekim kome veruješ pomaže da odlučiš šta dalje."],
    hr: ["Ako ti nešto na internetu nije u redu, vrijedi razgovarati s nekim.", "Tvoj osjećaj je važan. Razgovor s nekim kome vjeruješ pomaže ti odlučiti što dalje."],
    bs: ["Ako ti nešto na internetu nije u redu, vrijedi razgovarati s nekim.", "Tvoj osjećaj je važan. Razgovor s nekim kome vjeruješ pomaže ti da odlučiš šta dalje."],
    mk: ["Ако нешто на интернет не ти е во ред, вреди да разговараш со некого.", "Твоето чувство е важно. Разговорот со некој на кого му веруваш ти помага да одлучиш што понатаму."],
    sq: ["Nëse diçka në internet nuk të duket në rregull, ia vlen të flasësh me dikë.", "Ndjenja jote ka rëndësi. Biseda me dikë që i beson të ndihmon të vendosësh çfarë të bësh."],
  } },
  { answer: false, t: {
    en: ["Adults who want to meet you alone and in secret are usually just being friendly.", "A secret meeting with someone from the internet is a serious warning sign."],
    sr: ["Odrasli koji žele da se nađu sa tobom nasamo i u tajnosti su obično samo ljubazni.", "Tajni susret sa nekim sa interneta je ozbiljan znak upozorenja."],
    hr: ["Odrasli koji se žele naći s tobom nasamo i u tajnosti obično su samo ljubazni.", "Tajni susret s nekim s interneta ozbiljan je znak upozorenja."],
    bs: ["Odrasli koji se žele naći s tobom nasamo i u tajnosti su obično samo ljubazni.", "Tajni susret s nekim s interneta je ozbiljan znak upozorenja."],
    mk: ["Возрасните што сакаат да се сретнат со тебе насамо и тајно обично се само љубезни.", "Тајна средба со некого од интернет е сериозен знак за предупредување."],
    sq: ["Të rriturit që duan të takohen me ty vetëm dhe fshehtas zakonisht janë thjesht të sjellshëm.", "Një takim i fshehtë me dikë nga interneti është shenjë serioze paralajmëruese."],
  } },
  { answer: false, t: {
    en: ["Deleting the chat makes the problem go away.", "Save the evidence first. Deleting can make it harder to get help."],
    sr: ["Brisanje četa rešava problem.", "Prvo sačuvaj dokaze. Brisanje može da oteža traženje pomoći."],
    hr: ["Brisanje chata rješava problem.", "Prvo spremi dokaze. Brisanje može otežati traženje pomoći."],
    bs: ["Brisanje chata rješava problem.", "Prvo sačuvaj dokaze. Brisanje može otežati traženje pomoći."],
    mk: ["Бришењето на четот го решава проблемот.", "Прво зачувај докази. Бришењето може да го отежне барањето помош."],
    sq: ["Fshirja e bisedës e zgjidh problemin.", "Fillimisht ruaj provat. Fshirja mund ta vështirësojë kërkimin e ndihmës."],
  } },
  { answer: true, t: {
    en: ["You can help a friend who's being pressured online.", "Listen without judging, and help them talk to an adult they trust."],
    sr: ["Možeš da pomogneš prijatelju ili prijateljici kad ih neko pritiska na internetu.", "Saslušaj bez osuđivanja i pomozi da razgovaraju sa odraslom osobom kojoj veruju."],
    hr: ["Možeš pomoći prijatelju ili prijateljici kad ih netko pritišće na internetu.", "Saslušaj bez osuđivanja i pomozi im da razgovaraju s odraslom osobom kojoj vjeruju."],
    bs: ["Možeš pomoći prijatelju ili prijateljici kad ih neko pritišće na internetu.", "Saslušaj bez osuđivanja i pomozi im da razgovaraju s odraslom osobom kojoj vjeruju."],
    mk: ["Можеш да му помогнеш на другар или другарка кога некој ги притиска на интернет.", "Сослушај без осудување и помогни им да разговараат со возрасен на кого му веруваат."],
    sq: ["Mund të ndihmosh një shok ose shoqe kur dikush i bën presion në internet.", "Dëgjoje pa gjykuar dhe ndihmoje të flasë me një të rritur të cilit i beson."],
  } },
  { answer: false, t: {
    en: ["If someone is always nice to you, they can't be manipulating you.", "Lots of attention and kindness can be part of building trust before someone asks for more."],
    sr: ["Ako je neko stalno ljubazan prema tebi, ne može da tobom manipuliše.", "Mnogo pažnje i ljubaznosti može biti deo sticanja poverenja pre nego što neko zatraži više."],
    hr: ["Ako je netko stalno ljubazan prema tebi, ne može tobom manipulirati.", "Puno pažnje i ljubaznosti može biti dio stjecanja povjerenja prije nego što netko zatraži više."],
    bs: ["Ako je neko stalno ljubazan prema tebi, ne može tobom manipulisati.", "Puno pažnje i ljubaznosti može biti dio sticanja povjerenja prije nego što neko zatraži više."],
    mk: ["Ако некој е постојано љубезен кон тебе, не може да манипулира со тебе.", "Многу внимание и љубезност може да бидат дел од стекнувањето доверба пред некој да побара повеќе."],
    sq: ["Nëse dikush është gjithmonë i sjellshëm me ty, nuk mund të të manipulojë.", "Shumë vëmendje dhe mirësi mund të jenë pjesë e fitimit të besimit, para se dikush të kërkojë më shumë."],
  } },
  { answer: true, t: {
    en: ["Your location in apps (like Snap Map) can show strangers where you are.", "Turn off location sharing, or share it only with people you know in real life."],
    sr: ["Lokacija u aplikacijama (npr. Snap Map) može strancima pokazati gde si.", "Isključi deljenje lokacije ili ga deli samo sa ljudima koje znaš uživo."],
    hr: ["Lokacija u aplikacijama (npr. Snap Map) može strancima pokazati gdje si.", "Isključi dijeljenje lokacije ili ga dijeli samo s ljudima koje poznaješ uživo."],
    bs: ["Lokacija u aplikacijama (npr. Snap Map) može strancima pokazati gdje si.", "Isključi dijeljenje lokacije ili ga dijeli samo s ljudima koje poznaješ uživo."],
    mk: ["Локацијата во апликациите (на пр. Snap Map) може да им покаже на странци каде си.", "Исклучи го споделувањето локација или споделувај ја само со луѓе што ги познаваш во живо."],
    sq: ["Vendndodhja në aplikacione (p.sh. Snap Map) mund t'u tregojë të huajve ku je.", "Çaktivizo ndarjen e vendndodhjes ose ndaje vetëm me njerëz që i njeh në jetën reale."],
  } },
  { answer: false, t: {
    en: ["It's normal for a new online friend to ask for your passwords.", "Nobody needs your passwords. Whoever has them controls your accounts."],
    sr: ["Normalno je da novi prijatelj sa interneta traži tvoje lozinke.", "Nikome ne trebaju tvoje lozinke. Ko ih ima, ima kontrolu nad tvojim nalozima."],
    hr: ["Normalno je da novi prijatelj s interneta traži tvoje lozinke.", "Nikome ne trebaju tvoje lozinke. Tko ih ima, ima kontrolu nad tvojim računima."],
    bs: ["Normalno je da novi prijatelj s interneta traži tvoje lozinke.", "Nikome ne trebaju tvoje lozinke. Ko ih ima, ima kontrolu nad tvojim profilima."],
    mk: ["Нормално е нов пријател од интернет да ги бара твоите лозинки.", "На никого не му требаат твоите лозинки. Кој ги има, има контрола врз твоите профили."],
    sq: ["Është normale që një mik i ri nga interneti të kërkojë fjalëkalimet e tua.", "Askush nuk ka nevojë për fjalëkalimet e tua. Kush i ka, ka kontroll mbi llogaritë e tua."],
  } },
  { answer: false, t: {
    en: ["The police only help if something really bad has already happened.", "You can ask for help early, as soon as something feels wrong."],
    sr: ["Policija pomaže samo ako se već desilo nešto zaista loše.", "Pomoć možeš da potražiš rano, čim ti nešto nije u redu."],
    hr: ["Policija pomaže samo ako se već dogodilo nešto stvarno loše.", "Pomoć možeš potražiti rano, čim ti nešto nije u redu."],
    bs: ["Policija pomaže samo ako se već desilo nešto zaista loše.", "Pomoć možeš potražiti rano, čim ti nešto nije u redu."],
    mk: ["Полицијата помага само ако веќе се случило нешто навистина лошо.", "Помош можеш да побараш рано, штом нешто не ти е во ред."],
    sq: ["Policia ndihmon vetëm nëse ka ndodhur tashmë diçka vërtet e keqe.", "Mund të kërkosh ndihmë herët, sapo diçka nuk të duket në rregull."],
  } },
  { answer: true, t: {
    en: ["Lots of young people get messages like these.", "It happens to many people. Asking for help is a brave thing to do."],
    sr: ["Mnogi mladi dobijaju ovakve poruke.", "Ovo se dešava mnogima. Tražiti pomoć je hrabar potez."],
    hr: ["Mnogi mladi dobivaju ovakve poruke.", "To se događa mnogima. Tražiti pomoć je hrabar potez."],
    bs: ["Mnogi mladi dobijaju ovakve poruke.", "To se dešava mnogima. Tražiti pomoć je hrabar potez."],
    mk: ["Многу млади добиваат вакви пораки.", "Ова им се случува на многумина. Да побараш помош е храбар потег."],
    sq: ["Shumë të rinj marrin mesazhe të tilla.", "Kjo u ndodh shumë njerëzve. Të kërkosh ndihmë është guxim."],
  } },
];

const key = (lang: Lang): L => (lang === "cnr" ? "bs" : lang);

/** Chats 11–30 in a language. */
export function moreChats(lang: Lang): PracticeChat[] {
  const l = key(lang);
  return CHATS.map((c) => ({
    risk: c.risk,
    lines: c.t[l].lines.map((text, i) => [SIDES[i], text] as ["them" | "me", string]),
    marks: c.t[l].quotes.map((quote, i) => ({ quote, category: c.cats[i] })),
    discuss: [c.t[l].discuss],
  }));
}

/** Quiz statements 7–30 in a language. */
export function moreQuiz(lang: Lang): QuizItem[] {
  const l = key(lang);
  return QUIZ.map((q) => ({ statement: q.t[l][0], answer: q.answer, why: q.t[l][1] }));
}
