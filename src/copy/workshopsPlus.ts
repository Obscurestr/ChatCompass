// Workshops, part 3 (FR-027b/c): branching scenarios, lesson plan, certificate, parent-meeting slides,
// glossary, and the extra controls of the class exercise. Made-up stories. Native-speaker review pending (T048).

import type { Lang } from "../i18n/locales";

export type Verdict = "good" | "ok" | "risky";

export interface Choice {
  label: string;
  verdict: Verdict;
  feedback: string;
}

export interface Scenario {
  title: string;
  intro: string;
  steps: Array<{ text: string; choices: Choice[] }>;
  takeaway: string;
}

const en = {
  // links on the workshops page
  cards: {
    scenarios: { title: "What would you do?", text: "Three short stories. At each step the class chooses what to do and sees what happens.", cta: "Start the stories" },
    plan: { title: "Lesson plan and certificate", text: "A 45-minute plan for teachers, step by step, and a printable certificate of participation.", cta: "Open the lesson plan", cta2: "Make a certificate" },
    parents: { title: "Presentation for parents", text: "Slides for a parent meeting, with the helplines in your country.", cta: "Start the presentation" },
    glossary: { title: "Glossary", text: "Grooming, sextortion, catfishing and other words, explained simply.", cta: "Open the glossary" },
  },

  scenarios: {
    title: "What would you do?",
    intro: "Read each step aloud. The class chooses, then you see what happens and why.",
    start: "Start",
    next: "Next step",
    finish: "See the summary",
    again: "Choose another story",
    step: (i: number, n: number) => `Step ${i} of ${n}`,
    verdicts: { good: "Good choice", ok: "Not bad, but…", risky: "Risky" },
    remember: "Remember",
    list: [
      {
        title: "The new follower",
        intro: "Someone you don't know follows you and starts chatting. They say they're 16 and go to a school in another town.",
        steps: [
          {
            text: "After a few days they write: \"You're so mature. Let's keep our chats just between us.\"",
            choices: [
              { label: "Agree, it feels special.", verdict: "risky", feedback: "Secrets with someone you've just met are a warning sign. Someone who cares about you won't ask you to hide your chats." },
              { label: "Ask why it has to be a secret, and tell a friend.", verdict: "good", feedback: "Good. Saying it out loud to someone you trust breaks the secrecy." },
              { label: "Ignore that part and keep chatting.", verdict: "ok", feedback: "Understandable, but keep an eye on it. If it comes up again, talk to someone." },
            ],
          },
          {
            text: "They ask for a photo \"just for them\" and promise nobody else will see it.",
            choices: [
              { label: "Send one, they seem nice.", verdict: "risky", feedback: "Once a photo is sent, you can't control where it goes. If someone misuses it, it's never your fault, but it's safest not to send." },
              { label: "Say no and stop replying.", verdict: "ok", feedback: "A good start. Telling an adult you trust as well makes it safer." },
              { label: "Say no, take screenshots and tell an adult you trust.", verdict: "good", feedback: "That's the strongest move: you protect yourself and get help." },
            ],
          },
          {
            text: "They get angry: \"If you don't send it, I'll tell everyone you're fake.\"",
            choices: [
              { label: "Send a photo so they stop.", verdict: "risky", feedback: "Giving in usually leads to more demands. This is pressure, and it's not your fault." },
              { label: "Block them straight away, without saving anything.", verdict: "ok", feedback: "Blocking is fine, but save screenshots first. They help adults and the police." },
              { label: "Save screenshots, block and report them, and tell an adult.", verdict: "good", feedback: "Exactly. You did everything you could, and help is on its way." },
            ],
          },
        ],
        takeaway: "Secrets, photo requests and pressure together are a serious warning sign. You can always say no, save the evidence and ask for help.",
      },
      {
        title: "The gaming friend",
        intro: "You've been playing an online game with someone for weeks. They're funny and help you win.",
        steps: [
          {
            text: "They send you game credits and write: \"Now you owe me one.\"",
            choices: [
              { label: "Thank them and promise to pay them back however they want.", verdict: "risky", feedback: "A gift that creates a debt is a warning sign. You don't owe anyone anything for a gift." },
              { label: "Say thanks, but that you don't owe anything.", verdict: "good", feedback: "Good. A real gift has no conditions." },
              { label: "Return the credits without saying anything.", verdict: "ok", feedback: "That works too. If they get annoyed, that tells you something." },
            ],
          },
          {
            text: "They want to move to another app \"where the game can't read our messages\".",
            choices: [
              { label: "Move, it's just an app.", verdict: "risky", feedback: "Moving to a more private app is a common way to take you where nobody else can see the chat." },
              { label: "Stay in the game chat and ask why.", verdict: "good", feedback: "Good. You keep the conversation where others can see it." },
              { label: "Move, but tell a friend about it.", verdict: "ok", feedback: "Better than telling nobody, but the safest choice is to stay where you are." },
            ],
          },
          {
            text: "They say they live nearby and want to meet: \"Don't tell your parents, they'd ruin it.\"",
            choices: [
              { label: "Go, but take a friend.", verdict: "risky", feedback: "Even with a friend, a secret meeting with someone from the internet is dangerous." },
              { label: "Say no and tell a parent or another adult you trust.", verdict: "good", feedback: "That's the right call. A secret meeting is one of the most serious warning signs." },
              { label: "Say \"maybe later\".", verdict: "ok", feedback: "You haven't agreed, which is good. Tell an adult now, because they'll probably ask again." },
            ],
          },
        ],
        takeaway: "Gifts with strings, moving to private apps and secret meetings are classic steps of grooming. Don't meet, don't share your location, and talk to an adult.",
      },
      {
        title: "Helping a friend",
        intro: "Your friend shows you a chat. Someone older keeps telling her she's special and asks her to keep it secret.",
        steps: [
          {
            text: "Your friend says: \"Promise you won't tell anyone.\"",
            choices: [
              { label: "Promise. It's her business.", verdict: "risky", feedback: "Some secrets keep a friend in danger. Her safety matters more than the promise." },
              { label: "Say you care about her and that this worries you.", verdict: "good", feedback: "Good. Show you're on her side, without judging." },
              { label: "Laugh it off.", verdict: "ok", feedback: "She might feel she can't talk to you. Take her seriously." },
            ],
          },
          {
            text: "She's scared she'll get into trouble if adults find out.",
            choices: [
              { label: "Tell her it's not her fault and offer to go with her to an adult.", verdict: "good", feedback: "That helps most: she isn't alone, and it isn't her fault." },
              { label: "Tell her it was stupid to chat with him.", verdict: "risky", feedback: "Blame makes people hide things. It's never the young person's fault." },
              { label: "Tell her to just block him and forget it.", verdict: "ok", feedback: "Blocking helps, but an adult should know, especially because he asked for secrecy." },
            ],
          },
          {
            text: "She still doesn't want to tell anyone.",
            choices: [
              { label: "Do nothing.", verdict: "risky", feedback: "If you think she's in danger, it's okay to get help, even if she's upset at first." },
              { label: "Talk to an adult you trust yourself, or call a helpline.", verdict: "good", feedback: "That's being a real friend. Helplines can advise you too." },
              { label: "Post about it in the class group.", verdict: "risky", feedback: "That can hurt her and spread her private things. Talk to an adult instead." },
            ],
          },
        ],
        takeaway: "You can help a friend: listen, don't blame, and bring in an adult you trust or a helpline.",
      },
    ] as Scenario[],
  },

  plan: {
    title: "Lesson plan: 45-minute workshop",
    goalsTitle: "Goals",
    goals: ["Recognise the warning signs of online grooming", "Know how to respond: say no, save evidence, block, report", "Know where to get help"],
    stepsTitle: "Step by step",
    steps: [
      { time: "0–5 min", title: "Warm-up", text: "Ask: who chats with people they've only met online? Hands up, no names. Say clearly that nobody will be blamed today." },
      { time: "5–15 min", title: "Class exercise", text: "Show 3–4 chats on the projector, mixing harmless and serious ones. Let the class vote, then reveal the answer and ask the questions under it." },
      { time: "15–25 min", title: "What would you do?", text: "Play one story. At each step, ask two or three students to explain their choice before you reveal the outcome." },
      { time: "25–33 min", title: "True or false", text: "Pick 6–8 statements from the quiz. Spend most time on the ones that surprise the class." },
      { time: "33–40 min", title: "Where to get help", text: "Show the helplines for your country and the ready-made messages for telling an adult." },
      { time: "40–45 min", title: "Wrap-up", text: "Each student names one warning sign and one person they could talk to. Hand out the printable sheet." },
    ],
    tipsTitle: "For the teacher",
    tips: [
      "Never ask students to share their own chats in front of the class.",
      "If a student tells you something afterwards: listen calmly, thank them, don't promise to keep it secret, and follow your school's child-protection procedure.",
      "Keep the tone calm: no scary stories and no blame.",
      "Mixed groups work well. Remind the class that boys are targeted too.",
    ],
    materials: "You need: a projector or large screen, this app, and the printable sheet.",
    print: "Print",
  },

  certificate: {
    title: "Certificate",
    nameLabel: "Name on the certificate",
    namePlaceholder: "First and last name",
    note: "The name is only shown on this screen. It is not saved anywhere.",
    heading: "Certificate of participation",
    body: "took part in the workshop",
    workshop: "Recognising online grooming",
    dateLabel: "Date",
    signature: "Workshop leader",
    print: "Print",
  },

  parents: {
    title: "Presentation for parents",
    prev: "Previous",
    next: "Next",
    fullscreen: "Full screen",
    counter: (i: number, n: number) => `${i} / ${n}`,
    slides: {
      cover: { title: "Keeping children safe online", sub: "A short guide for parents" },
      what: { title: "What is grooming?", text: "Someone builds trust with a child or teenager online in order to exploit them, often sexually. It usually starts with attention, compliments and gifts, not with anything that looks dangerous." },
      how: { title: "How it usually goes", points: ["Attention, compliments and gifts", "Secrets and moving to private apps", "Requests for photos or to meet", "Pressure, threats and blame"] },
      signs: { title: "Warning signs in a chat" },
      home: { title: "What you might notice at home", points: ["More secretive with the phone, hiding the screen", "New gifts, credits or money from an unclear source", "Mood changes after being online", "A new \"friend\" you never get to meet"] },
      talk: { title: "How to talk about it", points: ["Stay calm and thank them for telling you", "Don't blame, and don't take the phone away as a punishment", "Ask open questions: \"What happened? How did it feel?\"", "Save the evidence. Don't forward sexual images, not even as proof"] },
      report: { title: "Where to get help", text: "Call the helpline or the police. Save screenshots first." },
      app: { title: "ChatCompass", text: "Young people can check a chat for free and anonymously. Nothing is stored.", url: "chatcompass.vercel.app" },
    },
  },

  glossary: {
    title: "Glossary",
    intro: "Words you'll hear when talking about online safety, explained simply.",
    terms: [
      { term: "Grooming", def: "Building trust with a child or teenager in order to exploit them, often sexually. It happens step by step." },
      { term: "Sextortion", def: "Blackmail with intimate photos or videos: \"Send more, or I'll share these.\"" },
      { term: "Catfishing", def: "Pretending to be someone else online, with fake photos, a fake name or a fake age." },
      { term: "Moving to a private app", def: "Taking a conversation from a public app to a private or encrypted one, where nobody else can see it." },
      { term: "Love bombing", def: "Lots of attention, compliments and affection very fast, to create closeness quickly." },
      { term: "Isolation", def: "Turning someone against their friends and family, so they rely only on you." },
      { term: "Location sharing", def: "Features that show where you are, such as Snap Map or live location. Best kept off or limited to people you know." },
      { term: "Screenshot", def: "A picture of the screen that shows what happened. Save one before blocking someone; it's evidence." },
      { term: "Reporting", def: "Telling the app, a helpline or the police about harmful behaviour. You can report even after blocking." },
    ],
  },

  // extra controls in the class exercise
  exercise: {
    find: "Find the signs first",
    findHint: "Tap the words that worry you, then vote.",
    found: (n: number, total: number) => `You found ${n} of ${total} warning signs.`,
    missed: "Missed:",
    ageAll: "All ages",
    ageYounger: "Ages 10–12",
    ageNote: "For ages 10–12, chats about sexual photos and blackmail are left out.",
    fullscreen: "Full screen",
  },
  back: "Back to workshops",
};

