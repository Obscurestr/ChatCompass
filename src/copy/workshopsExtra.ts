// More class exercises and questions (FR-027): discussion questions for every chat, five more chats
// (so all eleven warning signs appear, plus a harmless "trap"), and a true-or-false quiz about common myths.
// Made-up content; each mark's quote is an exact part of its line. Native-speaker review pending (T048).

import type { Lang } from "../i18n/locales";
import type { PracticeChat } from "./workshops";

export interface QuizItem {
  statement: string;
  answer: boolean;
  why: string;
}

export interface WorkshopExtra {
  /** Discussion questions for the first five chats, in order. */
  discuss: string[][];
  chats: PracticeChat[];
  discussTitle: string;
  quizCta: string;
  chooseChat: string;
  quizTitle: string;
  quizIntro: string;
  quizStart: string;
  quiz: {
    title: string;
    intro: string;
    trueLabel: string;
    falseLabel: string;
    correct: string;
    notQuite: string;
    answerIs: string;
    next: string;
    restart: string;
    done: string;
    progress: (i: number, n: number) => string;
    choose: string;
    items: QuizItem[];
  };
}

const en: WorkshopExtra = {
  discuss: [
    ["What tells us this chat is completely normal?"],
    ["Why would someone ask you to keep a friendship secret?", "Who could you tell if this happened to you?"],
    ["What can happen to a photo once you've sent it?", "How can you say no without feeling guilty?"],
    ["Why might someone want to move to a more private app?", "Which details should you never share with someone you only know online?"],
    ["Why do gifts sometimes come with a \"debt\"?", "What should you do if someone suggests meeting in person?"],
  ],
  chats: [
    {
      lines: [
        ["them", "your friends don't get you at all. only I understand you"],
        ["me", "maybe…"],
        ["them", "you don't need them, you've got me"],
      ],
      risk: "watch",
      marks: [
        { quote: "only I understand you", category: "isolation" },
        { quote: "you don't need them, you've got me", category: "isolation" },
      ],
      discuss: ["How can you tell someone is trying to pull you away from your friends?", "Who are the people in your life you can trust?"],
    },
    {
      lines: [
        ["them", "answer me!! why are you ignoring me?"],
        ["me", "I was at practice"],
        ["them", "come on, why are you like this? if you cared about me you'd reply right away"],
      ],
      risk: "watch",
      marks: [
        { quote: "why are you ignoring me?", category: "pressure" },
        { quote: "if you cared about me you'd reply right away", category: "pressure" },
      ],
      discuss: ["How can you tell normal disappointment from pressure?", "Is it okay not to reply right away? (Yes.)"],
    },
    {
      lines: [
        ["them", "my camera's broken so I can't video call"],
        ["me", "you said that last week too"],
        ["them", "I'm 15 too, I swear"],
      ],
      risk: "watch",
      marks: [
        { quote: "my camera's broken so I can't video call", category: "identity_doubt" },
        { quote: "I'm 15 too, I swear", category: "identity_doubt" },
      ],
      discuss: ["How could you check who someone really is?", "Why might someone keep avoiding video calls?"],
    },
    {
      lines: [
        ["them", "if you tell anyone, I'll send your photos to everyone"],
        ["me", "please don't"],
        ["them", "then do what I say"],
      ],
      risk: "high",
      marks: [
        { quote: "I'll send your photos to everyone", category: "threats_guilt" },
        { quote: "then do what I say", category: "threats_guilt" },
      ],
      discuss: ["What should you do if someone threatens you?", "Whose fault is it when someone blackmails? (Never yours.)"],
    },
    {
      lines: [
        ["them", "can you send me a pic of the maths homework?"],
        ["me", "sure, one sec"],
        ["them", "thanks, you're a lifesaver!"],
      ],
      risk: "low",
      marks: [],
      discuss: ["Someone asks for a picture here, but it isn't a warning sign. Why?", "What changes the context: who is asking, for what, and why?"],
    },
  ],
  discussTitle: "Questions for the class",
  quizCta: "Next: true or false?",
  chooseChat: "Choose a chat",
  quizTitle: "Quiz: true or false",
  quizIntro: "Thirty statements about staying safe online, for a quick check and a class discussion.",
  quizStart: "Start the quiz",
  quiz: {
    title: "True or false?",
    intro: "Read the statement aloud and let the class vote.",
    trueLabel: "True",
    falseLabel: "False",
    correct: "Right answer.",
    notQuite: "Not quite.",
    answerIs: "The answer:",
    next: "Next statement",
    restart: "Start again",
    done: "That's the end of the quiz. Which statement surprised you most?",
    progress: (i, n) => `Statement ${i} of ${n}`,
    choose: "Choose a statement",
    items: [
      { statement: "If someone says they're your age, they are.", answer: false, why: "Online, people can lie about their age, name and photos. That's why it's worth checking who someone really is." },
      { statement: "Grooming only happens with strangers.", answer: false, why: "It can be someone you know, or someone who acts like a friend online." },
      { statement: "If a photo has already been sent, it's too late to get help.", answer: false, why: "It's never too late. It isn't your fault, and adults and helplines know how to help." },
      { statement: "Someone who really cares about you won't ask you to keep your chats secret.", answer: true, why: "Secrecy is one of the most common warning signs. Healthy friendships don't need to be hidden." },
      { statement: "If you block someone, you can't report them later.", answer: false, why: "Save screenshots before you block. You can still report afterwards." },
      { statement: "Boys can be groomed too.", answer: true, why: "Anyone can be targeted, whatever their gender." },
    ],
  },
};

