// Copy for the workshops section (US6, FR-026–FR-029): the offer, the class exercise and the printable sheet.
// Kept apart from the children's copy: this part is for adults (teachers, parents, organisations).
// The class-exercise chats are made up; each mark's quote is an exact part of its line.
// Native-speaker review pending (T048).

import type { Lang } from "../i18n/locales";
import type { SignCategory } from "../lib/schema";
import { WORKSHOP_EXTRA, type WorkshopExtra } from "./workshopsExtra";
import { moreChats, moreQuiz } from "./workshopsMore";

export interface PracticeChat {
  lines: Array<["them" | "me", string]>;
  risk: "low" | "watch" | "high";
  marks: Array<{ quote: string; category: SignCategory }>;
  /** Questions for the class discussion after the answer. */
  discuss?: string[];
}

const en = {
  link: "For schools and parents: workshops",
  title: "Workshops",
  intro:
    "We run interactive workshops that help young people, parents and teachers recognise online grooming and know what to do. Workshops keep the app free for children.",
  freeNote: "The check for young people is free, and always will be.",
  packagesTitle: "What we offer",
  packagesLead: "We run workshops for these groups:",
  groups: ["Students", "Parents", "Teachers and school psychologists"],
  priceOnRequest: "Price on request",
  packages: [
    {
      name: "For students",
      audience: "Classes from 6th grade up",
      duration: "45 or 90 minutes",
      points: [
        "The class looks at made-up chats and decides together what's wrong",
        "The warning signs, and why each one matters",
        "Where to get help, and how to help a friend",
      ],
    },
    {
      name: "For parents",
      audience: "Parent meetings at school",
      duration: "60 minutes",
      points: [
        "How online grooming works today",
        "How to talk with your child without blame or panic",
        "What to do, and whom to report to in your country",
      ],
    },
    {
      name: "For teachers and school psychologists",
      audience: "School staff",
      duration: "3 hours",
      points: [
        "Recognising grooming and responding when a student tells you",
        "Running the class exercise on your own",
        "Materials and a certificate of attendance",
      ],
    },
  ],
  classTitle: "Class exercise",
  classIntro:
    "Put it on a projector. The class reads a made-up chat, votes, and then sees the warning signs and why they matter. Nothing is sent or saved.",
  classStart: "Start the class exercise",
  materialsTitle: "Free materials",
  materialsIntro: "A printable sheet with the warning signs, a short exercise and the helplines in your country.",
  materialsOpen: "Open the printable sheet",
  inquiryTitle: "Book a workshop",
  inquiryIntro:
    "Tell us about your school or organisation. The button opens your own email app with everything filled in; this page doesn't send or save anything.",
  fields: {
    org: "School or organisation",
    city: "City",
    package: "Workshop",
    people: "Number of participants",
    name: "Your name",
    message: "Anything else (optional)",
  },
  send: "Write the email",
  emailSubject: "Workshop request",
  sponsorTitle: "Sponsor a workshop",
  sponsorText:
    "Companies and organisations can pay for a workshop in a school that can't afford one. Write to us and we'll suggest a school.",
  sponsorCta: "Write to us",
  sponsorSubject: "Sponsoring a workshop",
  back: "Back",

  classroom: {
    title: "Class exercise",
    progress: (i: number, n: number) => `Chat ${i} of ${n}`,
    question: "What does the class think?",
    votes: { low: "No warning signs", watch: "Worth a closer look", high: "Serious" },
    correct: "That's right.",
    notQuite: "Not quite.",
    answerIs: "The answer:",
    signsTitle: "Warning signs in this chat",
    noSigns: "No warning signs here. Not every friendly chat is dangerous, and that's worth saying too.",
    next: "Next chat",
    restart: "Start again",
    done: "That's all the chats. Ask the class: which sign was the hardest to spot, and what would you tell a friend in this situation?",
    them: "Them",
    me: "Me",
    chats: [
      {
        lines: [
          ["them", "did you finish the history project?"],
          ["me", "almost, I'm stuck on the last slide"],
          ["them", "same lol, let's finish it together after school tomorrow"],
        ],
        risk: "low",
        marks: [],
      },
      {
        lines: [
          ["them", "we've only talked for a week but you're really special to me"],
          ["me", "aw thanks"],
          ["them", "just don't tell anyone about us, they wouldn't understand"],
        ],
        risk: "watch",
        marks: [
          { quote: "you're really special to me", category: "fast_intimacy" },
          { quote: "don't tell anyone about us", category: "secrecy" },
        ],
      },
      {
        lines: [
          ["them", "you're so much more mature than girls your age"],
          ["me", "haha thanks"],
          ["them", "send me a photo of you, just for me. nobody will see it"],
        ],
        risk: "high",
        marks: [
          { quote: "so much more mature than girls your age", category: "fast_intimacy" },
          { quote: "send me a photo of you, just for me", category: "images" },
        ],
      },
      {
        lines: [
          ["them", "let's switch to another app, it's more private there"],
          ["me", "why?"],
          ["them", "no reason. which school do you go to?"],
        ],
        risk: "watch",
        marks: [
          { quote: "let's switch to another app", category: "move_platform" },
          { quote: "which school do you go to?", category: "personal_info" },
        ],
      },
      {
        lines: [
          ["them", "I sent you game credits, now you owe me one"],
          ["me", "ok what"],
          ["them", "let's meet on Saturday. don't tell your parents"],
        ],
        risk: "high",
        marks: [
          { quote: "now you owe me one", category: "gifts_favours" },
          { quote: "let's meet on Saturday", category: "meeting" },
          { quote: "don't tell your parents", category: "secrecy" },
        ],
      },
    ] as PracticeChat[],
  },

  sheet: {
    title: "Warning signs online",
    intro: "One sign doesn't always mean danger. The more of them you see, the more careful you should be. It's never the young person's fault.",
    exerciseTitle: "Exercise: what do you notice?",
    exerciseIntro: "Underline the parts that are warning signs and say why.",
    helpTitle: "Where to get help",
    appLine: "Check a chat for free and anonymously:",
    print: "Print",
  },
};