export type WorkshopPlus = typeof en;

const sr: WorkshopPlus = {
  cards: {
    scenarios: { title: "Šta je najbolje uraditi?", text: "Tri kratke priče. U svakom koraku odeljenje bira šta da uradi i vidi šta se dešava.", cta: "Pokreni priče" },
    plan: { title: "Plan časa i potvrda", text: "Plan radionice od 45 minuta za nastavnike, korak po korak, i potvrda o učešću za štampu.", cta: "Otvori plan časa", cta2: "Napravi potvrdu" },
    parents: { title: "Prezentacija za roditelje", text: "Slajdovi za roditeljski sastanak, sa linijama za pomoć u vašoj zemlji.", cta: "Pokreni prezentaciju" },
    glossary: { title: "Rečnik pojmova", text: "Grooming, sextortion, catfishing i druge reči, jednostavno objašnjene.", cta: "Otvori rečnik" },
  },
  scenarios: {
    title: "Šta je najbolje uraditi?",
    intro: "Pročitajte svaki korak naglas. Odeljenje bira, a onda vidite šta se dešava i zašto.",
    start: "Počni",
    next: "Sledeći korak",
    finish: "Pogledaj rezime",
    again: "Izaberi drugu priču",
    step: (i: number, n: number) => `Korak ${i} od ${n}`,
    verdicts: { good: "Dobar izbor", ok: "Nije loše, ali…", risky: "Rizično" },
    remember: "Zapamti",
    list: [
      {
        title: "Novi pratilac",
        intro: "Neko koga ne poznaješ počne da te prati i da ti piše. Kaže da ima 16 godina i da ide u školu u drugom gradu.",
        steps: [
          {
            text: "Posle nekoliko dana napiše: „Baš si zrela. Hajde da naše poruke ostanu samo između nas.“",
            choices: [
              { label: "Pristani, deluje posebno.", verdict: "risky", feedback: "Tajne sa nekim koga si tek upoznao/la su znak upozorenja. Neko kome je stalo do tebe ne traži da kriješ poruke." },
              { label: "Pitaj zašto mora da bude tajna i reci drugarici.", verdict: "good", feedback: "Dobro. Kad to izgovoriš nekome kome veruješ, tajna gubi moć." },
              { label: "Preskoči taj deo i nastavi da se dopisuješ.", verdict: "ok", feedback: "Razumljivo, ali obrati pažnju. Ako se ponovi, razgovaraj sa nekim." },
            ],
          },
          {
            text: "Traži sliku „samo za sebe“ i obećava da je niko drugi neće videti.",
            choices: [
              { label: "Pošalji, deluje fino.", verdict: "risky", feedback: "Kad se slika jednom pošalje, ne možeš da kontrolišeš gde će završiti. Ako je neko zloupotrebi, nikad nije tvoja krivica, ali je najsigurnije ne slati." },
              { label: "Reci „ne“ i prestani da odgovaraš.", verdict: "ok", feedback: "Dobar početak. Još je sigurnije ako kažeš i odrasloj osobi kojoj veruješ." },
              { label: "Reci „ne“, napravi skrinšotove i reci odrasloj osobi kojoj veruješ.", verdict: "good", feedback: "To je najjači potez: štitiš sebe i dobijaš pomoć." },
            ],
          },
          {
            text: "Naljuti se: „Ako ne pošalješ, reći ću svima da si lažna.“",
            choices: [
              { label: "Pošalji sliku da bi prestao.", verdict: "risky", feedback: "Popuštanje obično dovodi do novih zahteva. Ovo je pritisak i nije tvoja krivica." },
              { label: "Odmah ga blokiraj, bez čuvanja ičega.", verdict: "ok", feedback: "Blokiranje je u redu, ali prvo sačuvaj skrinšotove. Oni pomažu odraslima i policiji." },
              { label: "Sačuvaj skrinšotove, blokiraj ga i prijavi, i reci odrasloj osobi.", verdict: "good", feedback: "Tačno tako. Uradio/la si sve što si mogao/la i pomoć stiže." },
            ],
          },
        ],
        takeaway: "Tajne, traženje slika i pritisak zajedno su ozbiljan znak upozorenja. Uvek možeš da kažeš „ne“, sačuvaš dokaze i potražiš pomoć.",
      },
      {
        title: "Drug iz igrice",
        intro: "Nedeljama igraš onlajn igricu sa nekim. Zabavan je i pomaže ti da pobeđuješ.",
        steps: [
          {
            text: "Pošalje ti kredit za igricu i napiše: „Sad si mi dužna.“",
            choices: [
              { label: "Zahvali se i obećaj da ćeš mu vratiti kako god hoće.", verdict: "risky", feedback: "Poklon koji stvara dug je znak upozorenja. Za poklon nikome ništa ne duguješ." },
              { label: "Zahvali se, ali reci da ništa ne duguješ.", verdict: "good", feedback: "Dobro. Pravi poklon nema uslove." },
              { label: "Vrati kredit bez reči.", verdict: "ok", feedback: "I to može. Ako se naljuti, to ti nešto govori." },
            ],
          },
          {
            text: "Hoće da pređete na drugu aplikaciju „gde igrica ne može da čita naše poruke“.",
            choices: [
              { label: "Pređi, to je samo aplikacija.", verdict: "risky", feedback: "Prelazak na privatniju aplikaciju je čest način da te neko odvede tamo gde niko drugi ne vidi razgovor." },
              { label: "Ostani u četu igrice i pitaj zašto.", verdict: "good", feedback: "Dobro. Razgovor ostaje tamo gde ga i drugi mogu videti." },
              { label: "Pređi, ali reci drugarici.", verdict: "ok", feedback: "Bolje nego da ne kažeš nikome, ali je najsigurnije da ostaneš gde jesi." },
            ],
          },
          {
            text: "Kaže da živi u blizini i hoće da se vidite: „Nemoj da kažeš roditeljima, sve bi pokvarili.“",
            choices: [
              { label: "Idi, ali povedi drugaricu.", verdict: "risky", feedback: "I sa drugaricom, tajni susret sa nekim sa interneta je opasan." },
              { label: "Reci „ne“ i kaži roditelju ili drugoj odrasloj osobi kojoj veruješ.", verdict: "good", feedback: "To je prava odluka. Tajni susret je jedan od najozbiljnijih znakova upozorenja." },
              { label: "Reci „možda kasnije“.", verdict: "ok", feedback: "Nisi pristala, što je dobro. Ipak reci odrasloj osobi sada, jer će verovatno ponovo pitati." },
            ],
          },
        ],
        takeaway: "Pokloni sa uslovima, prelazak na privatne aplikacije i tajni susreti su tipični koraci groominga. Ne idi na susret, ne deli svoju lokaciju i razgovaraj sa odraslom osobom.",
      },
      {
        title: "Kako pomoći drugarici",
        intro: "Drugarica ti pokaže čet. Neko stariji joj stalno govori da je posebna i traži da sve ostane tajna.",
        steps: [
          {
            text: "Drugarica kaže: „Obećaj da nikome nećeš reći.“",
            choices: [
              { label: "Obećaj. To je njena stvar.", verdict: "risky", feedback: "Neke tajne drže drugaricu u opasnosti. Njena bezbednost je važnija od obećanja." },
              { label: "Reci da ti je stalo do nje i da te ovo brine.", verdict: "good", feedback: "Dobro. Pokaži da si uz nju, bez osuđivanja." },
              { label: "Okreni na šalu.", verdict: "ok", feedback: "Može da pomisli da ne može da razgovara sa tobom. Shvati je ozbiljno." },
            ],
          },
          {
            text: "Plaši se da će upasti u nevolju ako odrasli saznaju.",
            choices: [
              { label: "Reci joj da nije njena krivica i ponudi da odete zajedno do odrasle osobe.", verdict: "good", feedback: "To najviše pomaže: nije sama i nije njena krivica." },
              { label: "Reci joj da je bilo glupo dopisivati se sa njim.", verdict: "risky", feedback: "Krivica tera ljude da kriju stvari. Nikad nije krivica mlade osobe." },
              { label: "Reci joj da ga samo blokira i zaboravi.", verdict: "ok", feedback: "Blokiranje pomaže, ali odrasla osoba treba da zna, naročito jer je tražio tajnost." },
            ],
          },
          {
            text: "I dalje ne želi nikome da kaže.",
            choices: [
              { label: "Ne radi ništa.", verdict: "risky", feedback: "Ako misliš da je u opasnosti, u redu je da potražiš pomoć, čak i ako se ona u početku naljuti." },
              { label: "Sama razgovaraj sa odraslom osobom kojoj veruješ ili pozovi liniju za pomoć.", verdict: "good", feedback: "To je pravo prijateljstvo. I tebi linije za pomoć mogu dati savet." },
              { label: "Napiši o tome u grupi odeljenja.", verdict: "risky", feedback: "To može da je povredi i da raširi njene privatne stvari. Umesto toga razgovaraj sa odraslom osobom." },
            ],
          },
        ],
        takeaway: "Možeš da pomogneš drugarici: saslušaj je, ne osuđuj i uključi odraslu osobu kojoj veruješ ili liniju za pomoć.",
      },
    ],
  },
  plan: {
    title: "Plan časa: radionica od 45 minuta",
    goalsTitle: "Ciljevi",
    goals: ["Prepoznati znake upozorenja za grooming na internetu", "Znati kako reagovati: reći „ne“, sačuvati dokaze, blokirati, prijaviti", "Znati gde potražiti pomoć"],
    stepsTitle: "Korak po korak",
    steps: [
      { time: "0–5 min", title: "Uvod", text: "Pitajte: ko se dopisuje sa ljudima koje zna samo preko interneta? Podignite ruke, bez imena. Jasno recite da danas niko neće biti okrivljen." },
      { time: "5–15 min", title: "Vežba za odeljenje", text: "Pokažite 3–4 četa na projektoru, i bezazlene i ozbiljne. Neka odeljenje glasa, zatim otkrijte odgovor i postavite pitanja ispod njega." },
      { time: "15–25 min", title: "Šta je najbolje uraditi?", text: "Prođite jednu priču. U svakom koraku zamolite dvoje ili troje učenika da objasne izbor pre nego što otkrijete ishod." },
      { time: "25–33 min", title: "Tačno ili netačno", text: "Izaberite 6–8 tvrdnji iz kviza. Najviše vremena posvetite onima koje iznenade odeljenje." },
      { time: "33–40 min", title: "Gde potražiti pomoć", text: "Pokažite linije za pomoć u vašoj zemlji i gotove poruke kojima se može reći odrasloj osobi." },
      { time: "40–45 min", title: "Završetak", text: "Svaki učenik navodi jedan znak upozorenja i jednu osobu kojoj može da se obrati. Podelite list za štampu." },
    ],
    tipsTitle: "Za nastavnika",
    tips: [
      "Nikad ne tražite od učenika da pred odeljenjem pokažu svoje četove.",
      "Ako vam se učenik posle poveri: saslušajte ga mirno, zahvalite mu, ne obećavajte tajnost i postupite po protokolu škole za zaštitu dece.",
      "Držite miran ton: bez strašnih priča i bez krivice.",
      "Mešovite grupe dobro funkcionišu. Podsetite odeljenje da su i momci mete.",
    ],
    materials: "Potrebno je: projektor ili veliki ekran, ova aplikacija i list za štampu.",
    print: "Odštampaj",
  },
  certificate: {
    title: "Potvrda",
    nameLabel: "Ime na potvrdi",
    namePlaceholder: "Ime i prezime",
    note: "Ime se prikazuje samo na ovom ekranu. Nigde se ne čuva.",
    heading: "Potvrda o učešću",
    body: "je učestvovao/la na radionici",
    workshop: "Prepoznavanje groominga na internetu",
    dateLabel: "Datum",
    signature: "Voditelj/ka radionice",
    print: "Odštampaj",
  },
  parents: {
    title: "Prezentacija za roditelje",
    prev: "Prethodni",
    next: "Sledeći",
    fullscreen: "Ceo ekran",
    counter: (i: number, n: number) => `${i} / ${n}`,
    slides: {
      cover: { title: "Bezbednost dece na internetu", sub: "Kratak vodič za roditelje" },
      what: { title: "Šta je grooming?", text: "Neko preko interneta gradi poverenje sa detetom ili tinejdžerom da bi ga iskoristio, često seksualno. Obično počinje pažnjom, komplimentima i poklonima, a ne nečim što deluje opasno." },
      how: { title: "Kako to obično ide", points: ["Pažnja, komplimenti i pokloni", "Tajne i prelazak na privatne aplikacije", "Traženje slika ili susreta", "Pritisak, pretnje i okrivljavanje"] },
      signs: { title: "Znaci upozorenja u četu" },
      home: { title: "Šta možete primetiti kod kuće", points: ["Više skrivanja telefona i ekrana", "Novi pokloni, krediti ili novac nejasnog porekla", "Promene raspoloženja posle korišćenja interneta", "Novi „prijatelj“ koga nikad ne upoznate"] },
      talk: { title: "Kako razgovarati o tome", points: ["Ostanite mirni i zahvalite detetu što vam je reklo", "Ne okrivljujte i ne oduzimajte telefon kao kaznu", "Postavljajte otvorena pitanja: „Šta se desilo? Kako ti je bilo?“", "Sačuvajte dokaze. Ne prosleđujte seksualne slike, čak ni kao dokaz"] },
      report: { title: "Gde potražiti pomoć", text: "Pozovite liniju za pomoć ili policiju. Prvo sačuvajte skrinšotove." },
      app: { title: "ChatCompass", text: "Mladi mogu besplatno i anonimno da provere čet. Ništa se ne čuva.", url: "chatcompass.vercel.app" },
    },
  },
  glossary: {
    title: "Rečnik pojmova",
    intro: "Reči koje se čuju kad se priča o bezbednosti na internetu, jednostavno objašnjene.",
    terms: [
      { term: "Grooming", def: "Građenje poverenja sa detetom ili tinejdžerom da bi se ono iskoristilo, često seksualno. Dešava se korak po korak." },
      { term: "Sextortion (seksualna ucena)", def: "Ucena intimnim slikama ili snimcima: „Pošalji još ili ću ove podeliti.“" },
      { term: "Catfishing", def: "Lažno predstavljanje na internetu, sa tuđim slikama, lažnim imenom ili lažnim godinama." },
      { term: "Prelazak na privatnu aplikaciju", def: "Premeštanje razgovora iz javne aplikacije u privatnu ili šifrovanu, gde ga niko drugi ne vidi." },
      { term: "Love bombing", def: "Mnogo pažnje, komplimenata i nežnosti za vrlo kratko vreme, da bi se brzo stvorila bliskost." },
      { term: "Izolacija", def: "Okretanje osobe protiv drugara i porodice, da bi se oslanjala samo na tebe." },
      { term: "Deljenje lokacije", def: "Opcije koje pokazuju gde si, kao Snap Map ili lokacija uživo. Najbolje ih je isključiti ili ograničiti na ljude koje poznaješ." },
      { term: "Skrinšot", def: "Slika ekrana koja pokazuje šta se desilo. Sačuvaj ga pre blokiranja; to je dokaz." },
      { term: "Prijava", def: "Obaveštavanje aplikacije, linije za pomoć ili policije o štetnom ponašanju. Prijava je moguća i posle blokiranja." },
    ],
  },
  exercise: {
    find: "Prvo pronađi znake",
    findHint: "Dodirni reči koje te brinu, pa glasaj.",
    found: (n: number, total: number) => `Pronađeno ${n} od ${total} znakova upozorenja.`,
    missed: "Propušteno:",
    ageAll: "Svi uzrasti",
    ageYounger: "Uzrast 10–12",
    ageNote: "Za uzrast 10–12 izostavljeni su četovi o seksualnim slikama i ucenama.",
    fullscreen: "Ceo ekran",
  },
  back: "Nazad na radionice",
};