const sr: WorkshopExtra = {
  discuss: [
    ["Po čemu znamo da je ovaj čet sasvim običan?"],
    ["Zašto bi neko tražio da prijateljstvo ostane tajna?", "Kome biste mogli da kažete da vam se ovo dešava?"],
    ["Šta može da se desi sa slikom kad je jednom pošalješ?", "Kako da odbiješ, a da se ne osećaš krivo?"],
    ["Zašto bi neko hteo da pređete na privatniju aplikaciju?", "Koje podatke nikad ne treba deliti sa nekim koga znaš samo preko interneta?"],
    ["Zašto pokloni ponekad dođu sa „dugom“?", "Šta da uradiš ako ti neko predloži susret uživo?"],
  ],
  chats: [
    {
      lines: [
        ["them", "Tvoji drugari te uopšte ne razumeju. Samo ja te razumem."],
        ["me", "Možda…"],
        ["them", "Ne trebaju ti oni, imaš mene."],
      ],
      risk: "watch",
      marks: [
        { quote: "Samo ja te razumem", category: "isolation" },
        { quote: "Ne trebaju ti oni, imaš mene", category: "isolation" },
      ],
      discuss: ["Kako da prepoznaš da neko pokušava da te udalji od drugara?", "Ko su ljudi u tvom životu kojima možeš da veruješ?"],
    },
    {
      lines: [
        ["them", "Odgovori mi!! Što me ignorišeš?"],
        ["me", "Bila sam na treningu"],
        ["them", "Ajde, što si takva? Da ti je stalo do mene, odmah bi odgovorila."],
      ],
      risk: "watch",
      marks: [
        { quote: "Što me ignorišeš?", category: "pressure" },
        { quote: "Da ti je stalo do mene, odmah bi odgovorila", category: "pressure" },
      ],
      discuss: ["Kako da razlikuješ običnu ljutnju od pritiska?", "Da li je u redu da ne odgovoriš odmah? (Jeste.)"],
    },
    {
      lines: [
        ["them", "Pokvarila mi se kamera, ne mogu na video-poziv"],
        ["me", "To si rekao i prošle nedelje"],
        ["them", "I ja imam 15 godina, kunem se"],
      ],
      risk: "watch",
      marks: [
        { quote: "Pokvarila mi se kamera, ne mogu na video-poziv", category: "identity_doubt" },
        { quote: "I ja imam 15 godina, kunem se", category: "identity_doubt" },
      ],
      discuss: ["Kako možeš da proveriš ko je neko zapravo?", "Zašto neko stalno izbegava video-pozive?"],
    },
    {
      lines: [
        ["them", "Ako ikome kažeš, poslaću tvoje slike svima"],
        ["me", "Molim te, nemoj"],
        ["them", "Onda radi šta ti kažem"],
      ],
      risk: "high",
      marks: [
        { quote: "poslaću tvoje slike svima", category: "threats_guilt" },
        { quote: "Onda radi šta ti kažem", category: "threats_guilt" },
      ],
      discuss: ["Šta da uradiš ako ti neko preti?", "Čija je krivica kad neko ucenjuje? (Nikad tvoja.)"],
    },
    {
      lines: [
        ["them", "Možeš da mi pošalješ sliku domaćeg iz matematike?"],
        ["me", "Može, sekund"],
        ["them", "Hvala, spasila si me!"],
      ],
      risk: "low",
      marks: [],
      discuss: ["Ovde neko traži sliku, a ipak nije znak upozorenja. Zašto?", "Šta menja kontekst: ko traži, šta traži i zašto?"],
    },
  ],
  discussTitle: "Pitanja za razgovor",
  quizCta: "Dalje: tačno ili netačno?",
  chooseChat: "Izaberi čet",
  quizTitle: "Kviz: tačno ili netačno",
  quizIntro: "Trideset tvrdnji o bezbednosti na internetu, za brzu proveru znanja i razgovor.",
  quizStart: "Pokreni kviz",
  quiz: {
    title: "Tačno ili netačno?",
    intro: "Pročitajte tvrdnju naglas i neka odeljenje glasa.",
    trueLabel: "Tačno",
    falseLabel: "Netačno",
    correct: "Tačan odgovor.",
    notQuite: "Ne baš.",
    answerIs: "Odgovor:",
    next: "Sledeća tvrdnja",
    restart: "Počni ponovo",
    done: "To je kraj kviza. Koja tvrdnja vas je najviše iznenadila?",
    progress: (i, n) => `Tvrdnja ${i} od ${n}`,
    choose: "Izaberi tvrdnju",
    items: [
      { statement: "Ako neko kaže da je tvojih godina, onda jeste.", answer: false, why: "Na internetu ljudi mogu da lažu o godinama, imenu i slikama. Zato je dobro proveriti ko je ta osoba." },
      { statement: "Grooming se dešava samo sa strancima.", answer: false, why: "To može biti i neko koga poznaješ ili neko ko se predstavlja kao prijatelj." },
      { statement: "Ako je slika već poslata, kasno je za pomoć.", answer: false, why: "Nikad nije kasno. Nije tvoja krivica, a odrasli i linije za pomoć znaju kako da pomognu." },
      { statement: "Osoba kojoj je stvarno stalo do tebe ne traži da vaše dopisivanje ostane tajna.", answer: true, why: "Tajnost je jedan od najčešćih znakova upozorenja. Zdrava prijateljstva ne treba da se kriju." },
      { statement: "Ako nekoga blokiraš, posle ne možeš da ga prijaviš.", answer: false, why: "Pre blokiranja sačuvaj skrinšotove. Prijava je moguća i posle." },
      { statement: "I momci mogu biti žrtve groominga.", answer: true, why: "Meta može biti bilo ko, bez obzira na pol." },
    ],
  },
};