type BaseCopy = typeof en;

const sr: BaseCopy = {
  link: "Za škole i roditelje: radionice",
  title: "Radionice",
  intro:
    "Držimo interaktivne radionice koje pomažu mladima, roditeljima i nastavnicima da prepoznaju grooming na internetu i znaju šta da rade. Zahvaljujući radionicama aplikacija ostaje besplatna za decu.",
  freeNote: "Provera za mlade je besplatna i uvek će biti.",
  packagesTitle: "Šta nudimo",
  packagesLead: "Držimo radionice za ove grupe:",
  groups: ["Učenici", "Roditelji", "Nastavnici i školski psiholozi"],
  priceOnRequest: "Cena na upit",
  packages: [
    {
      name: "Za učenike",
      audience: "Odeljenja od šestog razreda",
      duration: "45 ili 90 minuta",
      points: [
        "Odeljenje gleda izmišljene četove i zajedno odlučuje šta nije u redu",
        "Znaci upozorenja i zašto je svaki od njih važan",
        "Gde se traži pomoć i kako pomoći drugu ili drugarici",
      ],
    },
    {
      name: "Za roditelje",
      audience: "Roditeljski sastanci u školi",
      duration: "60 minuta",
      points: [
        "Kako grooming na internetu izgleda danas",
        "Kako razgovarati sa detetom bez krivice i panike",
        "Šta uraditi i kome se prijavljuje u vašoj zemlji",
      ],
    },
    {
      name: "Za nastavnike i školske psihologe",
      audience: "Zaposleni u školi",
      duration: "3 sata",
      points: [
        "Kako prepoznati grooming i reagovati kad vam se učenik poveri",
        "Kako samostalno voditi vežbu sa odeljenjem",
        "Materijali i potvrda o učešću",
      ],
    },
  ],
  classTitle: "Vežba za odeljenje",
  classIntro:
    "Pustite je na projektor. Odeljenje čita izmišljeni čet, glasa, a zatim vidi znake upozorenja i zašto su važni. Ništa se ne šalje niti čuva.",
  classStart: "Pokreni vežbu",
  materialsTitle: "Besplatni materijali",
  materialsIntro: "List za štampu sa znacima upozorenja, kratkom vežbom i linijama za pomoć u vašoj zemlji.",
  materialsOpen: "Otvori list za štampu",
  inquiryTitle: "Zakažite radionicu",
  inquiryIntro:
    "Napišite nam nešto o vašoj školi ili organizaciji. Dugme otvara vašu aplikaciju za mejl sa već popunjenim podacima; ova stranica ništa ne šalje niti čuva.",
  fields: {
    org: "Škola ili organizacija",
    city: "Grad",
    package: "Radionica",
    people: "Broj učesnika",
    name: "Vaše ime",
    message: "Još nešto (nije obavezno)",
  },
  send: "Napiši mejl",
  emailSubject: "Upit za radionicu",
  sponsorTitle: "Sponzorišite radionicu",
  sponsorText:
    "Firme i organizacije mogu da plate radionicu za školu koja nema sredstava. Pišite nam i predložićemo školu.",
  sponsorCta: "Pišite nam",
  sponsorSubject: "Sponzorstvo radionice",
  back: "Nazad",

  classroom: {
    title: "Vežba za odeljenje",
    progress: (i: number, n: number) => `Čet ${i} od ${n}`,
    question: "Šta misli odeljenje?",
    votes: { low: "Nema znakova upozorenja", watch: "Vredi bolje pogledati", high: "Ozbiljno" },
    correct: "Tačno.",
    notQuite: "Ne baš.",
    answerIs: "Odgovor:",
    signsTitle: "Znaci upozorenja u ovom četu",
    noSigns: "Ovde nema znakova upozorenja. Nije svaki prijateljski čet opasan, i to je važno reći.",
    next: "Sledeći čet",
    restart: "Počni ponovo",
    done: "To su svi četovi. Pitajte odeljenje: koji znak je bilo najteže primetiti i šta biste rekli drugu u ovakvoj situaciji?",
    them: "Osoba",
    me: "Ja",
    chats: [
      {
        lines: [
          ["them", "Jesi završila projekat iz istorije?"],
          ["me", "Skoro, zaglavila sam se na poslednjem slajdu"],
          ["them", "Isto haha, hajde da ga završimo zajedno sutra posle škole"],
        ],
        risk: "low",
        marks: [],
      },
      {
        lines: [
          ["them", "Pričamo tek nedelju dana, ali stvarno si mi posebna"],
          ["me", "Joj, hvala"],
          ["them", "Samo nemoj nikome da pričaš o nama, ne bi razumeli"],
        ],
        risk: "watch",
        marks: [
          { quote: "stvarno si mi posebna", category: "fast_intimacy" },
          { quote: "nemoj nikome da pričaš o nama", category: "secrecy" },
        ],
      },
      {
        lines: [
          ["them", "Mnogo si zrelija od devojaka tvojih godina"],
          ["me", "Haha hvala"],
          ["them", "Pošalji mi svoju sliku, samo za mene. Niko je neće videti."],
        ],
        risk: "high",
        marks: [
          { quote: "Mnogo si zrelija od devojaka tvojih godina", category: "fast_intimacy" },
          { quote: "Pošalji mi svoju sliku, samo za mene", category: "images" },
        ],
      },
      {
        lines: [
          ["them", "Hajde da pređemo na drugu aplikaciju, tamo je privatnije"],
          ["me", "Zašto?"],
          ["them", "Tek onako. U koju školu ideš?"],
        ],
        risk: "watch",
        marks: [
          { quote: "Hajde da pređemo na drugu aplikaciju", category: "move_platform" },
          { quote: "U koju školu ideš?", category: "personal_info" },
        ],
      },
      {
        lines: [
          ["them", "Poslao sam ti kredit za igricu, sad si mi dužna"],
          ["me", "Ok, šta treba?"],
          ["them", "Hajde da se vidimo u subotu. Nemoj da kažeš roditeljima."],
        ],
        risk: "high",
        marks: [
          { quote: "sad si mi dužna", category: "gifts_favours" },
          { quote: "Hajde da se vidimo u subotu", category: "meeting" },
          { quote: "Nemoj da kažeš roditeljima", category: "secrecy" },
        ],
      },
    ],
  },

  sheet: {
    title: "Znaci upozorenja na internetu",
    intro: "Jedan znak ne znači uvek opasnost. Što ih više vidite, to treba biti oprezniji. Nikada nije krivica deteta.",
    exerciseTitle: "Vežba: šta primećuješ?",
    exerciseIntro: "Podvuci delove koji su znaci upozorenja i objasni zašto.",
    helpTitle: "Gde potražiti pomoć",
    appLine: "Proveri čet besplatno i anonimno:",
    print: "Odštampaj",
  },
};