const hr: WorkshopPlus = {
  cards: {
    scenarios: { title: "Što je najbolje napraviti?", text: "Tri kratke priče. U svakom koraku razred bira što napraviti i vidi što se događa.", cta: "Pokreni priče" },
    plan: { title: "Plan sata i potvrda", text: "Plan radionice od 45 minuta za nastavnike, korak po korak, i potvrda o sudjelovanju za ispis.", cta: "Otvori plan sata", cta2: "Izradi potvrdu" },
    parents: { title: "Prezentacija za roditelje", text: "Slajdovi za roditeljski sastanak, s linijama za pomoć u vašoj zemlji.", cta: "Pokreni prezentaciju" },
    glossary: { title: "Pojmovnik", text: "Grooming, sextortion, catfishing i druge riječi, jednostavno objašnjene.", cta: "Otvori pojmovnik" },
  },
  scenarios: {
    title: "Što je najbolje napraviti?",
    intro: "Pročitajte svaki korak naglas. Razred bira, a onda vidite što se događa i zašto.",
    start: "Počni",
    next: "Sljedeći korak",
    finish: "Pogledaj sažetak",
    again: "Odaberi drugu priču",
    step: (i: number, n: number) => `Korak ${i} od ${n}`,
    verdicts: { good: "Dobar izbor", ok: "Nije loše, ali…", risky: "Rizično" },
    remember: "Zapamti",
    list: [
      {
        title: "Novi pratitelj",
        intro: "Netko koga ne poznaješ počne te pratiti i pisati ti. Kaže da ima 16 godina i da ide u školu u drugom gradu.",
        steps: [
          {
            text: "Nakon nekoliko dana napiše: „Baš si zrela. Neka naše poruke ostanu samo između nas.“",
            choices: [
              { label: "Pristani, čini se posebno.", verdict: "risky", feedback: "Tajne s nekim koga si tek upoznao/la znak su upozorenja. Netko kome je stalo do tebe ne traži da skrivaš poruke." },
              { label: "Pitaj zašto mora biti tajna i reci prijateljici.", verdict: "good", feedback: "Dobro. Kad to izgovoriš nekome kome vjeruješ, tajna gubi moć." },
              { label: "Preskoči taj dio i nastavi se dopisivati.", verdict: "ok", feedback: "Razumljivo, ali pripazi. Ako se ponovi, razgovaraj s nekim." },
            ],
          },
          {
            text: "Traži sliku „samo za sebe“ i obećava da je nitko drugi neće vidjeti.",
            choices: [
              { label: "Pošalji, čini se fino.", verdict: "risky", feedback: "Kad se slika jednom pošalje, ne možeš kontrolirati gdje će završiti. Ako je netko zloupotrijebi, nikad nije tvoja krivnja, ali najsigurnije je ne slati." },
              { label: "Reci „ne“ i prestani odgovarati.", verdict: "ok", feedback: "Dobar početak. Još je sigurnije ako kažeš i odrasloj osobi kojoj vjeruješ." },
              { label: "Reci „ne“, napravi snimke zaslona i reci odrasloj osobi kojoj vjeruješ.", verdict: "good", feedback: "To je najjači potez: štitiš sebe i dobivaš pomoć." },
            ],
          },
          {
            text: "Naljuti se: „Ako ne pošalješ, reći ću svima da si lažna.“",
            choices: [
              { label: "Pošalji sliku da prestane.", verdict: "risky", feedback: "Popuštanje obično vodi do novih zahtjeva. Ovo je pritisak i nije tvoja krivnja." },
              { label: "Odmah ga blokiraj, bez spremanja ičega.", verdict: "ok", feedback: "Blokiranje je u redu, ali prvo spremi snimke zaslona. One pomažu odraslima i policiji." },
              { label: "Spremi snimke zaslona, blokiraj ga i prijavi, i reci odrasloj osobi.", verdict: "good", feedback: "Upravo tako. Napravio/la si sve što si mogao/la i pomoć stiže." },
            ],
          },
        ],
        takeaway: "Tajne, traženje slika i pritisak zajedno ozbiljan su znak upozorenja. Uvijek možeš reći „ne“, spremiti dokaze i potražiti pomoć.",
      },
      {
        title: "Prijatelj iz igrice",
        intro: "Tjednima igraš online igricu s nekim. Zabavan je i pomaže ti pobjeđivati.",
        steps: [
          {
            text: "Pošalje ti kredite za igricu i napiše: „Sad si mi dužna.“",
            choices: [
              { label: "Zahvali se i obećaj da ćeš mu vratiti kako god želi.", verdict: "risky", feedback: "Poklon koji stvara dug znak je upozorenja. Za poklon nikome ništa ne duguješ." },
              { label: "Zahvali se, ali reci da ništa ne duguješ.", verdict: "good", feedback: "Dobro. Pravi poklon nema uvjete." },
              { label: "Vrati kredite bez riječi.", verdict: "ok", feedback: "I to može. Ako se naljuti, to ti nešto govori." },
            ],
          },
          {
            text: "Želi da prijeđete na drugu aplikaciju „gdje igrica ne može čitati naše poruke“.",
            choices: [
              { label: "Prijeđi, to je samo aplikacija.", verdict: "risky", feedback: "Prelazak na privatniju aplikaciju čest je način da te netko odvede tamo gdje nitko drugi ne vidi razgovor." },
              { label: "Ostani u chatu igrice i pitaj zašto.", verdict: "good", feedback: "Dobro. Razgovor ostaje tamo gdje ga i drugi mogu vidjeti." },
              { label: "Prijeđi, ali reci prijateljici.", verdict: "ok", feedback: "Bolje nego ne reći nikome, ali najsigurnije je ostati gdje jesi." },
            ],
          },
          {
            text: "Kaže da živi u blizini i želi se naći: „Nemoj reći roditeljima, sve bi pokvarili.“",
            choices: [
              { label: "Idi, ali povedi prijateljicu.", verdict: "risky", feedback: "I s prijateljicom, tajni susret s nekim s interneta je opasan." },
              { label: "Reci „ne“ i kaži roditelju ili drugoj odrasloj osobi kojoj vjeruješ.", verdict: "good", feedback: "To je prava odluka. Tajni susret jedan je od najozbiljnijih znakova upozorenja." },
              { label: "Reci „možda kasnije“.", verdict: "ok", feedback: "Nisi pristala, što je dobro. Ipak reci odrasloj osobi sada, jer će vjerojatno opet pitati." },
            ],
          },
        ],
        takeaway: "Pokloni s uvjetima, prelazak na privatne aplikacije i tajni susreti tipični su koraci groominga. Ne idi na susret, ne dijeli svoju lokaciju i razgovaraj s odraslom osobom.",
      },
      {
        title: "Kako pomoći prijateljici",
        intro: "Prijateljica ti pokaže chat. Netko stariji joj stalno govori da je posebna i traži da sve ostane tajna.",
        steps: [
          {
            text: "Prijateljica kaže: „Obećaj da nikome nećeš reći.“",
            choices: [
              { label: "Obećaj. To je njezina stvar.", verdict: "risky", feedback: "Neke tajne drže prijateljicu u opasnosti. Njezina sigurnost važnija je od obećanja." },
              { label: "Reci da ti je stalo do nje i da te ovo brine.", verdict: "good", feedback: "Dobro. Pokaži da si uz nju, bez osuđivanja." },
              { label: "Okreni na šalu.", verdict: "ok", feedback: "Mogla bi pomisliti da ne može razgovarati s tobom. Shvati je ozbiljno." },
            ],
          },
          {
            text: "Boji se da će upasti u nevolju ako odrasli saznaju.",
            choices: [
              { label: "Reci joj da nije njezina krivnja i ponudi da zajedno odete do odrasle osobe.", verdict: "good", feedback: "To najviše pomaže: nije sama i nije njezina krivnja." },
              { label: "Reci joj da je bilo glupo dopisivati se s njim.", verdict: "risky", feedback: "Krivnja tjera ljude da skrivaju stvari. Nikad nije krivnja mlade osobe." },
              { label: "Reci joj da ga samo blokira i zaboravi.", verdict: "ok", feedback: "Blokiranje pomaže, ali odrasla osoba treba znati, posebno jer je tražio tajnost." },
            ],
          },
          {
            text: "I dalje ne želi nikome reći.",
            choices: [
              { label: "Ne radi ništa.", verdict: "risky", feedback: "Ako misliš da je u opasnosti, u redu je potražiti pomoć, čak i ako se ona isprva naljuti." },
              { label: "Sama razgovaraj s odraslom osobom kojoj vjeruješ ili nazovi liniju za pomoć.", verdict: "good", feedback: "To je pravo prijateljstvo. I tebi linije za pomoć mogu dati savjet." },
              { label: "Napiši o tome u grupi razreda.", verdict: "risky", feedback: "To je može povrijediti i proširiti njezine privatne stvari. Umjesto toga razgovaraj s odraslom osobom." },
            ],
          },
        ],
        takeaway: "Možeš pomoći prijateljici: saslušaj je, ne osuđuj i uključi odraslu osobu kojoj vjeruješ ili liniju za pomoć.",
      },
    ],
  },
  plan: {
    title: "Plan sata: radionica od 45 minuta",
    goalsTitle: "Ciljevi",
    goals: ["Prepoznati znakove upozorenja za grooming na internetu", "Znati kako reagirati: reći „ne“, spremiti dokaze, blokirati, prijaviti", "Znati gdje potražiti pomoć"],
    stepsTitle: "Korak po korak",
    steps: [
      { time: "0–5 min", title: "Uvod", text: "Pitajte: tko se dopisuje s ljudima koje zna samo preko interneta? Podignite ruke, bez imena. Jasno recite da danas nitko neće biti okrivljen." },
      { time: "5–15 min", title: "Vježba za razred", text: "Pokažite 3–4 chata na projektoru, i bezazlene i ozbiljne. Neka razred glasa, zatim otkrijte odgovor i postavite pitanja ispod njega." },
      { time: "15–25 min", title: "Što je najbolje napraviti?", text: "Prođite jednu priču. U svakom koraku zamolite dvoje ili troje učenika da objasne izbor prije nego što otkrijete ishod." },
      { time: "25–33 min", title: "Točno ili netočno", text: "Odaberite 6–8 tvrdnji iz kviza. Najviše vremena posvetite onima koje iznenade razred." },
      { time: "33–40 min", title: "Gdje potražiti pomoć", text: "Pokažite linije za pomoć u vašoj zemlji i gotove poruke kojima se može reći odrasloj osobi." },
      { time: "40–45 min", title: "Završetak", text: "Svaki učenik navodi jedan znak upozorenja i jednu osobu kojoj se može obratiti. Podijelite list za ispis." },
    ],
    tipsTitle: "Za nastavnika",
    tips: [
      "Nikad ne tražite od učenika da pred razredom pokažu svoje chatove.",
      "Ako vam se učenik poslije povjeri: saslušajte ga mirno, zahvalite mu, ne obećavajte tajnost i postupite prema protokolu škole za zaštitu djece.",
      "Držite miran ton: bez strašnih priča i bez krivnje.",
      "Mješovite grupe dobro funkcioniraju. Podsjetite razred da su i dečki mete.",
    ],
    materials: "Potrebno je: projektor ili veliki zaslon, ova aplikacija i list za ispis.",
    print: "Ispiši",
  },
  certificate: {
    title: "Potvrda",
    nameLabel: "Ime na potvrdi",
    namePlaceholder: "Ime i prezime",
    note: "Ime se prikazuje samo na ovom zaslonu. Nigdje se ne sprema.",
    heading: "Potvrda o sudjelovanju",
    body: "sudjelovao/la je na radionici",
    workshop: "Prepoznavanje groominga na internetu",
    dateLabel: "Datum",
    signature: "Voditelj/ica radionice",
    print: "Ispiši",
  },
  parents: {
    title: "Prezentacija za roditelje",
    prev: "Prethodni",
    next: "Sljedeći",
    fullscreen: "Cijeli zaslon",
    counter: (i: number, n: number) => `${i} / ${n}`,
    slides: {
      cover: { title: "Sigurnost djece na internetu", sub: "Kratki vodič za roditelje" },
      what: { title: "Što je grooming?", text: "Netko preko interneta gradi povjerenje s djetetom ili tinejdžerom kako bi ga iskoristio, često seksualno. Obično počinje pažnjom, komplimentima i poklonima, a ne nečim što izgleda opasno." },
      how: { title: "Kako to obično ide", points: ["Pažnja, komplimenti i pokloni", "Tajne i prelazak na privatne aplikacije", "Traženje slika ili susreta", "Pritisak, prijetnje i okrivljavanje"] },
      signs: { title: "Znakovi upozorenja u chatu" },
      home: { title: "Što možete primijetiti kod kuće", points: ["Više skrivanja mobitela i zaslona", "Novi pokloni, krediti ili novac nejasnog podrijetla", "Promjene raspoloženja nakon korištenja interneta", "Novi „prijatelj“ kojeg nikad ne upoznate"] },
      talk: { title: "Kako razgovarati o tome", points: ["Ostanite mirni i zahvalite djetetu što vam je reklo", "Ne okrivljujte i ne oduzimajte mobitel kao kaznu", "Postavljajte otvorena pitanja: „Što se dogodilo? Kako ti je bilo?“", "Spremite dokaze. Ne prosljeđujte seksualne slike, čak ni kao dokaz"] },
      report: { title: "Gdje potražiti pomoć", text: "Nazovite liniju za pomoć ili policiju. Prvo spremite snimke zaslona." },
      app: { title: "ChatCompass", text: "Mladi mogu besplatno i anonimno provjeriti chat. Ništa se ne sprema.", url: "chatcompass.vercel.app" },
    },
  },
  glossary: {
    title: "Pojmovnik",
    intro: "Riječi koje se čuju kad se govori o sigurnosti na internetu, jednostavno objašnjene.",
    terms: [
      { term: "Grooming", def: "Građenje povjerenja s djetetom ili tinejdžerom kako bi se ono iskoristilo, često seksualno. Događa se korak po korak." },
      { term: "Sextortion (seksualna ucjena)", def: "Ucjena intimnim slikama ili snimkama: „Pošalji još ili ću ove podijeliti.“" },
      { term: "Catfishing", def: "Lažno predstavljanje na internetu, s tuđim slikama, lažnim imenom ili lažnim godinama." },
      { term: "Prelazak na privatnu aplikaciju", def: "Premještanje razgovora iz javne aplikacije u privatnu ili šifriranu, gdje ga nitko drugi ne vidi." },
      { term: "Love bombing", def: "Puno pažnje, komplimenata i nježnosti u vrlo kratkom vremenu, kako bi se brzo stvorila bliskost." },
      { term: "Izolacija", def: "Okretanje osobe protiv prijatelja i obitelji, kako bi se oslanjala samo na tebe." },
      { term: "Dijeljenje lokacije", def: "Opcije koje pokazuju gdje si, poput Snap Mapa ili lokacije uživo. Najbolje ih je isključiti ili ograničiti na ljude koje poznaješ." },
      { term: "Snimka zaslona", def: "Slika zaslona koja pokazuje što se dogodilo. Spremi je prije blokiranja; to je dokaz." },
      { term: "Prijava", def: "Obavještavanje aplikacije, linije za pomoć ili policije o štetnom ponašanju. Prijava je moguća i nakon blokiranja." },
    ],
  },
  exercise: {
    find: "Prvo pronađi znakove",
    findHint: "Dodirni riječi koje te brinu, pa glasaj.",
    found: (n: number, total: number) => `Pronađeno ${n} od ${total} znakova upozorenja.`,
    missed: "Propušteno:",
    ageAll: "Svi uzrasti",
    ageYounger: "Uzrast 10–12",
    ageNote: "Za uzrast 10–12 izostavljeni su chatovi o seksualnim slikama i ucjenama.",
    fullscreen: "Cijeli zaslon",
  },
  back: "Natrag na radionice",
};

