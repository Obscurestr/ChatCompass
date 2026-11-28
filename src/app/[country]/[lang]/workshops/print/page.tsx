"use client";

// FR-028 — free printable sheet: the warning signs, a short exercise and the country's helplines.
// Print styles hide the Exit pill, the language switch and the buttons.

import Link from "next/link";
import LocaleSwitch from "../../../../../components/LocaleSwitch";
import { allContacts } from "../../../../../config/help";
import { shortSources } from "../../../../../config/sources";
import { WORKSHOPS } from "../../../../../copy/workshops";
import { useLocale } from "../../../../../i18n/LocaleProvider";
import { SIGN_CATEGORIES } from "../../../../../lib/schema";

export default function PrintSheet() {
  const { copy, lang, country, href } = useLocale();
  const w = WORKSHOPS[lang];
  const s = w.sheet;
  // Exercise: the two medium/high chats without the answer.
  const exercise = [w.classroom.chats[1], w.classroom.chats[3]];

  return (
    <main className="mx-auto max-w-[760px] px-5 py-16 print:max-w-none print:p-0 print:text-[11pt]">
      <LocaleSwitch />
      <div className="text-center print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {s.print}
        </button>
      </div>

      <h1 className="mt-8 text-center text-headline print:mt-0 print:text-[20pt]">{s.title}</h1>
      <p className="mx-auto mt-2 text-center text-ink-muted">{s.intro}</p>

      <ol className="mt-6 grid gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
        {SIGN_CATEGORIES.map((key, i) => (
          <li key={key} className="break-inside-avoid rounded-[14px] border-2 border-ink/20 p-3">
            <p className="font-bold">
              {i + 1}. {copy.categories[key].title}
            </p>
            <p className="text-small">{copy.categories[key].short}</p>
            <p className="mt-1 text-small italic text-ink-muted">„{copy.categories[key].example}“</p>
            <p className="mt-1 text-[0.75rem] text-ink-muted">{shortSources(key)}</p>
          </li>
        ))}
      </ol>

      <section className="mt-6 break-inside-avoid">
        <h2 className="text-section">{s.exerciseTitle}</h2>
        <p className="text-small text-ink-muted">{s.exerciseIntro}</p>
        <div className="mt-2 space-y-3">
          {exercise.map((chat, i) => (
            <div key={i} className="rounded-[14px] border-2 border-ink/20 p-3">
              {chat.lines.map(([side, text], j) => (
                <p key={j}>
                  <span className="font-bold">{side === "me" ? w.classroom.me : w.classroom.them}:</span> {text}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 break-inside-avoid">
        <h2 className="text-section">{s.helpTitle}</h2>
        <ul className="mt-1">
          {allContacts(country).map((c) => (
            <li key={c.id}>
              <span className="font-bold">{c.kind === "police" ? copy.help.policeName : c.name}</span> {c.displayPhone} ·{" "}
              {copy.help.kinds[c.kind]}
            </li>
          ))}
        </ul>
        <p className="mt-3">
          {s.appLine} <span className="font-bold">chatcompass.vercel.app</span>
        </p>
      </section>

      <div className="mt-10 text-center print:hidden">
        <Link
          href={href("/workshops")}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
        >
          {w.back}
        </Link>
      </div>
    </main>
  );
}