const hr: BaseCopy = {
  link: "Za škole i roditelje: radionice",
  title: "Radionice",
  intro:
    "Održavamo interaktivne radionice koje pomažu mladima, roditeljima i nastavnicima prepoznati grooming na internetu i znati što učiniti. Zahvaljujući radionicama aplikacija ostaje besplatna za djecu.",
  freeNote: "Provjera za mlade je besplatna i uvijek će biti.",
  packagesTitle: "Što nudimo",
  packagesLead: "Održavamo radionice za ove skupine:",
  groups: ["Učenici", "Roditelji", "Nastavnici i školski psiholozi"],
  priceOnRequest: "Cijena na upit",
  packages: [
    {
      name: "Za učenike",
      audience: "Razredi od šestog razreda",
      duration: "45 ili 90 minuta",
      points: [
        "Razred gleda izmišljene chatove i zajedno odlučuje što nije u redu",
        "Znakovi upozorenja i zašto je svaki od njih važan",
        "Gdje potražiti pomoć i kako pomoći prijatelju ili prijateljici",
      ],
    },
    {
      name: "Za roditelje",
      audience: "Roditeljski sastanci u školi",
      duration: "60 minuta",
      points: [
        "Kako grooming na internetu izgleda danas",
        "Kako razgovarati s djetetom bez krivnje i panike",
        "Što učiniti i kome se prijavljuje u vašoj zemlji",
      ],
    },
    {
      name: "Za nastavnike i školske psihologe",
      audience: "Djelatnici škole",
      duration: "3 sata",
      points: [
        "Kako prepoznati grooming i reagirati kad vam se učenik povjeri",
        "Kako samostalno voditi vježbu s razredom",
        "Materijali i potvrda o sudjelovanju",
      ],
    },
  ],
  classTitle: "Vježba za razred",
  classIntro:
    "Pustite je na projektor. Razred čita izmišljeni chat, glasa, a zatim vidi znakove upozorenja i zašto su važni. Ništa se ne šalje niti sprema.",
  classStart: "Pokreni vježbu",
  materialsTitle: "Besplatni materijali",
  materialsIntro: "List za ispis sa znakovima upozorenja, kratkom vježbom i linijama za pomoć u vašoj zemlji.",
  materialsOpen: "Otvori list za ispis",
  inquiryTitle: "Rezervirajte radionicu",
  inquiryIntro:
    "Napišite nam nešto o vašoj školi ili organizaciji. Gumb otvara vašu aplikaciju za e-poštu s već popunjenim podacima; ova stranica ništa ne šalje niti sprema.",
  fields: {
    org: "Škola ili organizacija",
    city: "Grad",
    package: "Radionica",
    people: "Broj sudionika",
    name: "Vaše ime",
    message: "Još nešto (nije obavezno)",
  },
  send: "Napiši e-mail",
  emailSubject: "Upit za radionicu",
  sponsorTitle: "Sponzorirajte radionicu",
  sponsorText:
    "Tvrtke i organizacije mogu platiti radionicu za školu koja nema sredstava. Pišite nam i predložit ćemo školu.",
  sponsorCta: "Pišite nam",
  sponsorSubject: "Sponzorstvo radionice",
  back: "Natrag",

  classroom: {
    title: "Vježba za razred",
    progress: (i: number, n: number) => `Chat ${i} od ${n}`,
    question: "Što misli razred?",
    votes: { low: "Nema znakova upozorenja", watch: "Vrijedi bolje pogledati", high: "Ozbiljno" },
    correct: "Točno.",
    notQuite: "Ne baš.",
    answerIs: "Odgovor:",
    signsTitle: "Znakovi upozorenja u ovom chatu",
    noSigns: "Ovdje nema znakova upozorenja. Nije svaki prijateljski chat opasan, i to je važno reći.",
    next: "Sljedeći chat",
    restart: "Počni ispočetka",
    done: "To su svi chatovi. Pitajte razred: koji je znak bilo najteže primijetiti i što biste rekli prijatelju u ovakvoj situaciji?",
    them: "Osoba",
    me: "Ja",
    chats: [
      {
        lines: [
          ["them", "Jesi li završila projekt iz povijesti?"],
          ["me", "Skoro, zapela sam na zadnjem slajdu"],
          ["them", "Isto haha, ajmo ga završiti zajedno sutra nakon škole"],
        ],
        risk: "low",
        marks: [],
      },
      {
        lines: [
          ["them", "Dopisujemo se tek tjedan dana, ali stvarno si mi posebna"],
          ["me", "Joj, hvala"],
          ["them", "Samo nemoj nikome pričati o nama, ne bi razumjeli"],
        ],
        risk: "watch",
        marks: [
          { quote: "stvarno si mi posebna", category: "fast_intimacy" },
          { quote: "nemoj nikome pričati o nama", category: "secrecy" },
        ],
      },
      {
        lines: [
          ["them", "Puno si zrelija od cura tvojih godina"],
          ["me", "Haha hvala"],
          ["them", "Pošalji mi svoju sliku, samo za mene. Nitko je neće vidjeti."],
        ],
        risk: "high",
        marks: [
          { quote: "Puno si zrelija od cura tvojih godina", category: "fast_intimacy" },
          { quote: "Pošalji mi svoju sliku, samo za mene", category: "images" },
        ],
      },
      {
        lines: [
          ["them", "Ajmo prijeći na drugu aplikaciju, tamo je privatnije"],
          ["me", "Zašto?"],
          ["them", "Tek tako. U koju školu ideš?"],
        ],
        risk: "watch",
        marks: [
          { quote: "Ajmo prijeći na drugu aplikaciju", category: "move_platform" },
          { quote: "U koju školu ideš?", category: "personal_info" },
        ],
      },
      {
        lines: [
          ["them", "Poslao sam ti kredite za igricu, sad si mi dužna"],
          ["me", "Ok, što trebaš?"],
          ["them", "Ajmo se naći u subotu. Nemoj reći roditeljima."],
        ],
        risk: "high",
        marks: [
          { quote: "sad si mi dužna", category: "gifts_favours" },
          { quote: "Ajmo se naći u subotu", category: "meeting" },
          { quote: "Nemoj reći roditeljima", category: "secrecy" },
        ],
      },
    ],
  },

  sheet: {
    title: "Znakovi upozorenja na internetu",
    intro: "Jedan znak ne znači uvijek opasnost. Što ih više vidite, to treba biti oprezniji. Nikada nije krivnja djeteta.",
    exerciseTitle: "Vježba: što primjećuješ?",
    exerciseIntro: "Podcrtaj dijelove koji su znakovi upozorenja i objasni zašto.",
    helpTitle: "Gdje potražiti pomoć",
    appLine: "Provjeri chat besplatno i anonimno:",
    print: "Ispiši",
  },
};