const bs: WorkshopPlus = {
  cards: {
    scenarios: { title: "Šta je najbolje uraditi?", text: "Tri kratke priče. U svakom koraku odjeljenje bira šta uraditi i vidi šta se dešava.", cta: "Pokreni priče" },
    plan: { title: "Plan časa i potvrda", text: "Plan radionice od 45 minuta za nastavnike, korak po korak, i potvrda o učešću za štampu.", cta: "Otvori plan časa", cta2: "Napravi potvrdu" },
    parents: { title: "Prezentacija za roditelje", text: "Slajdovi za roditeljski sastanak, s linijama za pomoć u vašoj zemlji.", cta: "Pokreni prezentaciju" },
    glossary: { title: "Rječnik pojmova", text: "Grooming, sextortion, catfishing i druge riječi, jednostavno objašnjene.", cta: "Otvori rječnik" },
  },
  scenarios: {
    title: "Šta je najbolje uraditi?",
    intro: "Pročitajte svaki korak naglas. Odjeljenje bira, a onda vidite šta se dešava i zašto.",
    start: "Počni",
    next: "Sljedeći korak",
    finish: "Pogledaj sažetak",
    again: "Izaberi drugu priču",
    step: (i: number, n: number) => `Korak ${i} od ${n}`,
    verdicts: { good: "Dobar izbor", ok: "Nije loše, ali…", risky: "Rizično" },
    remember: "Zapamti",
    list: [
      {
        title: "Novi pratilac",
        intro: "Neko koga ne poznaješ počne te pratiti i pisati ti. Kaže da ima 16 godina i da ide u školu u drugom gradu.",
        steps: [
          {
            text: "Nakon nekoliko dana napiše: „Baš si zrela. Neka naše poruke ostanu samo između nas.“",
            choices: [
              { label: "Pristani, djeluje posebno.", verdict: "risky", feedback: "Tajne s nekim koga si tek upoznao/la su znak upozorenja. Neko kome je stalo do tebe ne traži da kriješ poruke." },
              { label: "Pitaj zašto mora biti tajna i reci prijateljici.", verdict: "good", feedback: "Dobro. Kad to izgovoriš nekome kome vjeruješ, tajna gubi moć." },
              { label: "Preskoči taj dio i nastavi se dopisivati.", verdict: "ok", feedback: "Razumljivo, ali obrati pažnju. Ako se ponovi, razgovaraj s nekim." },
            ],
          },
          {
            text: "Traži sliku „samo za sebe“ i obećava da je niko drugi neće vidjeti.",
            choices: [
              { label: "Pošalji, djeluje fino.", verdict: "risky", feedback: "Kad se slika jednom pošalje, ne možeš kontrolisati gdje će završiti. Ako je neko zloupotrijebi, nikad nije tvoja krivica, ali najsigurnije je ne slati." },
              { label: "Reci „ne“ i prestani odgovarati.", verdict: "ok", feedback: "Dobar početak. Još je sigurnije ako kažeš i odrasloj osobi kojoj vjeruješ." },
              { label: "Reci „ne“, napravi snimke ekrana i reci odrasloj osobi kojoj vjeruješ.", verdict: "good", feedback: "To je najjači potez: štitiš sebe i dobijaš pomoć." },
            ],
          },
          {
            text: "Naljuti se: „Ako ne pošalješ, reći ću svima da si lažna.“",
            choices: [
              { label: "Pošalji sliku da prestane.", verdict: "risky", feedback: "Popuštanje obično vodi do novih zahtjeva. Ovo je pritisak i nije tvoja krivica." },
              { label: "Odmah ga blokiraj, bez čuvanja ičega.", verdict: "ok", feedback: "Blokiranje je u redu, ali prvo sačuvaj snimke ekrana. Oni pomažu odraslima i policiji." },
              { label: "Sačuvaj snimke ekrana, blokiraj ga i prijavi, i reci odrasloj osobi.", verdict: "good", feedback: "Upravo tako. Uradio/la si sve što si mogao/la i pomoć stiže." },
            ],
          },
        ],
        takeaway: "Tajne, traženje slika i pritisak zajedno su ozbiljan znak upozorenja. Uvijek možeš reći „ne“, sačuvati dokaze i potražiti pomoć.",
      },
      {
        title: "Prijatelj iz igrice",
        intro: "Sedmicama igraš online igricu s nekim. Zabavan je i pomaže ti da pobjeđuješ.",
        steps: [
          {
            text: "Pošalje ti kredite za igricu i napiše: „Sad si mi dužna.“",
            choices: [
              { label: "Zahvali se i obećaj da ćeš mu vratiti kako god hoće.", verdict: "risky", feedback: "Poklon koji stvara dug je znak upozorenja. Za poklon nikome ništa ne duguješ." },
              { label: "Zahvali se, ali reci da ništa ne duguješ.", verdict: "good", feedback: "Dobro. Pravi poklon nema uslova." },
              { label: "Vrati kredite bez riječi.", verdict: "ok", feedback: "I to može. Ako se naljuti, to ti nešto govori." },
            ],
          },
          {
            text: "Hoće da pređete na drugu aplikaciju „gdje igrica ne može čitati naše poruke“.",
            choices: [
              { label: "Pređi, to je samo aplikacija.", verdict: "risky", feedback: "Prelazak na privatniju aplikaciju je čest način da te neko odvede tamo gdje niko drugi ne vidi razgovor." },
              { label: "Ostani u chatu igrice i pitaj zašto.", verdict: "good", feedback: "Dobro. Razgovor ostaje tamo gdje ga i drugi mogu vidjeti." },
              { label: "Pređi, ali reci prijateljici.", verdict: "ok", feedback: "Bolje nego da ne kažeš nikome, ali je najsigurnije da ostaneš gdje jesi." },
            ],
          },
          {
            text: "Kaže da živi u blizini i hoće da se vidite: „Nemoj reći roditeljima, sve bi pokvarili.“",
            choices: [
              { label: "Idi, ali povedi prijateljicu.", verdict: "risky", feedback: "I s prijateljicom, tajni susret s nekim s interneta je opasan." },
              { label: "Reci „ne“ i kaži roditelju ili drugoj odrasloj osobi kojoj vjeruješ.", verdict: "good", feedback: "To je prava odluka. Tajni susret je jedan od najozbiljnijih znakova upozorenja." },
              { label: "Reci „možda kasnije“.", verdict: "ok", feedback: "Nisi pristala, što je dobro. Ipak reci odrasloj osobi sada, jer će vjerovatno opet pitati." },
            ],
          },
        ],
        takeaway: "Pokloni s uslovima, prelazak na privatne aplikacije i tajni susreti su tipični koraci groominga. Ne idi na susret, ne dijeli svoju lokaciju i razgovaraj s odraslom osobom.",
      },
      {
        title: "Kako pomoći prijateljici",
        intro: "Prijateljica ti pokaže chat. Neko stariji joj stalno govori da je posebna i traži da sve ostane tajna.",
        steps: [
          {
            text: "Prijateljica kaže: „Obećaj da nikome nećeš reći.“",
            choices: [
              { label: "Obećaj. To je njena stvar.", verdict: "risky", feedback: "Neke tajne drže prijateljicu u opasnosti. Njena sigurnost je važnija od obećanja." },
              { label: "Reci da ti je stalo do nje i da te ovo brine.", verdict: "good", feedback: "Dobro. Pokaži da si uz nju, bez osuđivanja." },
              { label: "Okreni na šalu.", verdict: "ok", feedback: "Može pomisliti da ne može razgovarati s tobom. Shvati je ozbiljno." },
            ],
          },
          {
            text: "Boji se da će upasti u nevolju ako odrasli saznaju.",
            choices: [
              { label: "Reci joj da nije njena krivica i ponudi da zajedno odete do odrasle osobe.", verdict: "good", feedback: "To najviše pomaže: nije sama i nije njena krivica." },
              { label: "Reci joj da je bilo glupo dopisivati se s njim.", verdict: "risky", feedback: "Krivica tjera ljude da kriju stvari. Nikad nije krivica mlade osobe." },
              { label: "Reci joj da ga samo blokira i zaboravi.", verdict: "ok", feedback: "Blokiranje pomaže, ali odrasla osoba treba znati, posebno jer je tražio tajnost." },
            ],
          },
          {
            text: "I dalje ne želi nikome reći.",
            choices: [
              { label: "Ne radi ništa.", verdict: "risky", feedback: "Ako misliš da je u opasnosti, u redu je potražiti pomoć, čak i ako se ona u početku naljuti." },
              { label: "Sama razgovaraj s odraslom osobom kojoj vjeruješ ili pozovi liniju za pomoć.", verdict: "good", feedback: "To je pravo prijateljstvo. I tebi linije za pomoć mogu dati savjet." },
              { label: "Napiši o tome u grupi odjeljenja.", verdict: "risky", feedback: "To je može povrijediti i proširiti njene privatne stvari. Umjesto toga razgovaraj s odraslom osobom." },
            ],
          },
        ],
        takeaway: "Možeš pomoći prijateljici: saslušaj je, ne osuđuj i uključi odraslu osobu kojoj vjeruješ ili liniju za pomoć.",
      },
    ],
  },
  plan: {
    title: "Plan časa: radionica od 45 minuta",
    goalsTitle: "Ciljevi",
    goals: ["Prepoznati znakove upozorenja za grooming na internetu", "Znati kako reagovati: reći „ne“, sačuvati dokaze, blokirati, prijaviti", "Znati gdje potražiti pomoć"],
    stepsTitle: "Korak po korak",
    steps: [
      { time: "0–5 min", title: "Uvod", text: "Pitajte: ko se dopisuje s ljudima koje zna samo preko interneta? Podignite ruke, bez imena. Jasno recite da danas niko neće biti okrivljen." },
      { time: "5–15 min", title: "Vježba za odjeljenje", text: "Pokažite 3–4 chata na projektoru, i bezazlene i ozbiljne. Neka odjeljenje glasa, zatim otkrijte odgovor i postavite pitanja ispod njega." },
      { time: "15–25 min", title: "Šta je najbolje uraditi?", text: "Prođite jednu priču. U svakom koraku zamolite dvoje ili troje učenika da objasne izbor prije nego što otkrijete ishod." },
      { time: "25–33 min", title: "Tačno ili netačno", text: "Izaberite 6–8 tvrdnji iz kviza. Najviše vremena posvetite onima koje iznenade odjeljenje." },
      { time: "33–40 min", title: "Gdje potražiti pomoć", text: "Pokažite linije za pomoć u vašoj zemlji i gotove poruke kojima se može reći odrasloj osobi." },
      { time: "40–45 min", title: "Završetak", text: "Svaki učenik navodi jedan znak upozorenja i jednu osobu kojoj se može obratiti. Podijelite list za štampu." },
    ],
    tipsTitle: "Za nastavnika",
    tips: [
      "Nikad ne tražite od učenika da pred odjeljenjem pokažu svoje chatove.",
      "Ako vam se učenik poslije povjeri: saslušajte ga mirno, zahvalite mu, ne obećavajte tajnost i postupite prema protokolu škole za zaštitu djece.",
      "Držite miran ton: bez strašnih priča i bez krivice.",
      "Mješovite grupe dobro funkcionišu. Podsjetite odjeljenje da su i momci mete.",
    ],
    materials: "Potrebno je: projektor ili veliki ekran, ova aplikacija i list za štampu.",
    print: "Štampaj",
  },
  certificate: {
    title: "Potvrda",
    nameLabel: "Ime na potvrdi",
    namePlaceholder: "Ime i prezime",
    note: "Ime se prikazuje samo na ovom ekranu. Nigdje se ne čuva.",
    heading: "Potvrda o učešću",
    body: "učestvovao/la je na radionici",
    workshop: "Prepoznavanje groominga na internetu",
    dateLabel: "Datum",
    signature: "Voditelj/ica radionice",
    print: "Štampaj",
  },
  parents: {
    title: "Prezentacija za roditelje",
    prev: "Prethodni",
    next: "Sljedeći",
    fullscreen: "Cijeli ekran",
    counter: (i: number, n: number) => `${i} / ${n}`,
    slides: {
      cover: { title: "Sigurnost djece na internetu", sub: "Kratki vodič za roditelje" },
      what: { title: "Šta je grooming?", text: "Neko preko interneta gradi povjerenje s djetetom ili tinejdžerom da bi ga iskoristio, često seksualno. Obično počinje pažnjom, komplimentima i poklonima, a ne nečim što djeluje opasno." },
      how: { title: "Kako to obično ide", points: ["Pažnja, komplimenti i pokloni", "Tajne i prelazak na privatne aplikacije", "Traženje slika ili susreta", "Pritisak, prijetnje i okrivljavanje"] },
      signs: { title: "Znakovi upozorenja u chatu" },
      home: { title: "Šta možete primijetiti kod kuće", points: ["Više skrivanja telefona i ekrana", "Novi pokloni, krediti ili novac nejasnog porijekla", "Promjene raspoloženja nakon korištenja interneta", "Novi „prijatelj“ kojeg nikad ne upoznate"] },
      talk: { title: "Kako razgovarati o tome", points: ["Ostanite mirni i zahvalite djetetu što vam je reklo", "Ne okrivljujte i ne oduzimajte telefon kao kaznu", "Postavljajte otvorena pitanja: „Šta se desilo? Kako ti je bilo?“", "Sačuvajte dokaze. Ne prosljeđujte seksualne slike, čak ni kao dokaz"] },
      report: { title: "Gdje potražiti pomoć", text: "Pozovite liniju za pomoć ili policiju. Prvo sačuvajte snimke ekrana." },
      app: { title: "ChatCompass", text: "Mladi mogu besplatno i anonimno provjeriti chat. Ništa se ne čuva.", url: "chatcompass.vercel.app" },
    },
  },
  glossary: {
    title: "Rječnik pojmova",
    intro: "Riječi koje se čuju kad se priča o sigurnosti na internetu, jednostavno objašnjene.",
    terms: [
      { term: "Grooming", def: "Građenje povjerenja s djetetom ili tinejdžerom da bi se ono iskoristilo, često seksualno. Dešava se korak po korak." },
      { term: "Sextortion (seksualna ucjena)", def: "Ucjena intimnim slikama ili snimcima: „Pošalji još ili ću ove podijeliti.“" },
      { term: "Catfishing", def: "Lažno predstavljanje na internetu, s tuđim slikama, lažnim imenom ili lažnim godinama." },
      { term: "Prelazak na privatnu aplikaciju", def: "Premještanje razgovora iz javne aplikacije u privatnu ili šifrovanu, gdje ga niko drugi ne vidi." },
      { term: "Love bombing", def: "Puno pažnje, komplimenata i nježnosti za vrlo kratko vrijeme, da bi se brzo stvorila bliskost." },
      { term: "Izolacija", def: "Okretanje osobe protiv prijatelja i porodice, da bi se oslanjala samo na tebe." },
      { term: "Dijeljenje lokacije", def: "Opcije koje pokazuju gdje si, kao Snap Map ili lokacija uživo. Najbolje ih je isključiti ili ograničiti na ljude koje poznaješ." },
      { term: "Snimak ekrana", def: "Slika ekrana koja pokazuje šta se desilo. Sačuvaj ga prije blokiranja; to je dokaz." },
      { term: "Prijava", def: "Obavještavanje aplikacije, linije za pomoć ili policije o štetnom ponašanju. Prijava je moguća i nakon blokiranja." },
    ],
  },
  exercise: {
    find: "Prvo pronađi znakove",
    findHint: "Dodirni riječi koje te brinu, pa glasaj.",
    found: (n: number, total: number) => `Pronađeno ${n} od ${total} znakova upozorenja.`,
    missed: "Propušteno:",
    ageAll: "Svi uzrasti",
    ageYounger: "Uzrast 10–12",
    ageNote: "Za uzrast 10–12 izostavljeni su chatovi o seksualnim slikama i ucjenama.",
    fullscreen: "Cijeli ekran",
  },
  back: "Nazad na radionice",
};