const hr: WorkshopExtra = {
  discuss: [
    ["Po čemu znamo da je ovaj chat sasvim običan?"],
    ["Zašto bi netko tražio da prijateljstvo ostane tajna?", "Kome biste mogli reći da vam se ovo događa?"],
    ["Što se može dogoditi sa slikom kad je jednom pošalješ?", "Kako odbiti, a da se ne osjećaš krivo?"],
    ["Zašto bi netko želio da prijeđete na privatniju aplikaciju?", "Koje podatke nikad ne treba dijeliti s nekim koga znaš samo preko interneta?"],
    ["Zašto pokloni ponekad dolaze s „dugom“?", "Što učiniti ako ti netko predloži susret uživo?"],
  ],
  chats: [
    {
      lines: [
        ["them", "Tvoji te prijatelji uopće ne razumiju. Samo ja te razumijem."],
        ["me", "Možda…"],
        ["them", "Ne trebaju ti oni, imaš mene."],
      ],
      risk: "watch",
      marks: [
        { quote: "Samo ja te razumijem", category: "isolation" },
        { quote: "Ne trebaju ti oni, imaš mene", category: "isolation" },
      ],
      discuss: ["Kako prepoznati da te netko pokušava udaljiti od prijatelja?", "Tko su ljudi u tvom životu kojima možeš vjerovati?"],
    },
    {
      lines: [
        ["them", "Odgovori mi!! Zašto me ignoriraš?"],
        ["me", "Bila sam na treningu"],
        ["them", "Ajde, zašto si takva? Da ti je stalo do mene, odmah bi odgovorila."],
      ],
      risk: "watch",
      marks: [
        { quote: "Zašto me ignoriraš?", category: "pressure" },
        { quote: "Da ti je stalo do mene, odmah bi odgovorila", category: "pressure" },
      ],
      discuss: ["Kako razlikovati običnu ljutnju od pritiska?", "Je li u redu ne odgovoriti odmah? (Jest.)"],
    },
    {
      lines: [
        ["them", "Pokvarila mi se kamera, ne mogu na videopoziv"],
        ["me", "To si rekao i prošli tjedan"],
        ["them", "I ja imam 15 godina, kunem se"],
      ],
      risk: "watch",
      marks: [
        { quote: "Pokvarila mi se kamera, ne mogu na videopoziv", category: "identity_doubt" },
        { quote: "I ja imam 15 godina, kunem se", category: "identity_doubt" },
      ],
      discuss: ["Kako možeš provjeriti tko je netko zapravo?", "Zašto netko stalno izbjegava videopozive?"],
    },
    {
      lines: [
        ["them", "Ako ikome kažeš, poslat ću tvoje slike svima"],
        ["me", "Molim te, nemoj"],
        ["them", "Onda radi što ti kažem"],
      ],
      risk: "high",
      marks: [
        { quote: "poslat ću tvoje slike svima", category: "threats_guilt" },
        { quote: "Onda radi što ti kažem", category: "threats_guilt" },
      ],
      discuss: ["Što učiniti ako ti netko prijeti?", "Čija je krivnja kad netko ucjenjuje? (Nikad tvoja.)"],
    },
    {
      lines: [
        ["them", "Možeš li mi poslati sliku zadaće iz matematike?"],
        ["me", "Može, sekundu"],
        ["them", "Hvala, spasila si me!"],
      ],
      risk: "low",
      marks: [],
      discuss: ["Ovdje netko traži sliku, a ipak nije znak upozorenja. Zašto?", "Što mijenja kontekst: tko traži, što traži i zašto?"],
    },
  ],
  discussTitle: "Pitanja za razgovor",
  quizCta: "Dalje: točno ili netočno?",
  chooseChat: "Odaberi chat",
  quizTitle: "Kviz: točno ili netočno",
  quizIntro: "Trideset tvrdnji o sigurnosti na internetu, za brzu provjeru znanja i razgovor.",
  quizStart: "Pokreni kviz",
  quiz: {
    title: "Točno ili netočno?",
    intro: "Pročitajte tvrdnju naglas i neka razred glasa.",
    trueLabel: "Točno",
    falseLabel: "Netočno",
    correct: "Točan odgovor.",
    notQuite: "Ne baš.",
    answerIs: "Odgovor:",
    next: "Sljedeća tvrdnja",
    restart: "Počni ispočetka",
    done: "To je kraj kviza. Koja vas je tvrdnja najviše iznenadila?",
    progress: (i, n) => `Tvrdnja ${i} od ${n}`,
    choose: "Odaberi tvrdnju",
    items: [
      { statement: "Ako netko kaže da je tvojih godina, onda jest.", answer: false, why: "Na internetu ljudi mogu lagati o godinama, imenu i slikama. Zato je dobro provjeriti tko je ta osoba." },
      { statement: "Grooming se događa samo sa strancima.", answer: false, why: "To može biti i netko koga poznaješ ili netko tko se predstavlja kao prijatelj." },
      { statement: "Ako je slika već poslana, kasno je za pomoć.", answer: false, why: "Nikad nije kasno. Nije tvoja krivnja, a odrasli i linije za pomoć znaju kako pomoći." },
      { statement: "Osoba kojoj je stvarno stalo do tebe ne traži da vaše dopisivanje ostane tajna.", answer: true, why: "Tajnost je jedan od najčešćih znakova upozorenja. Zdrava prijateljstva ne treba skrivati." },
      { statement: "Ako nekoga blokiraš, poslije ga ne možeš prijaviti.", answer: false, why: "Prije blokiranja spremi snimke zaslona. Prijava je moguća i poslije." },
      { statement: "I dečki mogu biti žrtve groominga.", answer: true, why: "Meta može biti bilo tko, bez obzira na spol." },
    ],
  },
};