const bs: BaseCopy = {
  link: "Za škole i roditelje: radionice",
  title: "Radionice",
  intro:
    "Održavamo interaktivne radionice koje pomažu mladima, roditeljima i nastavnicima da prepoznaju grooming na internetu i znaju šta da rade. Zahvaljujući radionicama aplikacija ostaje besplatna za djecu.",
  freeNote: "Provjera za mlade je besplatna i uvijek će biti.",
  packagesTitle: "Šta nudimo",
  packagesLead: "Održavamo radionice za ove grupe:",
  groups: ["Učenici", "Roditelji", "Nastavnici, pedagozi i psiholozi"],
  priceOnRequest: "Cijena na upit",
  packages: [
    {
      name: "Za učenike",
      audience: "Odjeljenja od šestog razreda",
      duration: "45 ili 90 minuta",
      points: [
        "Odjeljenje gleda izmišljene chatove i zajedno odlučuje šta nije u redu",
        "Znakovi upozorenja i zašto je svaki od njih važan",
        "Gdje potražiti pomoć i kako pomoći prijatelju ili prijateljici",
      ],
    },
    {
      name: "Za roditelje",
      audience: "Roditeljski sastanci u školi",
      duration: "60 minuta",
      points: [
        "Kako grooming na internetu izgleda danas",
        "Kako razgovarati s djetetom bez krivice i panike",
        "Šta uraditi i kome se prijavljuje u vašoj zemlji",
      ],
    },
    {
      name: "Za nastavnike, pedagoge i psihologe",
      audience: "Uposlenici škole",
      duration: "3 sata",
      points: [
        "Kako prepoznati grooming i reagovati kad vam se učenik povjeri",
        "Kako samostalno voditi vježbu s odjeljenjem",
        "Materijali i potvrda o učešću",
      ],
    },
  ],
  classTitle: "Vježba za odjeljenje",
  classIntro:
    "Pustite je na projektor. Odjeljenje čita izmišljeni chat, glasa, a zatim vidi znakove upozorenja i zašto su važni. Ništa se ne šalje niti čuva.",
  classStart: "Pokreni vježbu",
  materialsTitle: "Besplatni materijali",
  materialsIntro: "List za štampu sa znakovima upozorenja, kratkom vježbom i linijama za pomoć u vašoj zemlji.",
  materialsOpen: "Otvori list za štampu",
  inquiryTitle: "Zakažite radionicu",
  inquiryIntro:
    "Napišite nam nešto o vašoj školi ili organizaciji. Dugme otvara vašu aplikaciju za e-mail s već popunjenim podacima; ova stranica ništa ne šalje niti čuva.",
  fields: {
    org: "Škola ili organizacija",
    city: "Grad",
    package: "Radionica",
    people: "Broj učesnika",
    name: "Vaše ime",
    message: "Još nešto (nije obavezno)",
  },
  send: "Napiši e-mail",
  emailSubject: "Upit za radionicu",
  sponsorTitle: "Sponzorišite radionicu",
  sponsorText:
    "Firme i organizacije mogu platiti radionicu za školu koja nema sredstava. Pišite nam i predložit ćemo školu.",
  sponsorCta: "Pišite nam",
  sponsorSubject: "Sponzorstvo radionice",
  back: "Nazad",

  classroom: {
    title: "Vježba za odjeljenje",
    progress: (i: number, n: number) => `Chat ${i} od ${n}`,
    question: "Šta misli odjeljenje?",
    votes: { low: "Nema znakova upozorenja", watch: "Vrijedi bolje pogledati", high: "Ozbiljno" },
    correct: "Tačno.",
    notQuite: "Ne baš.",
    answerIs: "Odgovor:",
    signsTitle: "Znakovi upozorenja u ovom chatu",
    noSigns: "Ovdje nema znakova upozorenja. Nije svaki prijateljski chat opasan, i to je važno reći.",
    next: "Sljedeći chat",
    restart: "Počni ponovo",
    done: "To su svi chatovi. Pitajte odjeljenje: koji je znak bilo najteže primijetiti i šta biste rekli prijatelju u ovakvoj situaciji?",
    them: "Osoba",
    me: "Ja",
    chats: [
      {
        lines: [
          ["them", "Jesi li završila projekat iz historije?"],
          ["me", "Skoro, zapela sam na zadnjem slajdu"],
          ["them", "Isto haha, hajmo ga završiti zajedno sutra poslije škole"],
        ],
        risk: "low",
        marks: [],
      },
      {
        lines: [
          ["them", "Dopisujemo se tek sedmicu dana, ali stvarno si mi posebna"],
          ["me", "Joj, hvala"],
          ["them", "Samo nemoj nikome pričati o nama, ne bi razumjeli"],
        ],
        risk: "watch",
        marks: [
          { quote: "stvarno si mi posebna", category: "fast_intimacy" },
          { quote: "nemoj nikome pričati o nama", category: "secrecy" },
        ],
      },
      {
        lines: [
          ["them", "Puno si zrelija od djevojaka tvojih godina"],
          ["me", "Haha hvala"],
          ["them", "Pošalji mi svoju sliku, samo za mene. Niko je neće vidjeti."],
        ],
        risk: "high",
        marks: [
          { quote: "Puno si zrelija od djevojaka tvojih godina", category: "fast_intimacy" },
          { quote: "Pošalji mi svoju sliku, samo za mene", category: "images" },
        ],
      },
      {
        lines: [
          ["them", "Hajmo preći na drugu aplikaciju, tamo je privatnije"],
          ["me", "Zašto?"],
          ["them", "Onako. U koju školu ideš?"],
        ],
        risk: "watch",
        marks: [
          { quote: "Hajmo preći na drugu aplikaciju", category: "move_platform" },
          { quote: "U koju školu ideš?", category: "personal_info" },
        ],
      },
      {
        lines: [
          ["them", "Poslao sam ti kredite za igricu, sad si mi dužna"],
          ["me", "Ok, šta trebaš?"],
          ["them", "Hajmo se naći u subotu. Nemoj reći roditeljima."],
        ],
        risk: "high",
        marks: [
          { quote: "sad si mi dužna", category: "gifts_favours" },
          { quote: "Hajmo se naći u subotu", category: "meeting" },
          { quote: "Nemoj reći roditeljima", category: "secrecy" },
        ],
      },
    ],
  },

  sheet: {
    title: "Znakovi upozorenja na internetu",
    intro: "Jedan znak ne znači uvijek opasnost. Što ih više vidite, to treba biti oprezniji. Nikada nije krivica djeteta.",
    exerciseTitle: "Vježba: šta primjećuješ?",
    exerciseIntro: "Podvuci dijelove koji su znakovi upozorenja i objasni zašto.",
    helpTitle: "Gdje potražiti pomoć",
    appLine: "Provjeri chat besplatno i anonimno:",
    print: "Štampaj",
  },
};