const mk: WorkshopPlus = {
  cards: {
    scenarios: { title: "Што е најдобро да се направи?", text: "Три кратки приказни. Во секој чекор паралелката избира што да направи и гледа што се случува.", cta: "Започни ги приказните" },
    plan: { title: "План за час и потврда", text: "План за работилница од 45 минути за наставници, чекор по чекор, и потврда за учество за печатење.", cta: "Отвори го планот", cta2: "Направи потврда" },
    parents: { title: "Презентација за родители", text: "Слајдови за родителска средба, со линиите за помош во вашата земја.", cta: "Започни ја презентацијата" },
    glossary: { title: "Речник на поими", text: "Груминг, секстортија, кетфишинг и други зборови, едноставно објаснети.", cta: "Отвори го речникот" },
  },
  scenarios: {
    title: "Што е најдобро да се направи?",
    intro: "Прочитајте го секој чекор на глас. Паралелката избира, а потоа гледате што се случува и зошто.",
    start: "Почни",
    next: "Следен чекор",
    finish: "Види резиме",
    again: "Избери друга приказна",
    step: (i: number, n: number) => `Чекор ${i} од ${n}`,
    verdicts: { good: "Добар избор", ok: "Не е лошо, но…", risky: "Ризично" },
    remember: "Запомни",
    list: [
      {
        title: "Нов следбеник",
        intro: "Некој што не го познаваш почнува да те следи и да ти пишува. Вели дека има 16 години и оди на училиште во друг град.",
        steps: [
          {
            text: "По неколку дена пишува: „Баш си зрела. Нека нашите пораки останат само меѓу нас.“",
            choices: [
              { label: "Согласи се, изгледа посебно.", verdict: "risky", feedback: "Тајните со некого што штотуку го запознаваш се знак за предупредување. Некој на кого му е грижа за тебе не бара да ги криеш пораките." },
              { label: "Прашај зошто мора да биде тајна и кажи ѝ на другарка.", verdict: "good", feedback: "Добро. Кога ќе му го кажеш тоа на некој на кого му веруваш, тајната ја губи моќта." },
              { label: "Прескокни го тој дел и продолжи да се допишуваш.", verdict: "ok", feedback: "Разбирливо, но внимавај. Ако се повтори, разговарај со некого." },
            ],
          },
          {
            text: "Бара слика „само за себе“ и ветува дека никој друг нема да ја види.",
            choices: [
              { label: "Прати, изгледа фино.", verdict: "risky", feedback: "Откако сликата ќе се прати, не можеш да контролираш каде ќе заврши. Ако некој ја злоупотреби, никогаш не е твоја вина, но најбезбедно е да не праќаш." },
              { label: "Кажи „не“ и престани да одговараш.", verdict: "ok", feedback: "Добар почеток. Уште побезбедно е ако кажеш и на возрасен на кого му веруваш." },
              { label: "Кажи „не“, направи скриншоти и кажи му на возрасен на кого му веруваш.", verdict: "good", feedback: "Тоа е најсилниот потег: се штитиш себеси и добиваш помош." },
            ],
          },
          {
            text: "Се лути: „Ако не пратиш, ќе им кажам на сите дека си лажна.“",
            choices: [
              { label: "Прати слика за да престане.", verdict: "risky", feedback: "Попуштањето обично води до нови барања. Ова е притисок и не е твоја вина." },
              { label: "Веднаш блокирај го, без да зачуваш ништо.", verdict: "ok", feedback: "Блокирањето е во ред, но прво зачувај скриншоти. Тие им помагаат на возрасните и на полицијата." },
              { label: "Зачувај скриншоти, блокирај го и пријави го, и кажи му на возрасен.", verdict: "good", feedback: "Токму така. Направи сè што можеше и помошта доаѓа." },
            ],
          },
        ],
        takeaway: "Тајни, барање слики и притисок заедно се сериозен знак за предупредување. Секогаш можеш да кажеш „не“, да зачуваш докази и да побараш помош.",
      },
      {
        title: "Другар од играта",
        intro: "Со недели играш онлајн игра со некого. Забавен е и ти помага да победуваш.",
        steps: [
          {
            text: "Ти праќа кредити за играта и пишува: „Сега ми должиш.“",
            choices: [
              { label: "Заблагодари се и вети дека ќе му вратиш како сака.", verdict: "risky", feedback: "Подарок што создава долг е знак за предупредување. За подарок никому ништо не му должиш." },
              { label: "Заблагодари се, но кажи дека ништо не должиш.", verdict: "good", feedback: "Добро. Вистинскиот подарок нема услови." },
              { label: "Врати ги кредитите без збор.", verdict: "ok", feedback: "И тоа може. Ако се налути, тоа ти кажува нешто." },
            ],
          },
          {
            text: "Сака да преминете на друга апликација „каде играта не може да ги чита нашите пораки“.",
            choices: [
              { label: "Премини, тоа е само апликација.", verdict: "risky", feedback: "Преминувањето на поприватна апликација е чест начин некој да те однесе таму каде никој друг не го гледа разговорот." },
              { label: "Остани во четот на играта и прашај зошто.", verdict: "good", feedback: "Добро. Разговорот останува таму каде што и другите можат да го видат." },
              { label: "Премини, но кажи ѝ на другарка.", verdict: "ok", feedback: "Подобро отколку да не кажеш никому, но најбезбедно е да останеш каде што си." },
            ],
          },
          {
            text: "Вели дека живее во близина и сака да се видите: „Немој да им кажеш на родителите, ќе расипат сè.“",
            choices: [
              { label: "Оди, но поведи другарка.", verdict: "risky", feedback: "И со другарка, тајна средба со некого од интернет е опасна." },
              { label: "Кажи „не“ и кажи му на родител или друг возрасен на кого му веруваш.", verdict: "good", feedback: "Тоа е вистинската одлука. Тајната средба е еден од најсериозните знаци за предупредување." },
              { label: "Кажи „можеби подоцна“.", verdict: "ok", feedback: "Не се согласи, што е добро. Сепак кажи му на возрасен сега, бидејќи веројатно пак ќе праша." },
            ],
          },
        ],
        takeaway: "Подароци со услови, преминување на приватни апликации и тајни средби се типични чекори на грумингот. Не оди на средба, не ја споделувај својата локација и разговарај со возрасен.",
      },
      {
        title: "Како да ѝ помогнеш на другарка",
        intro: "Другарка ти покажува чет. Некој постар постојано ѝ вели дека е посебна и бара сè да остане тајна.",
        steps: [
          {
            text: "Другарката вели: „Вети дека никому нема да кажеш.“",
            choices: [
              { label: "Вети. Тоа е нејзина работа.", verdict: "risky", feedback: "Некои тајни ја држат другарката во опасност. Нејзината безбедност е поважна од ветувањето." },
              { label: "Кажи дека ти е грижа за неа и дека ова те загрижува.", verdict: "good", feedback: "Добро. Покажи дека си до неа, без осудување." },
              { label: "Сврти на шега.", verdict: "ok", feedback: "Може да помисли дека не може да разговара со тебе. Сфати ја сериозно." },
            ],
          },
          {
            text: "Се плаши дека ќе има проблем ако возрасните дознаат.",
            choices: [
              { label: "Кажи ѝ дека не е нејзина вина и понуди да одите заедно кај возрасен.", verdict: "good", feedback: "Тоа најмногу помага: не е сама и не е нејзина вина." },
              { label: "Кажи ѝ дека било глупаво да се допишува со него.", verdict: "risky", feedback: "Обвинувањето ги тера луѓето да кријат работи. Никогаш не е вина на младата личност." },
              { label: "Кажи ѝ само да го блокира и да заборави.", verdict: "ok", feedback: "Блокирањето помага, но возрасен треба да знае, особено затоа што барал тајност." },
            ],
          },
          {
            text: "Сè уште не сака никому да каже.",
            choices: [
              { label: "Не прави ништо.", verdict: "risky", feedback: "Ако мислиш дека е во опасност, во ред е да побараш помош, дури и ако таа на почеток се налути." },
              { label: "Самата разговарај со возрасен на кого му веруваш или јави се на линија за помош.", verdict: "good", feedback: "Тоа е вистинско пријателство. И тебе линиите за помош можат да ти дадат совет." },
              { label: "Напиши за тоа во групата на паралелката.", verdict: "risky", feedback: "Тоа може да ја повреди и да ги рашири нејзините приватни работи. Наместо тоа, разговарај со возрасен." },
            ],
          },
        ],
        takeaway: "Можеш да ѝ помогнеш на другарка: сослушај ја, не ја обвинувај и вклучи возрасен на кого му веруваш или линија за помош.",
      },
    ],
  },
  plan: {
    title: "План за час: работилница од 45 минути",
    goalsTitle: "Цели",
    goals: ["Да се препознаат знаците за предупредување за груминг на интернет", "Да се знае како да се реагира: „не“, зачувување докази, блокирање, пријавување", "Да се знае каде да се побара помош"],
    stepsTitle: "Чекор по чекор",
    steps: [
      { time: "0–5 мин", title: "Вовед", text: "Прашајте: кој се допишува со луѓе што ги знае само преку интернет? Кренете раце, без имиња. Јасно кажете дека денес никој нема да биде обвинет." },
      { time: "5–15 мин", title: "Вежба за паралелка", text: "Покажете 3–4 чета на проектор, и безопасни и сериозни. Нека паралелката гласа, потоа откријте го одговорот и поставете ги прашањата под него." },
      { time: "15–25 мин", title: "Што е најдобро да се направи?", text: "Поминете една приказна. Во секој чекор замолете двајца или тројца ученици да го објаснат изборот пред да го откриете исходот." },
      { time: "25–33 мин", title: "Точно или неточно", text: "Изберете 6–8 тврдења од квизот. Најмногу време посветете им на оние што ја изненадуваат паралелката." },
      { time: "33–40 мин", title: "Каде да се побара помош", text: "Покажете ги линиите за помош во вашата земја и готовите пораки за разговор со возрасен." },
      { time: "40–45 мин", title: "Завршување", text: "Секој ученик именува еден знак за предупредување и една личност на која може да ѝ се обрати. Поделете го листот за печатење." },
    ],
    tipsTitle: "За наставникот",
    tips: [
      "Никогаш не барајте од учениците да ги покажат своите четови пред паралелката.",
      "Ако ученик подоцна ви се довери: сослушајте мирно, заблагодарете се, не ветувајте тајност и постапете според протоколот на училиштето за заштита на децата.",
      "Држете мирен тон: без страшни приказни и без обвинување.",
      "Мешаните групи работат добро. Потсетете ја паралелката дека и момчињата се мети.",
    ],
    materials: "Потребно е: проектор или голем екран, оваа апликација и листот за печатење.",
    print: "Печати",
  },
  certificate: {
    title: "Потврда",
    nameLabel: "Име на потврдата",
    namePlaceholder: "Име и презиме",
    note: "Името се прикажува само на овој екран. Никаде не се чува.",
    heading: "Потврда за учество",
    body: "учествуваше на работилницата",
    workshop: "Препознавање груминг на интернет",
    dateLabel: "Датум",
    signature: "Водител на работилницата",
    print: "Печати",
  },
  parents: {
    title: "Презентација за родители",
    prev: "Претходен",
    next: "Следен",
    fullscreen: "Цел екран",
    counter: (i: number, n: number) => `${i} / ${n}`,
    slides: {
      cover: { title: "Безбедност на децата на интернет", sub: "Краток водич за родители" },
      what: { title: "Што е груминг?", text: "Некој преку интернет гради доверба со дете или тинејџер за да го искористи, често сексуално. Обично започнува со внимание, комплименти и подароци, а не со нешто што изгледа опасно." },
      how: { title: "Како обично оди", points: ["Внимание, комплименти и подароци", "Тајни и преминување на приватни апликации", "Барање слики или средба", "Притисок, закани и обвинување"] },
      signs: { title: "Знаци за предупредување во четот" },
      home: { title: "Што може да забележите дома", points: ["Повеќе криење на телефонот и екранот", "Нови подароци, кредити или пари од нејасен извор", "Промени во расположението по користење интернет", "Нов „пријател“ што никогаш не го запознавате"] },
      talk: { title: "Како да разговарате за тоа", points: ["Останете мирни и заблагодарете му на детето што ви кажало", "Не обвинувајте и не го одземајте телефонот како казна", "Поставувајте отворени прашања: „Што се случи? Како ти беше?“", "Зачувајте докази. Не препраќајте сексуални слики, дури ни како доказ"] },
      report: { title: "Каде да се побара помош", text: "Јавете се на линијата за помош или во полиција. Прво зачувајте скриншоти." },
      app: { title: "ChatCompass", text: "Младите можат бесплатно и анонимно да проверат чет. Ништо не се чува.", url: "chatcompass.vercel.app" },
    },
  },
  glossary: {
    title: "Речник на поими",
    intro: "Зборови што се слушаат кога се зборува за безбедноста на интернет, едноставно објаснети.",
    terms: [
      { term: "Груминг", def: "Градење доверба со дете или тинејџер за да се искористи, често сексуално. Се случува чекор по чекор." },
      { term: "Секстортија (сексуална уцена)", def: "Уцена со интимни слики или видеа: „Прати уште или ќе ги споделам овие.“" },
      { term: "Кетфишинг", def: "Лажно претставување на интернет, со туѓи слики, лажно име или лажна возраст." },
      { term: "Преминување на приватна апликација", def: "Преместување на разговорот од јавна во приватна или шифрирана апликација, каде никој друг не го гледа." },
      { term: "Love bombing", def: "Многу внимание, комплименти и нежност за многу кратко време, за брзо да се создаде блискост." },
      { term: "Изолација", def: "Свртување на личноста против другарите и семејството, за да се потпира само на тебе." },
      { term: "Споделување локација", def: "Опции што покажуваат каде си, како Snap Map или локација во живо. Најдобро е да се исклучени или ограничени на луѓе што ги познаваш." },
      { term: "Скриншот", def: "Слика од екранот што покажува што се случило. Зачувај го пред блокирање; тоа е доказ." },
      { term: "Пријавување", def: "Известување на апликацијата, линијата за помош или полицијата за штетно однесување. Може да се пријави и по блокирањето." },
    ],
  },
  exercise: {
    find: "Прво пронајди ги знаците",
    findHint: "Допри ги зборовите што те загрижуваат, па гласај.",
    found: (n: number, total: number) => `Пронајдени ${n} од ${total} знаци за предупредување.`,
    missed: "Пропуштено:",
    ageAll: "Сите возрасти",
    ageYounger: "Возраст 10–12",
    ageNote: "За возраст 10–12 се изоставени четовите за сексуални слики и уцени.",
    fullscreen: "Цел екран",
  },
  back: "Назад кон работилниците",
};