const bs: WorkshopExtra = {
  discuss: [
    ["Po čemu znamo da je ovaj chat sasvim običan?"],
    ["Zašto bi neko tražio da prijateljstvo ostane tajna?", "Kome biste mogli reći da vam se ovo dešava?"],
    ["Šta se može desiti sa slikom kad je jednom pošalješ?", "Kako odbiti, a da se ne osjećaš krivo?"],
    ["Zašto bi neko želio da pređete na privatniju aplikaciju?", "Koje podatke nikad ne treba dijeliti s nekim koga znaš samo preko interneta?"],
    ["Zašto pokloni nekad dolaze s „dugom“?", "Šta uraditi ako ti neko predloži susret uživo?"],
  ],
  chats: [
    {
      lines: [
        ["them", "Tvoji te prijatelji uopće ne razumiju. Samo ja te razumijem."],
        ["me", "Možda…"],
        ["them", "Ne trebaju ti oni, imaš mene."],
      ],
      risk: "watch",
      marks: [
        { quote: "Samo ja te razumijem", category: "isolation" },
        { quote: "Ne trebaju ti oni, imaš mene", category: "isolation" },
      ],
      discuss: ["Kako prepoznati da te neko pokušava udaljiti od prijatelja?", "Ko su ljudi u tvom životu kojima možeš vjerovati?"],
    },
    {
      lines: [
        ["them", "Odgovori mi!! Što me ignorišeš?"],
        ["me", "Bila sam na treningu"],
        ["them", "Ajde, što si takva? Da ti je stalo do mene, odmah bi odgovorila."],
      ],
      risk: "watch",
      marks: [
        { quote: "Što me ignorišeš?", category: "pressure" },
        { quote: "Da ti je stalo do mene, odmah bi odgovorila", category: "pressure" },
      ],
      discuss: ["Kako razlikovati običnu ljutnju od pritiska?", "Da li je u redu ne odgovoriti odmah? (Jeste.)"],
    },
    {
      lines: [
        ["them", "Pokvarila mi se kamera, ne mogu na video poziv"],
        ["me", "To si rekao i prošle sedmice"],
        ["them", "I ja imam 15 godina, kunem se"],
      ],
      risk: "watch",
      marks: [
        { quote: "Pokvarila mi se kamera, ne mogu na video poziv", category: "identity_doubt" },
        { quote: "I ja imam 15 godina, kunem se", category: "identity_doubt" },
      ],
      discuss: ["Kako možeš provjeriti ko je neko zapravo?", "Zašto neko stalno izbjegava video pozive?"],
    },
    {
      lines: [
        ["them", "Ako ikome kažeš, poslat ću tvoje slike svima"],
        ["me", "Molim te, nemoj"],
        ["them", "Onda radi šta ti kažem"],
      ],
      risk: "high",
      marks: [
        { quote: "poslat ću tvoje slike svima", category: "threats_guilt" },
        { quote: "Onda radi šta ti kažem", category: "threats_guilt" },
      ],
      discuss: ["Šta uraditi ako ti neko prijeti?", "Čija je krivica kad neko ucjenjuje? (Nikad tvoja.)"],
    },
    {
      lines: [
        ["them", "Možeš li mi poslati sliku zadaće iz matematike?"],
        ["me", "Može, sekund"],
        ["them", "Hvala, spasila si me!"],
      ],
      risk: "low",
      marks: [],
      discuss: ["Ovdje neko traži sliku, a ipak nije znak upozorenja. Zašto?", "Šta mijenja kontekst: ko traži, šta traži i zašto?"],
    },
  ],
  discussTitle: "Pitanja za razgovor",
  quizCta: "Dalje: tačno ili netačno?",
  chooseChat: "Izaberi chat",
  quizTitle: "Kviz: tačno ili netačno",
  quizIntro: "Trideset tvrdnji o sigurnosti na internetu, za brzu provjeru znanja i razgovor.",
  quizStart: "Pokreni kviz",
  quiz: {
    title: "Tačno ili netačno?",
    intro: "Pročitajte tvrdnju naglas i neka odjeljenje glasa.",
    trueLabel: "Tačno",
    falseLabel: "Netačno",
    correct: "Tačan odgovor.",
    notQuite: "Ne baš.",
    answerIs: "Odgovor:",
    next: "Sljedeća tvrdnja",
    restart: "Počni ponovo",
    done: "To je kraj kviza. Koja vas je tvrdnja najviše iznenadila?",
    progress: (i, n) => `Tvrdnja ${i} od ${n}`,
    choose: "Izaberi tvrdnju",
    items: [
      { statement: "Ako neko kaže da je tvojih godina, onda jeste.", answer: false, why: "Na internetu ljudi mogu lagati o godinama, imenu i slikama. Zato je dobro provjeriti ko je ta osoba." },
      { statement: "Grooming se dešava samo sa strancima.", answer: false, why: "To može biti i neko koga poznaješ ili neko ko se predstavlja kao prijatelj." },
      { statement: "Ako je slika već poslana, kasno je za pomoć.", answer: false, why: "Nikad nije kasno. Nije tvoja krivica, a odrasli i linije za pomoć znaju kako pomoći." },
      { statement: "Osoba kojoj je stvarno stalo do tebe ne traži da vaše dopisivanje ostane tajna.", answer: true, why: "Tajnost je jedan od najčešćih znakova upozorenja. Zdrava prijateljstva ne treba skrivati." },
      { statement: "Ako nekoga blokiraš, poslije ga ne možeš prijaviti.", answer: false, why: "Prije blokiranja sačuvaj snimke ekrana. Prijava je moguća i poslije." },
      { statement: "I momci mogu biti žrtve groominga.", answer: true, why: "Meta može biti bilo ko, bez obzira na spol." },
    ],
  },
};