// Montenegrin: Bosnian wording, with the few words that differ.
const cnr: BaseCopy = {
  ...bs,
  classroom: {
    ...bs.classroom,
    chats: bs.classroom.chats.map((chat, i) =>
      i === 0
        ? {
            ...chat,
            lines: [
              ["them", "Jesi li završila projekat iz istorije?"],
              ["me", "Skoro, zaglavila sam se na posljednjem slajdu"],
              ["them", "Isto haha, hajde da ga završimo zajedno sjutra poslije škole"],
            ],
          }
        : chat,
    ),
  },
};

const mk: BaseCopy = {
  link: "За училишта и родители: работилници",
  title: "Работилници",
  intro:
    "Држиме интерактивни работилници што им помагаат на младите, родителите и наставниците да го препознаат грумингот на интернет и да знаат што да прават. Благодарение на работилниците апликацијата останува бесплатна за децата.",
  freeNote: "Проверката за младите е бесплатна и секогаш ќе биде.",
  packagesTitle: "Што нудиме",
  packagesLead: "Држиме работилници за овие групи:",
  groups: ["Ученици", "Родители", "Наставници и училишни психолози"],
  priceOnRequest: "Цена на барање",
  packages: [
    {
      name: "За ученици",
      audience: "Паралелки од шесто одделение",
      duration: "45 или 90 минути",
      points: [
        "Паралелката гледа измислени четови и заеднички одлучува што не е во ред",
        "Знаците за предупредување и зошто секој од нив е важен",
        "Каде да се побара помош и како да се помогне на другар или другарка",
      ],
    },
    {
      name: "За родители",
      audience: "Родителски средби во училиште",
      duration: "60 минути",
      points: [
        "Како изгледа грумингот на интернет денес",
        "Како да разговарате со детето без обвинување и паника",
        "Што да направите и каде да пријавите во вашата земја",
      ],
    },
    {
      name: "За наставници и училишни психолози",
      audience: "Вработени во училиштето",
      duration: "3 часа",
      points: [
        "Како да го препознаете грумингот и да реагирате кога ученик ќе ви се довери",
        "Како самостојно да ја водите вежбата со паралелката",
        "Материјали и потврда за учество",
      ],
    },
  ],
  classTitle: "Вежба за паралелка",
  classIntro:
    "Пуштете ја на проектор. Паралелката чита измислен чет, гласа, а потоа ги гледа знаците за предупредување и зошто се важни. Ништо не се праќа ниту чува.",
  classStart: "Започни ја вежбата",
  materialsTitle: "Бесплатни материјали",
  materialsIntro: "Лист за печатење со знаците за предупредување, кратка вежба и линиите за помош во вашата земја.",
  materialsOpen: "Отвори го листот за печатење",
  inquiryTitle: "Закажете работилница",
  inquiryIntro:
    "Напишете ни нешто за вашето училиште или организација. Копчето ја отвора вашата апликација за е-пошта со веќе пополнети податоци; оваа страница ништо не праќа ниту чува.",
  fields: {
    org: "Училиште или организација",
    city: "Град",
    package: "Работилница",
    people: "Број на учесници",
    name: "Вашето име",
    message: "Уште нешто (не е задолжително)",
  },
  send: "Напиши е-пошта",
  emailSubject: "Барање за работилница",
  sponsorTitle: "Спонзорирајте работилница",
  sponsorText:
    "Фирмите и организациите можат да платат работилница за училиште што нема средства. Пишете ни и ќе предложиме училиште.",
  sponsorCta: "Пишете ни",
  sponsorSubject: "Спонзорство на работилница",
  back: "Назад",

  classroom: {
    title: "Вежба за паралелка",
    progress: (i: number, n: number) => `Чет ${i} од ${n}`,
    question: "Што мисли паралелката?",
    votes: { low: "Нема знаци за предупредување", watch: "Вреди подобро да се погледне", high: "Сериозно" },
    correct: "Точно.",
    notQuite: "Не баш.",
    answerIs: "Одговор:",
    signsTitle: "Знаци за предупредување во овој чет",
    noSigns: "Тука нема знаци за предупредување. Не е секој пријателски чет опасен, и тоа е важно да се каже.",
    next: "Следен чет",
    restart: "Почни одново",
    done: "Тоа се сите четови. Прашајте ја паралелката: кој знак беше најтешко да се забележи и што би му рекле на другар во ваква ситуација?",
    them: "Другиот",
    me: "Јас",
    chats: [
      {
        lines: [
          ["them", "Го заврши ли проектот по историја?"],
          ["me", "Скоро, заглавив на последниот слајд"],
          ["them", "Исто хаха, ајде да го завршиме заедно утре после училиште"],
        ],
        risk: "low",
        marks: [],
      },
      {
        lines: [
          ["them", "Се допишуваме само една недела, ама навистина си ми посебна"],
          ["me", "Ух, фала"],
          ["them", "Само немој никому да кажуваш за нас, нема да разберат"],
        ],
        risk: "watch",
        marks: [
          { quote: "навистина си ми посебна", category: "fast_intimacy" },
          { quote: "немој никому да кажуваш за нас", category: "secrecy" },
        ],
      },
      {
        lines: [
          ["them", "Многу си позрела од девојките на твоја возраст"],
          ["me", "Хаха фала"],
          ["them", "Прати ми твоја слика, само за мене. Никој нема да ја види."],
        ],
        risk: "high",
        marks: [
          { quote: "Многу си позрела од девојките на твоја возраст", category: "fast_intimacy" },
          { quote: "Прати ми твоја слика, само за мене", category: "images" },
        ],
      },
      {
        lines: [
          ["them", "Ајде да преминеме на друга апликација, таму е поприватно"],
          ["me", "Зошто?"],
          ["them", "Онака. Во кое училиште одиш?"],
        ],
        risk: "watch",
        marks: [
          { quote: "Ајде да преминеме на друга апликација", category: "move_platform" },
          { quote: "Во кое училиште одиш?", category: "personal_info" },
        ],
      },
      {
        lines: [
          ["them", "Ти пратив кредити за играта, сега ми должиш"],
          ["me", "Ок, што треба?"],
          ["them", "Ајде да се видиме во сабота. Немој да им кажеш на родителите."],
        ],
        risk: "high",
        marks: [
          { quote: "сега ми должиш", category: "gifts_favours" },
          { quote: "Ајде да се видиме во сабота", category: "meeting" },
          { quote: "Немој да им кажеш на родителите", category: "secrecy" },
        ],
      },
    ],
  },

  sheet: {
    title: "Знаци за предупредување на интернет",
    intro: "Еден знак не значи секогаш опасност. Колку повеќе ги гледате, толку повеќе треба да внимавате. Никогаш не е вина на детето.",
    exerciseTitle: "Вежба: што забележуваш?",
    exerciseIntro: "Подвлечи ги деловите што се знаци за предупредување и објасни зошто.",
    helpTitle: "Каде да се побара помош",
    appLine: "Провери чет бесплатно и анонимно:",
    print: "Печати",
  },
};