const sq: WorkshopPlus = {
  cards: {
    scenarios: { title: "Çfarë është më mirë të bësh?", text: "Tri histori të shkurtra. Në çdo hap klasa zgjedh çfarë të bëjë dhe sheh çfarë ndodh.", cta: "Fillo historitë" },
    plan: { title: "Plani i orës dhe vërtetimi", text: "Plan punëtorie 45-minutëshe për mësuesit, hap pas hapi, dhe vërtetim pjesëmarrjeje për printim.", cta: "Hap planin e orës", cta2: "Krijo një vërtetim" },
    parents: { title: "Prezantim për prindërit", text: "Sllajde për takimin me prindërit, me linjat e ndihmës në vendin tuaj.", cta: "Fillo prezantimin" },
    glossary: { title: "Fjalorth", text: "Grooming, sextortion, catfishing dhe fjalë të tjera, të shpjeguara thjesht.", cta: "Hap fjalorthin" },
  },
  scenarios: {
    title: "Çfarë është më mirë të bësh?",
    intro: "Lexojeni çdo hap me zë. Klasa zgjedh, pastaj shihni çfarë ndodh dhe pse.",
    start: "Fillo",
    next: "Hapi tjetër",
    finish: "Shiko përmbledhjen",
    again: "Zgjidh një histori tjetër",
    step: (i: number, n: number) => `Hapi ${i} nga ${n}`,
    verdicts: { good: "Zgjedhje e mirë", ok: "Jo keq, por…", risky: "E rrezikshme" },
    remember: "Mbaj mend",
    list: [
      {
        title: "Ndjekësi i ri",
        intro: "Dikush që nuk e njeh fillon të të ndjekë dhe të të shkruajë. Thotë se është 16 vjeç dhe shkon në shkollë në një qytet tjetër.",
        steps: [
          {
            text: "Pas disa ditësh shkruan: „Je shumë e pjekur. Le të mbeten mesazhet tona vetëm mes nesh.“",
            choices: [
              { label: "Prano, duket e veçantë.", verdict: "risky", feedback: "Sekretet me dikë që sapo e ke njohur janë shenjë paralajmëruese. Dikush që kujdeset për ty nuk të kërkon t'i fshehësh mesazhet." },
              { label: "Pyet pse duhet të jetë sekret dhe tregoji një shoqeje.", verdict: "good", feedback: "Mirë. Kur ia thua me zë dikujt që i beson, sekreti e humb fuqinë." },
              { label: "Kapërceje atë pjesë dhe vazhdo të shkruash.", verdict: "ok", feedback: "E kuptueshme, por ki kujdes. Nëse përsëritet, fol me dikë." },
            ],
          },
          {
            text: "Kërkon një foto „vetëm për veten“ dhe premton që askush tjetër nuk do ta shohë.",
            choices: [
              { label: "Dërgoje, duket i mirë.", verdict: "risky", feedback: "Pasi dërgohet një foto, nuk mund ta kontrollosh ku përfundon. Nëse dikush e keqpërdor, nuk është kurrë faji yt, por më e sigurta është të mos e dërgosh." },
              { label: "Thuaj „jo“ dhe ndalo së përgjigjuri.", verdict: "ok", feedback: "Fillim i mirë. Është edhe më e sigurt nëse i tregon edhe një të rrituri që i beson." },
              { label: "Thuaj „jo“, bëj pamje ekrani dhe tregoji një të rrituri që i beson.", verdict: "good", feedback: "Ky është hapi më i fortë: mbron veten dhe merr ndihmë." },
            ],
          },
          {
            text: "Zemërohet: „Nëse nuk e dërgon, do t'u them të gjithëve se je e rreme.“",
            choices: [
              { label: "Dërgo një foto që të ndalojë.", verdict: "risky", feedback: "Dorëzimi zakonisht sjell kërkesa të reja. Ky është presion dhe nuk është faji yt." },
              { label: "Bllokoje menjëherë, pa ruajtur asgjë.", verdict: "ok", feedback: "Bllokimi është në rregull, por fillimisht ruaj pamjet e ekranit. Ato ndihmojnë të rriturit dhe policinë." },
              { label: "Ruaj pamjet e ekranit, bllokoje dhe raportoje, dhe tregoji një të rrituri.", verdict: "good", feedback: "Pikërisht. Bëre gjithçka që mundje dhe ndihma po vjen." },
            ],
          },
        ],
        takeaway: "Sekretet, kërkesat për foto dhe presioni bashkë janë shenjë serioze paralajmëruese. Gjithmonë mund të thuash „jo“, të ruash provat dhe të kërkosh ndihmë.",
      },
      {
        title: "Shoku i lojës",
        intro: "Prej javësh luan një lojë online me dikë. Është argëtues dhe të ndihmon të fitosh.",
        steps: [
          {
            text: "Të dërgon kredite për lojën dhe shkruan: „Tani ma ke borxh.“",
            choices: [
              { label: "Falënderoje dhe premto t'ia kthesh si të dojë.", verdict: "risky", feedback: "Një dhuratë që krijon borxh është shenjë paralajmëruese. Për një dhuratë nuk i ke borxh askujt asgjë." },
              { label: "Falënderoje, por thuaj se nuk ke borxh asgjë.", verdict: "good", feedback: "Mirë. Një dhuratë e vërtetë nuk ka kushte." },
              { label: "Kthej kreditet pa thënë asgjë.", verdict: "ok", feedback: "Edhe kjo funksionon. Nëse zemërohet, kjo të tregon diçka." },
            ],
          },
          {
            text: "Do të kaloni në një aplikacion tjetër „ku loja nuk mund t'i lexojë mesazhet tona“.",
            choices: [
              { label: "Kalo, është thjesht një aplikacion.", verdict: "risky", feedback: "Kalimi në një aplikacion më privat është një mënyrë e zakonshme për të të çuar aty ku askush tjetër nuk e sheh bisedën." },
              { label: "Qëndro në bisedën e lojës dhe pyet pse.", verdict: "good", feedback: "Mirë. Biseda mbetet aty ku të tjerët mund ta shohin." },
              { label: "Kalo, por tregoji një shoqeje.", verdict: "ok", feedback: "Më mirë sesa të mos i tregosh askujt, por më e sigurta është të qëndrosh ku je." },
            ],
          },
          {
            text: "Thotë se jeton afër dhe do të takoheni: „Mos u thuaj prindërve, do ta prishnin.“",
            choices: [
              { label: "Shko, por merr një shoqe me vete.", verdict: "risky", feedback: "Edhe me një shoqe, një takim i fshehtë me dikë nga interneti është i rrezikshëm." },
              { label: "Thuaj „jo“ dhe tregoji prindit ose një të rrituri tjetër që i beson.", verdict: "good", feedback: "Ky është vendimi i duhur. Një takim i fshehtë është një nga shenjat më serioze paralajmëruese." },
              { label: "Thuaj „ndoshta më vonë“.", verdict: "ok", feedback: "Nuk pranove, dhe kjo është mirë. Megjithatë tregoji një të rrituri tani, sepse ka gjasa të pyesë përsëri." },
            ],
          },
        ],
        takeaway: "Dhuratat me kushte, kalimi në aplikacione private dhe takimet e fshehta janë hapa tipikë të grooming-ut. Mos shko në takim, mos ndaj vendndodhjen tënde dhe fol me një të rritur.",
      },
      {
        title: "Si të ndihmosh një shoqe",
        intro: "Shoqja të tregon një bisedë. Dikush më i madh i thotë vazhdimisht se është e veçantë dhe i kërkon që gjithçka të mbetet sekret.",
        steps: [
          {
            text: "Shoqja thotë: „Premto që nuk do t'i tregosh askujt.“",
            choices: [
              { label: "Premto. Është puna e saj.", verdict: "risky", feedback: "Disa sekrete e mbajnë shoqen në rrezik. Siguria e saj ka më shumë rëndësi se premtimi." },
              { label: "Thuaj se të intereson për të dhe se kjo të shqetëson.", verdict: "good", feedback: "Mirë. Trego se je në anën e saj, pa gjykuar." },
              { label: "Bëje shaka.", verdict: "ok", feedback: "Mund të mendojë se nuk mund të flasë me ty. Merre seriozisht." },
            ],
          },
          {
            text: "Ka frikë se do të ketë probleme nëse e marrin vesh të rriturit.",
            choices: [
              { label: "Thuaji se nuk është faji i saj dhe ofro të shkoni bashkë te një i rritur.", verdict: "good", feedback: "Kjo ndihmon më shumë: nuk është vetëm dhe nuk është faji i saj." },
              { label: "Thuaji se ishte budallallëk të shkruante me të.", verdict: "risky", feedback: "Fajësimi i bën njerëzit të fshehin gjëra. Nuk është kurrë faji i të riut." },
              { label: "Thuaji thjesht ta bllokojë dhe ta harrojë.", verdict: "ok", feedback: "Bllokimi ndihmon, por një i rritur duhet ta dijë, sidomos sepse ai kërkoi fshehtësi." },
            ],
          },
          {
            text: "Ende nuk do t'i tregojë askujt.",
            choices: [
              { label: "Mos bëj asgjë.", verdict: "risky", feedback: "Nëse mendon se është në rrezik, është në rregull të kërkosh ndihmë, edhe nëse ajo në fillim mërzitet." },
              { label: "Fol vetë me një të rritur që i beson ose telefono një linjë ndihme.", verdict: "good", feedback: "Kjo është miqësi e vërtetë. Edhe ty linjat e ndihmës mund të të këshillojnë." },
              { label: "Shkruaj për këtë në grupin e klasës.", verdict: "risky", feedback: "Kjo mund ta lëndojë dhe të përhapë gjërat e saj private. Në vend të kësaj, fol me një të rritur." },
            ],
          },
        ],
        takeaway: "Mund ta ndihmosh një shoqe: dëgjoje, mos e fajëso dhe përfshi një të rritur që i beson ose një linjë ndihme.",
      },
    ],
  },
  plan: {
    title: "Plani i orës: punëtori 45-minutëshe",
    goalsTitle: "Qëllimet",
    goals: ["Të njihen shenjat paralajmëruese të grooming-ut në internet", "Të dihet si të reagohet: „jo“, ruajtja e provave, bllokimi, raportimi", "Të dihet ku të kërkohet ndihmë"],
    stepsTitle: "Hap pas hapi",
    steps: [
      { time: "0–5 min", title: "Hyrje", text: "Pyetni: kush shkruan me njerëz që i njeh vetëm në internet? Ngrini dorën, pa emra. Thoni qartë se sot askush nuk do të fajësohet." },
      { time: "5–15 min", title: "Ushtrim për klasën", text: "Tregoni 3–4 biseda në projektor, të padëmshme dhe serioze. Le të votojë klasa, pastaj zbuloni përgjigjen dhe bëni pyetjet poshtë saj." },
      { time: "15–25 min", title: "Çfarë është më mirë të bësh?", text: "Kaloni një histori. Në çdo hap kërkojuni dy ose tre nxënësve të shpjegojnë zgjedhjen para se të zbuloni përfundimin." },
      { time: "25–33 min", title: "E vërtetë apo e gabuar", text: "Zgjidhni 6–8 pohime nga kuizi. Kushtojuni më shumë kohë atyre që e habisin klasën." },
      { time: "33–40 min", title: "Ku të kërkohet ndihmë", text: "Tregoni linjat e ndihmës në vendin tuaj dhe mesazhet e gatshme për t'i treguar një të rrituri." },
      { time: "40–45 min", title: "Mbyllja", text: "Çdo nxënës përmend një shenjë paralajmëruese dhe një person me të cilin mund të flasë. Shpërndani fletën për printim." },
    ],
    tipsTitle: "Për mësuesin",
    tips: [
      "Mos u kërkoni kurrë nxënësve të tregojnë bisedat e tyre para klasës.",
      "Nëse një nxënës ju rrëfehet më pas: dëgjoni me qetësi, falënderojeni, mos premtoni fshehtësi dhe ndiqni procedurën e shkollës për mbrojtjen e fëmijëve.",
      "Mbani një ton të qetë: pa histori të frikshme dhe pa fajësim.",
      "Grupet e përziera funksionojnë mirë. Kujtojini klasës se edhe djemtë janë shënjestër.",
    ],
    materials: "Nevojiten: projektor ose ekran i madh, ky aplikacion dhe fleta për printim.",
    print: "Printo",
  },
  certificate: {
    title: "Vërtetim",
    nameLabel: "Emri në vërtetim",
    namePlaceholder: "Emri dhe mbiemri",
    note: "Emri shfaqet vetëm në këtë ekran. Nuk ruhet askund.",
    heading: "Vërtetim pjesëmarrjeje",
    body: "mori pjesë në punëtorinë",
    workshop: "Njohja e grooming-ut në internet",
    dateLabel: "Data",
    signature: "Drejtuesi i punëtorisë",
    print: "Printo",
  },
  parents: {
    title: "Prezantim për prindërit",
    prev: "Prapa",
    next: "Para",
    fullscreen: "Ekran i plotë",
    counter: (i: number, n: number) => `${i} / ${n}`,
    slides: {
      cover: { title: "Siguria e fëmijëve në internet", sub: "Një udhëzues i shkurtër për prindërit" },
      what: { title: "Çfarë është grooming-u?", text: "Dikush në internet ndërton besim me një fëmijë ose adoleshent për ta shfrytëzuar, shpesh seksualisht. Zakonisht fillon me vëmendje, komplimente dhe dhurata, jo me diçka që duket e rrezikshme." },
      how: { title: "Si shkon zakonisht", points: ["Vëmendje, komplimente dhe dhurata", "Sekrete dhe kalim në aplikacione private", "Kërkesa për foto ose për takim", "Presion, kërcënime dhe fajësim"] },
      signs: { title: "Shenjat paralajmëruese në bisedë" },
      home: { title: "Çfarë mund të vini re në shtëpi", points: ["Më shumë fshehje e telefonit dhe e ekranit", "Dhurata, kredite ose para të reja me burim të paqartë", "Ndryshime në humor pas përdorimit të internetit", "Një „mik“ i ri që nuk e takoni kurrë"] },
      talk: { title: "Si të flisni për këtë", points: ["Qëndroni të qetë dhe falënderojeni fëmijën që ju tregoi", "Mos fajësoni dhe mos ia merrni telefonin si ndëshkim", "Bëni pyetje të hapura: „Çfarë ndodhi? Si u ndjeve?“", "Ruani provat. Mos i përcillni fotot seksuale, as si provë"] },
      report: { title: "Ku të kërkohet ndihmë", text: "Telefononi linjën e ndihmës ose policinë. Fillimisht ruani pamjet e ekranit." },
      app: { title: "ChatCompass", text: "Të rinjtë mund të kontrollojnë një bisedë falas dhe në mënyrë anonime. Asgjë nuk ruhet.", url: "chatcompass.vercel.app" },
    },
  },
  glossary: {
    title: "Fjalorth",
    intro: "Fjalë që dëgjohen kur flitet për sigurinë në internet, të shpjeguara thjesht.",
    terms: [
      { term: "Grooming", def: "Ndërtimi i besimit me një fëmijë ose adoleshent për ta shfrytëzuar, shpesh seksualisht. Ndodh hap pas hapi." },
      { term: "Sextortion (shantazh seksual)", def: "Shantazh me foto ose video intime: „Dërgo më shumë, ose do t'i shpërndaj këto.“" },
      { term: "Catfishing", def: "Paraqitja si dikush tjetër në internet, me foto të huaja, emër të rremë ose moshë të rreme." },
      { term: "Kalimi në një aplikacion privat", def: "Zhvendosja e bisedës nga një aplikacion publik në një privat ose të koduar, ku askush tjetër nuk e sheh." },
      { term: "Love bombing", def: "Shumë vëmendje, komplimente dhe dashuri në shumë pak kohë, për të krijuar shpejt afërsi." },
      { term: "Izolimi", def: "Kthimi i dikujt kundër shokëve dhe familjes, që të mbështetet vetëm te ti." },
      { term: "Ndarja e vendndodhjes", def: "Funksione që tregojnë ku je, si Snap Map ose vendndodhja live. Më mirë t'i mbash të fikura ose vetëm për njerëz që i njeh." },
      { term: "Pamje ekrani", def: "Një foto e ekranit që tregon çfarë ndodhi. Ruaje para se të bllokosh; është provë." },
      { term: "Raportimi", def: "Njoftimi i aplikacionit, linjës së ndihmës ose policisë për sjellje të dëmshme. Mund të raportosh edhe pas bllokimit." },
    ],
  },
  exercise: {
    find: "Gjej fillimisht shenjat",
    findHint: "Prek fjalët që të shqetësojnë, pastaj voto.",
    found: (n: number, total: number) => `U gjetën ${n} nga ${total} shenja paralajmëruese.`,
    missed: "Të humbura:",
    ageAll: "Të gjitha moshat",
    ageYounger: "Mosha 10–12",
    ageNote: "Për moshën 10–12 janë lënë jashtë bisedat për foto seksuale dhe shantazh.",
    fullscreen: "Ekran i plotë",
  },
  back: "Kthehu te punëtoritë",
};

export const WORKSHOP_PLUS: Record<Lang, WorkshopPlus> = { en, sr, hr, bs, cnr: bs, mk, sq };