const mk: WorkshopExtra = {
  discuss: [
    ["По што знаеме дека овој чет е сосема обичен?"],
    ["Зошто некој би барал пријателството да остане тајна?", "Кому би можеле да му кажете дека ви се случува ова?"],
    ["Што може да се случи со сликата откако еднаш ќе ја пратиш?", "Како да одбиеш без да се чувствуваш виновно?"],
    ["Зошто некој би сакал да преминете на поприватна апликација?", "Кои податоци никогаш не треба да ги споделуваш со некого што го знаеш само преку интернет?"],
    ["Зошто подароците понекогаш доаѓаат со „долг“?", "Што да направиш ако некој ти предложи средба во живо?"],
  ],
  chats: [
    {
      lines: [
        ["them", "Твоите другари воопшто не те разбираат. Само јас те разбирам."],
        ["me", "Можеби…"],
        ["them", "Не ти требаат тие, ме имаш мене."],
      ],
      risk: "watch",
      marks: [
        { quote: "Само јас те разбирам", category: "isolation" },
        { quote: "Не ти требаат тие, ме имаш мене", category: "isolation" },
      ],
      discuss: ["Како да препознаеш дека некој се обидува да те оддалечи од другарите?", "Кои се луѓето во твојот живот на кои можеш да им веруваш?"],
    },
    {
      lines: [
        ["them", "Одговори ми!! Зошто ме игнорираш?"],
        ["me", "Бев на тренинг"],
        ["them", "Ајде, зошто си таква? Да ти е грижа за мене, веднаш ќе одговореше."],
      ],
      risk: "watch",
      marks: [
        { quote: "Зошто ме игнорираш?", category: "pressure" },
        { quote: "Да ти е грижа за мене, веднаш ќе одговореше", category: "pressure" },
      ],
      discuss: ["Како да ја разликуваш обичната лутина од притисокот?", "Дали е во ред да не одговориш веднаш? (Да.)"],
    },
    {
      lines: [
        ["them", "Ми се расипа камерата, не можам на видеоповик"],
        ["me", "Тоа го рече и минатата недела"],
        ["them", "И јас имам 15 години, се колнам"],
      ],
      risk: "watch",
      marks: [
        { quote: "Ми се расипа камерата, не можам на видеоповик", category: "identity_doubt" },
        { quote: "И јас имам 15 години, се колнам", category: "identity_doubt" },
      ],
      discuss: ["Како можеш да провериш кој е некој всушност?", "Зошто некој постојано избегнува видеоповици?"],
    },
    {
      lines: [
        ["them", "Ако кажеш некому, ќе ги пратам твоите слики на сите"],
        ["me", "Те молам, немој"],
        ["them", "Тогаш прави што ти велам"],
      ],
      risk: "high",
      marks: [
        { quote: "ќе ги пратам твоите слики на сите", category: "threats_guilt" },
        { quote: "Тогаш прави што ти велам", category: "threats_guilt" },
      ],
      discuss: ["Што да направиш ако некој ти се заканува?", "Чија е вината кога некој уценува? (Никогаш твоја.)"],
    },
    {
      lines: [
        ["them", "Можеш ли да ми пратиш слика од домашната по математика?"],
        ["me", "Може, секунда"],
        ["them", "Фала, ме спаси!"],
      ],
      risk: "low",
      marks: [],
      discuss: ["Тука некој бара слика, а сепак не е знак за предупредување. Зошто?", "Што го менува контекстот: кој бара, што бара и зошто?"],
    },
  ],
  discussTitle: "Прашања за разговор",
  quizCta: "Понатаму: точно или неточно?",
  chooseChat: "Избери чет",
  quizTitle: "Квиз: точно или неточно",
  quizIntro: "Триесет тврдења за безбедноста на интернет, за брза проверка на знаењето и разговор.",
  quizStart: "Започни го квизот",
  quiz: {
    title: "Точно или неточно?",
    intro: "Прочитајте го тврдењето на глас и нека паралелката гласа.",
    trueLabel: "Точно",
    falseLabel: "Неточно",
    correct: "Точен одговор.",
    notQuite: "Не баш.",
    answerIs: "Одговор:",
    next: "Следно тврдење",
    restart: "Почни одново",
    done: "Тоа е крајот на квизот. Кое тврдење најмногу ве изненади?",
    progress: (i, n) => `Тврдење ${i} од ${n}`,
    choose: "Избери тврдење",
    items: [
      { statement: "Ако некој каже дека е на твоја возраст, тогаш е.", answer: false, why: "На интернет луѓето можат да лажат за возраста, името и сликите. Затоа е добро да се провери кој е таа личност." },
      { statement: "Грумингот се случува само со странци.", answer: false, why: "Тоа може да биде и некој што го познаваш или некој што се претставува како пријател." },
      { statement: "Ако сликата е веќе пратена, доцна е за помош.", answer: false, why: "Никогаш не е доцна. Не е твоја вина, а возрасните и линиите за помош знаат како да помогнат." },
      { statement: "Личност на која навистина ѝ е грижа за тебе не бара вашето допишување да остане тајна.", answer: true, why: "Тајноста е еден од најчестите знаци за предупредување. Здравите пријателства не треба да се кријат." },
      { statement: "Ако некого блокираш, потоа не можеш да го пријавиш.", answer: false, why: "Пред да блокираш, зачувај скриншоти. Пријавата е можна и потоа." },
      { statement: "И момчињата можат да бидат жртви на груминг.", answer: true, why: "Мета може да биде секој, без разлика на полот." },
    ],
  },
};