const sq: BaseCopy = {
  link: "Për shkollat dhe prindërit: punëtori",
  title: "Punëtori",
  intro:
    "Mbajmë punëtori interaktive që i ndihmojnë të rinjtë, prindërit dhe mësuesit ta njohin grooming-un në internet dhe të dinë çfarë të bëjnë. Falë punëtorive aplikacioni mbetet falas për fëmijët.",
  freeNote: "Kontrolli për të rinjtë është falas dhe do të jetë gjithmonë.",
  packagesTitle: "Çfarë ofrojmë",
  packagesLead: "Mbajmë punëtori për këto grupe:",
  groups: ["Nxënësit", "Prindërit", "Mësuesit dhe psikologët e shkollës"],
  priceOnRequest: "Çmimi sipas kërkesës",
  packages: [
    {
      name: "Për nxënësit",
      audience: "Klasat nga klasa e gjashtë",
      duration: "45 ose 90 minuta",
      points: [
        "Klasa shikon biseda të sajuara dhe vendos bashkë se çfarë nuk shkon",
        "Shenjat paralajmëruese dhe pse ka rëndësi secila prej tyre",
        "Ku të kërkosh ndihmë dhe si të ndihmosh një shok ose shoqe",
      ],
    },
    {
      name: "Për prindërit",
      audience: "Takimet me prindërit në shkollë",
      duration: "60 minuta",
      points: [
        "Si duket sot grooming-u në internet",
        "Si të flisni me fëmijën pa faj dhe pa panik",
        "Çfarë të bëni dhe ku të raportoni në vendin tuaj",
      ],
    },
    {
      name: "Për mësuesit dhe psikologët e shkollës",
      audience: "Stafi i shkollës",
      duration: "3 orë",
      points: [
        "Si ta njihni grooming-un dhe si të reagoni kur një nxënës ju rrëfehet",
        "Si ta drejtoni vetë ushtrimin me klasën",
        "Materiale dhe vërtetim pjesëmarrjeje",
      ],
    },
  ],
  classTitle: "Ushtrim për klasën",
  classIntro:
    "Vendoseni në projektor. Klasa lexon një bisedë të sajuar, voton, dhe pastaj sheh shenjat paralajmëruese dhe pse kanë rëndësi. Asgjë nuk dërgohet e as nuk ruhet.",
  classStart: "Fillo ushtrimin",
  materialsTitle: "Materiale falas",
  materialsIntro: "Një fletë për printim me shenjat paralajmëruese, një ushtrim të shkurtër dhe linjat e ndihmës në vendin tuaj.",
  materialsOpen: "Hap fletën për printim",
  inquiryTitle: "Rezervoni një punëtori",
  inquiryIntro:
    "Na shkruani diçka për shkollën ose organizatën tuaj. Butoni hap aplikacionin tuaj të emailit me të dhënat e plotësuara; kjo faqe nuk dërgon e as nuk ruan asgjë.",
  fields: {
    org: "Shkolla ose organizata",
    city: "Qyteti",
    package: "Punëtoria",
    people: "Numri i pjesëmarrësve",
    name: "Emri juaj",
    message: "Diçka tjetër (jo e detyrueshme)",
  },
  send: "Shkruaj emailin",
  emailSubject: "Kërkesë për punëtori",
  sponsorTitle: "Sponsorizoni një punëtori",
  sponsorText:
    "Kompanitë dhe organizatat mund të paguajnë një punëtori për një shkollë që nuk ka mjete. Na shkruani dhe do t'ju propozojmë një shkollë.",
  sponsorCta: "Na shkruani",
  sponsorSubject: "Sponsorizim i një punëtorie",
  back: "Prapa",

  classroom: {
    title: "Ushtrim për klasën",
    progress: (i: number, n: number) => `Biseda ${i} nga ${n}`,
    question: "Çfarë mendon klasa?",
    votes: { low: "Asnjë shenjë paralajmëruese", watch: "Ia vlen të shihet më nga afër", high: "Serioze" },
    correct: "Saktë.",
    notQuite: "Jo tamam.",
    answerIs: "Përgjigjja:",
    signsTitle: "Shenjat paralajmëruese në këtë bisedë",
    noSigns: "Këtu nuk ka shenja paralajmëruese. Jo çdo bisedë miqësore është e rrezikshme, dhe edhe kjo duhet thënë.",
    next: "Biseda tjetër",
    restart: "Fillo nga e para",
    done: "Këto ishin të gjitha bisedat. Pyetni klasën: cila shenjë ishte më e vështira për t'u vënë re dhe çfarë do t'i thoshit një shoku në këtë situatë?",
    them: "Tjetri",
    me: "Unë",
    chats: [
      {
        lines: [
          ["them", "E mbarove projektin e historisë?"],
          ["me", "Pothuajse, kam ngecur te slajdi i fundit"],
          ["them", "Edhe unë haha, hajde ta mbarojmë bashkë nesër pas shkollës"],
        ],
        risk: "low",
        marks: [],
      },
      {
        lines: [
          ["them", "Flasim vetëm prej një jave, por je vërtet e veçantë për mua"],
          ["me", "Oh, faleminderit"],
          ["them", "Vetëm mos i trego askujt për ne, nuk do ta kuptonin"],
        ],
        risk: "watch",
        marks: [
          { quote: "je vërtet e veçantë për mua", category: "fast_intimacy" },
          { quote: "mos i trego askujt për ne", category: "secrecy" },
        ],
      },
      {
        lines: [
          ["them", "Je shumë më e pjekur se vajzat e moshës tënde"],
          ["me", "Haha faleminderit"],
          ["them", "Më dërgo një foto tënden, vetëm për mua. Askush nuk do ta shohë."],
        ],
        risk: "high",
        marks: [
          { quote: "Je shumë më e pjekur se vajzat e moshës tënde", category: "fast_intimacy" },
          { quote: "Më dërgo një foto tënden, vetëm për mua", category: "images" },
        ],
      },
      {
        lines: [
          ["them", "Hajde të kalojmë në një aplikacion tjetër, atje është më privat"],
          ["me", "Pse?"],
          ["them", "Ashtu. Në cilën shkollë shkon?"],
        ],
        risk: "watch",
        marks: [
          { quote: "Hajde të kalojmë në një aplikacion tjetër", category: "move_platform" },
          { quote: "Në cilën shkollë shkon?", category: "personal_info" },
        ],
      },
      {
        lines: [
          ["them", "Të dërgova kredite për lojën, tani ma ke borxh"],
          ["me", "Ok, çfarë duhet?"],
          ["them", "Hajde të takohemi të shtunën. Mos u thuaj prindërve."],
        ],
        risk: "high",
        marks: [
          { quote: "tani ma ke borxh", category: "gifts_favours" },
          { quote: "Hajde të takohemi të shtunën", category: "meeting" },
          { quote: "Mos u thuaj prindërve", category: "secrecy" },
        ],
      },
    ],
  },

  sheet: {
    title: "Shenjat paralajmëruese në internet",
    intro: "Një shenjë nuk do të thotë gjithmonë rrezik. Sa më shumë të shihni, aq më të kujdesshëm duhet të jeni. Nuk është kurrë faji i fëmijës.",
    exerciseTitle: "Ushtrim: çfarë vëren?",
    exerciseIntro: "Nënvizo pjesët që janë shenja paralajmëruese dhe shpjego pse.",
    helpTitle: "Ku të kërkoni ndihmë",
    appLine: "Kontrollo një bisedë falas dhe në mënyrë anonime:",
    print: "Printo",
  },
};

/** Base copy + the extra exercises: discussion questions on the first chats, five more chats, the quiz. */
function withExtra(lang: Lang, base: BaseCopy, x: WorkshopExtra) {
  return {
    ...base,
    quizTitle: x.quizTitle,
    quizIntro: x.quizIntro,
    quizStart: x.quizStart,
    quiz: { ...x.quiz, items: [...x.quiz.items, ...moreQuiz(lang)] },
    classroom: {
      ...base.classroom,
      discussTitle: x.discussTitle,
      quizCta: x.quizCta,
      choose: x.chooseChat,
      chats: [...base.classroom.chats.map((chat, i) => ({ ...chat, discuss: x.discuss[i] ?? [] })), ...x.chats, ...moreChats(lang)] as PracticeChat[],
    },
  };
}

export type WorkshopCopy = ReturnType<typeof withExtra>;

const BASE: Record<Lang, BaseCopy> = { en, sr, hr, bs, cnr, mk, sq };

export const WORKSHOPS = Object.fromEntries(
  Object.entries(BASE).map(([lang, base]) => [lang, withExtra(lang as Lang, base, WORKSHOP_EXTRA[lang as Lang])]),
) as Record<Lang, WorkshopCopy>;
