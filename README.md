# ChatCompass

**A free, private web app that helps teenagers in the Western Balkans recognise online grooming, understand why a chat is worrying, and reach real help in their own language.**

🔗 **Live app:** [chatcompass.vercel.app](https://chatcompass.vercel.app) · Built for the SheSafe Online Regional Hackathon 2026, Case 3 "Grooming and trust".

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/1-country.png" width="220" alt="Country picker: Serbia, Croatia, Bosnia and Herzegovina, Montenegro, North Macedonia, Albania"><br><sub>1. Pick your country</sub></td>
    <td align="center"><img src="docs/screenshots/2-home.png" width="220" alt="Home screen: paste messages or add a screenshot"><br><sub>2. Paste a chat or add a screenshot</sub></td>
    <td align="center"><img src="docs/screenshots/3-result.png" width="220" alt="High-risk result with the helplines shown first"><br><sub>3. Serious result: help comes first</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/4-marked.png" width="220" alt="The chat with the worrying phrases highlighted, and next steps"><br><sub>4. Worrying phrases highlighted</sub></td>
    <td align="center"><img src="docs/screenshots/5-why.png" width="220" alt="Bottom sheet explaining why a phrase matters, with research cited"><br><sub>5. Why it matters, with research</sub></td>
    <td align="center"><img src="docs/screenshots/6-macedonian.png" width="220" alt="Home screen in Macedonian Cyrillic"><br><sub>6. Six languages + English</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/7-workshops.png" width="220" alt="Workshops page for schools and parents"><br><sub>7. Workshops for schools</sub></td>
    <td align="center"><img src="docs/screenshots/8-class.png" width="220" alt="Class exercise: the class votes on a made-up chat"><br><sub>8. Class exercise (30 chats)</sub></td>
    <td align="center"><img src="docs/screenshots/9-scenario.png" width="220" alt="Branching scenario: what would you do?"><br><sub>9. "What would you do?" stories</sub></td>
  </tr>
</table>

<sub>All chats shown are made up.</sub>

---

## What it does

A teenager who feels that something is off in an online chat can:

1. **Paste the messages or add up to 5 screenshots.** Screenshots are read on the phone itself; the image is never uploaded.
2. **Get a calm, clear answer:** a risk level (*no clear warning signs* / *worth a closer look* / *take this seriously*), the worrying phrases highlighted right in the chat, and a plain-language explanation of each one, with the research behind it.
3. **Know what to do next:** 2–4 concrete steps (don't send anything, save screenshots, don't meet, don't share your location, tell an adult), ready-made messages for telling a parent or teacher, and **a helpline for her country one tap away**.
4. **Leave instantly:** the **Exit** button (or Esc twice) replaces the page with a weather site, on every screen.

More for young people: an identity checklist ("Who's on the other side?"), how to block and report on Instagram, Snapchat, TikTok and Discord, a warning-signs guide, and *Read aloud* with an on-device voice.

### Countries and languages

| Country | Default language | Child helpline | Police |
|---|---|---|---|
| Serbia | Serbian (Latin) | NADEL 116 111 | 192 |
| Croatia | Croatian | Hrabri telefon 116 111 | 192 |
| Bosnia and Herzegovina | Bosnian (also Croatian, Serbian) | Plavi telefon 080 05 03 05 | 122 |
| Montenegro | Montenegrin | Dječja linija 116 111 | 122 |
| North Macedonia | Macedonian (Cyrillic) | Ало Бушавко 0800 12222 | 192 |
| Albania | Albanian | ALO 116 111 | 129 |

The language can be switched at any time (all six plus English); the helplines stay those of the chosen country. Chats can be in any of these languages, including Serbian Cyrillic; the answer comes in the chosen language and quotes stay in the original.

---

## How a check works

```mermaid
flowchart LR
    A["Chat text<br/>or screenshots"] --> B["On the phone:<br/>read screenshots (OCR),<br/>hide numbers, emails, links"]
    B -->|"masked text only"| C["Server:<br/>safety rules<br/>(always flag photo requests,<br/>threats, meeting)"]
    C --> D["Claude API:<br/>finds warning signs,<br/>answers in her language"]
    D --> E["Server checks:<br/>quotes must exist,<br/>never says 'safe',<br/>max 2-sentence summary"]
    E --> F["Result on the phone:<br/>highlights, why it matters,<br/>next steps, helplines"]
```

- **Safety rules in code** run before and after the AI. Photo requests, threats, blackmail and proposed meetings are always rated *serious*, in every supported language (Cyrillic included), even if the AI rates them lower or is unavailable.
- **The AI is told** to explain, not to judge: warm, short sentences, gender-neutral wording, the word "predators" for the tactic in general, never "this chat is safe".

---

## Privacy by design

- **No accounts, no database, no cookies, no analytics.** Country and language live only in the URL.
- **Screenshots never leave the phone.** They are read in the browser with Tesseract (WebAssembly); only the extracted, masked text is sent.
- **Phone numbers, emails and links are masked** before anything is sent.
- **Our server never logs or stores the chat.** The only log line per request is status and timing.
- **The AI provider:** the text is sent to Anthropic's Claude API for this one check. Under Anthropic's API terms it is not used for training and is deleted within 30 days.
- **Discretion:** a neutral tab title, `noindex`, `no-referrer`, the Exit button on every screen, and an honest note on the Help page that the visit can stay in browser history (with a tip to use a private window).

---

## Workshops: how the project earns money

**The check for children is free, forever, with no ads and no paywall.** Income comes from adults: workshops for schools, parents and organisations, and sponsors who pay for a workshop in a school that can't afford one. Everything a workshop needs is built into the app (open the link at the bottom of the home screen):

| Tool | What's in it |
|---|---|
| **Class exercise** | 30 made-up chats in every language, covering all 11 warning signs plus harmless ones. The class votes, then sees the marked phrases, why they matter and questions for discussion. "Find the signs" mode, an ages 10–12 filter and full screen for projectors. |
| **True or false** | 30 statements about common myths, each with a short explanation. |
| **"What would you do?"** | 3 branching stories × 3 decisions, with the outcome of every choice. |
| **Lesson plan** | A 45-minute plan for teachers, step by step, printable. |
| **Certificate** | A printable certificate of participation (the name is never stored). |
| **Parent presentation** | 8 slides for a parent meeting, with the helplines of the chosen country. |
| **Glossary** | Grooming, sextortion, catfishing, love bombing and more, explained simply. |

---

## Screenshot reading accuracy

We measured how well screenshots are read, using 30 made-up chat screenshots in six app styles and five languages, run through the real app in Chrome. Fixing how lines are assigned to each speaker, filtering by word instead of by line (so one emoji no longer drops a whole message), removing timestamps and read ticks, and upscaling small screenshots took the share of wrongly read characters from **18.9 % to 1.1 %**. On a second, harder set (low-resolution, compressed JPEGs) the result is **1.8 %**.

<img src="docs/charts/ocr-benchmark.svg" width="760" alt="Dumbbell chart of character error by chat app, before and after: WhatsApp dark 52.1% to 1.4%, WhatsApp 18.4% to 0.9%, Viber 17.2% to 0.9%, iMessage 2.2% to 0.9%, Messenger 2.0% to 1.6%, Instagram dark 1.9% to 1.0%">

| Chat app style | Before | After |
|---|---:|---:|
| WhatsApp (dark) | 52.1 % | 1.4 % |
| WhatsApp | 18.4 % | 0.9 % |
| Viber | 17.2 % | 0.9 % |
| iMessage | 2.2 % | 0.9 % |
| Messenger | 2.0 % | 1.6 % |
| Instagram (dark) | 1.9 % | 1.0 % |

<sub>Per-style "before" values leave out one screenshot whose first run timed out while the test server was starting; with it included the overall mean before is 18.9 %, without it 16.1 %.</sub>

---

## Research behind the warning signs

Every explanation cites the research it is based on (author, year); the full list is in the warning-signs guide.

- O'Connell, R. (2003). *A typology of cybersexploitation and online grooming practices.* University of Central Lancashire.
- Craven, S., Brown, S., & Gilchrist, E. (2006). Sexual grooming of children: Review of literature and theoretical considerations. *Journal of Sexual Aggression, 12*(3), 287–299.
- Wolak, J., Finkelhor, D., Mitchell, K. J., & Ybarra, M. L. (2008). Online "predators" and their victims. *American Psychologist, 63*(2), 111–128.
- Whittle, H., Hamilton-Giachritsis, C., Beech, A., & Collings, G. (2013). A review of online grooming: Characteristics and concerns. *Aggression and Violent Behavior, 18*(1), 62–70.
- Wolak, J., & Finkelhor, D. (2016). *Sextortion: Findings from a survey of 1,631 victims.* Crimes against Children Research Center.
- Winters, G. M., & Jeglic, E. L. (2017). Stages of sexual grooming. *Deviant Behavior, 38*(6), 724–733.
- Kloess, J. A., Hamilton-Giachritsis, C. E., & Beech, A. R. (2019). Offense processes of online sexual grooming and abuse of children via internet communication platforms. *Sexual Abuse, 31*(1), 73–96.
- Thorn (2022). *Online grooming: Examining risky encounters amid everyday digital socialization.*

---

## Tech stack

| Area | Technology |
|---|---|
| App | **Next.js 16** (App Router), **React 19**, **TypeScript**; every country × language page pre-rendered |
| Design | **Tailwind CSS v4**; Quicksand + Atkinson Hyperlegible Next, Comfortaa + Nunito for Cyrillic |
| AI | **Claude API** (Anthropic) with structured output, validated with **zod** |
| Safety | Multilingual keyword and pattern rules with Cyrillic transliteration; server-side post-processing |
| On-device | **Tesseract.js** (WebAssembly) with Serbian, Croatian, Bosnian, Macedonian, Albanian and English models; masking; **Web Speech API** |
| Platform | Installable **PWA**; hosted on **Vercel** with automatic deploys from GitHub |
| Quality | **Vitest** (146 tests), **Playwright** browser checks and an OCR benchmark |
| Process | **Spec Kit**: constitution → spec → plan → tasks |

---

## Run it locally

Requires Node.js 24.

```bash
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
npm test                     # Vitest
npm run build                # production build
```

| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Claude API key (server only, never committed) |
| `ANTHROPIC_MODEL` | Model id, default `claude-sonnet-5-5` |
| `NEXT_PUBLIC_EXIT_URL` | Neutral site the Exit button opens, default `https://weather.com` |
| `NEXT_PUBLIC_APP_NAME` | Tab and home-screen name; set a neutral one (e.g. "Notes") for extra discretion |
| `DEMO_MODE` | `fallback` serves pre-recorded results for the English samples if the AI is unavailable |
| `NEXT_PUBLIC_WORKSHOP_EMAIL` | Address for workshop requests; without it the request form is hidden |

The OCR language files are copied into `public/ocr/` automatically before `dev` and `build`, so the browser loads them from our own domain.

## Project structure

```
src/
  app/(start)/            country picker (/)
  app/[country]/[lang]/   the app: check, help, guides, workshops/*
  app/api/analyze/        the one server route (Claude call + safety rules)
  components/             UI (PasteSheet, MarkedText, HelpBlock, ClassExercise, …)
  copy/                   all text, one file per language + workshop content
  config/                 helplines per country, research references, limits
  i18n/                   languages, countries, LocaleProvider
  lib/                    masking, safety floor, prompt, OCR pipeline, post-processing (+ tests)
specs/001-proveri-mi-ovo/ spec, plan, tasks, research, quickstart (manual test scenarios)
.specify/memory/          constitution (overrides everything else)
```

## Honest limits

- ChatCompass **explains and points to help; it is not a replacement for a helpline or the police.** In immediate danger, call the police.
- The AI can be wrong. That's why the most serious patterns are caught by fixed rules, and the app never tells anyone a chat is safe.
- The translations and the safety-rule phrases still need a review by native speakers of each language.

---

<sub>Built with spec-driven development for the SheSafe Online Regional Hackathon, November 2026.</sub>