const sq: WorkshopExtra = {
  discuss: [
    ["Nga e kuptojmë që kjo bisedë është krejt e zakonshme?"],
    ["Pse dikush do të kërkonte që një miqësi të mbetet sekret?", "Kujt mund t'i tregonit nëse ju ndodh kjo?"],
    ["Çfarë mund të ndodhë me një foto pasi e dërgon?", "Si të refuzosh pa u ndjerë keq?"],
    ["Pse dikush do të donte të kaloni në një aplikacion më privat?", "Cilat të dhëna nuk duhet t'i ndash kurrë me dikë që e njeh vetëm në internet?"],
    ["Pse dhuratat ndonjëherë vijnë me një „borxh“?", "Çfarë të bësh nëse dikush të propozon një takim drejtpërdrejt?"],
  ],
  chats: [
    {
      lines: [
        ["them", "Shokët e tu nuk të kuptojnë fare. Vetëm unë të kuptoj."],
        ["me", "Ndoshta…"],
        ["them", "Nuk ke nevojë për ta, më ke mua."],
      ],
      risk: "watch",
      marks: [
        { quote: "Vetëm unë të kuptoj", category: "isolation" },
        { quote: "Nuk ke nevojë për ta, më ke mua", category: "isolation" },
      ],
      discuss: ["Si ta kuptosh që dikush po përpiqet të të largojë nga shokët?", "Kush janë njerëzit në jetën tënde të cilëve mund t'u besosh?"],
    },
    {
      lines: [
        ["them", "Më përgjigju!! Pse më injoron?"],
        ["me", "Isha në stërvitje"],
        ["them", "Hajde, pse je kështu? Po të të interesoja, do të më përgjigjeshe menjëherë."],
      ],
      risk: "watch",
      marks: [
        { quote: "Pse më injoron?", category: "pressure" },
        { quote: "Po të të interesoja, do të më përgjigjeshe menjëherë", category: "pressure" },
      ],
      discuss: ["Si ta dallosh zemërimin e zakonshëm nga presioni?", "A është në rregull të mos përgjigjesh menjëherë? (Po.)"],
    },
    {
      lines: [
        ["them", "M'u prish kamera, nuk mund të bëj videothirrje"],
        ["me", "Këtë e the edhe javën e kaluar"],
        ["them", "Edhe unë jam 15 vjeç, të betohem"],
      ],
      risk: "watch",
      marks: [
        { quote: "M'u prish kamera, nuk mund të bëj videothirrje", category: "identity_doubt" },
        { quote: "Edhe unë jam 15 vjeç, të betohem", category: "identity_doubt" },
      ],
      discuss: ["Si mund ta kontrollosh kush është në të vërtetë dikush?", "Pse dikush i shmang vazhdimisht videothirrjet?"],
    },
    {
      lines: [
        ["them", "Nëse i tregon dikujt, do t'ua dërgoj fotot e tua të gjithëve"],
        ["me", "Të lutem, mos"],
        ["them", "Atëherë bëj çfarë të them"],
      ],
      risk: "high",
      marks: [
        { quote: "do t'ua dërgoj fotot e tua të gjithëve", category: "threats_guilt" },
        { quote: "Atëherë bëj çfarë të them", category: "threats_guilt" },
      ],
      discuss: ["Çfarë të bësh nëse dikush të kërcënon?", "Faji i kujt është kur dikush shantazhon? (Kurrë i yti.)"],
    },
    {
      lines: [
        ["them", "A mund të më dërgosh një foto të detyrës së matematikës?"],
        ["me", "Po, një sekondë"],
        ["them", "Faleminderit, më shpëtove!"],
      ],
      risk: "low",
      marks: [],
      discuss: ["Këtu dikush kërkon një foto, por nuk është shenjë paralajmëruese. Pse?", "Çfarë e ndryshon kontekstin: kush kërkon, çfarë kërkon dhe pse?"],
    },
  ],
  discussTitle: "Pyetje për diskutim",
  quizCta: "Më tej: e vërtetë apo e gabuar?",
  chooseChat: "Zgjidh bisedën",
  quizTitle: "Kuiz: e vërtetë apo e gabuar",
  quizIntro: "Tridhjetë pohime për sigurinë në internet, për një kontroll të shpejtë të njohurive dhe për diskutim.",
  quizStart: "Fillo kuizin",
  quiz: {
    title: "E vërtetë apo e gabuar?",
    intro: "Lexojeni pohimin me zë dhe le të votojë klasa.",
    trueLabel: "E vërtetë",
    falseLabel: "E gabuar",
    correct: "Përgjigje e saktë.",
    notQuite: "Jo tamam.",
    answerIs: "Përgjigjja:",
    next: "Pohimi tjetër",
    restart: "Fillo nga e para",
    done: "Ky është fundi i kuizit. Cili pohim ju habiti më shumë?",
    progress: (i, n) => `Pohimi ${i} nga ${n}`,
    choose: "Zgjidh pohimin",
    items: [
      { statement: "Nëse dikush thotë se është në moshën tënde, atëherë është.", answer: false, why: "Në internet njerëzit mund të gënjejnë për moshën, emrin dhe fotot. Prandaj është mirë të kontrollosh kush është ai person." },
      { statement: "Grooming-u ndodh vetëm me të huaj.", answer: false, why: "Mund të jetë edhe dikush që e njeh, ose dikush që paraqitet si mik." },
      { statement: "Nëse fotoja është dërguar tashmë, është vonë për ndihmë.", answer: false, why: "Nuk është kurrë vonë. Nuk është faji yt, dhe të rriturit e linjat e ndihmës dinë si të ndihmojnë." },
      { statement: "Një person që vërtet kujdeset për ty nuk kërkon që biseda juaj të mbetet sekret.", answer: true, why: "Fshehtësia është një nga shenjat paralajmëruese më të zakonshme. Miqësitë e shëndetshme nuk kanë nevojë të fshihen." },
      { statement: "Nëse e bllokon dikë, më pas nuk mund ta raportosh.", answer: false, why: "Para se të bllokosh, ruaj pamjet e ekranit. Raportimi është i mundur edhe më pas." },
      { statement: "Edhe djemtë mund të jenë viktima të grooming-ut.", answer: true, why: "Shënjestër mund të jetë kushdo, pavarësisht gjinisë." },
    ],
  },
};

export const WORKSHOP_EXTRA: Record<Lang, WorkshopExtra> = { en, sr, hr, bs, cnr: bs, mk, sq };
