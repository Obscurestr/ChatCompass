"use client";

// FR-027b — slides for a parent meeting. Arrow keys / space / buttons; full screen for a projector.
// The "where to get help" slide uses the helplines of the chosen country. Full screen covers the whole page,
// so the Exit pill stays visible (constitution III).

import { useEffect, useState } from "react";
import { allContacts } from "../config/help";
import { WORKSHOP_PLUS } from "../copy/workshopsPlus";
import { useLocale } from "../i18n/LocaleProvider";
import { SIGN_CATEGORIES } from "../lib/schema";
import FullscreenButton from "./FullscreenButton";

export default function ParentSlides() {
  const { copy, lang, country } = useLocale();
  const p = WORKSHOP_PLUS[lang].parents;
  const sl = p.slides;
  const [i, setI] = useState(0);

  const bullets = (points: string[]) => (
    <ul className="mx-auto mt-6 max-w-[40rem] space-y-3 text-left text-[1.125rem] md:text-[1.5rem]">
      {points.map((pt) => (
        <li key={pt} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 size-3 shrink-0 rounded-full bg-marker-rose md:mt-3.5" />
          <span>{pt}</span>
        </li>
      ))}
    </ul>
  );

  const slides: Array<{ title: string; body: React.ReactNode }> = [
    { title: sl.cover.title, body: <p className="mt-4 text-[1.25rem] text-ink-muted md:text-[1.75rem]">{sl.cover.sub}</p> },
    { title: sl.what.title, body: <p className="mx-auto mt-6 max-w-[40rem] text-[1.125rem] md:text-[1.5rem]">{sl.what.text}</p> },
    { title: sl.how.title, body: bullets(sl.how.points) },
    {
      title: sl.signs.title,
      body: (
        <ul className="mx-auto mt-6 grid max-w-[44rem] gap-2 text-left sm:grid-cols-2 md:text-[1.25rem]">
          {SIGN_CATEGORIES.map((key) => (
            <li key={key} className="rounded-[14px] bg-paper px-4 py-2 font-bold">
              {copy.categories[key].title}
            </li>
          ))}
        </ul>
      ),
    },
    { title: sl.home.title, body: bullets(sl.home.points) },
    { title: sl.talk.title, body: bullets(sl.talk.points) },
    {
      title: sl.report.title,
      body: (
        <div className="mx-auto mt-6 max-w-[40rem]">
          <ul className="space-y-3">
            {allContacts(country).map((c) => (
              <li key={c.id} className="rounded-[14px] bg-paper px-5 py-3 text-[1.25rem] md:text-[1.75rem]">
                <span className="font-bold">{c.kind === "police" ? copy.help.policeName : c.name}</span>{" "}
                <span className="tabular-nums">{c.displayPhone}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 md:text-[1.25rem]">{sl.report.text}</p>
        </div>
      ),
    },
    {
      title: sl.app.title,
      body: (
        <div className="mx-auto mt-6 max-w-[40rem] md:text-[1.5rem]">
          <p>{sl.app.text}</p>
          <p className="mt-4 font-display text-[1.5rem] font-bold text-berry md:text-[2rem]">{sl.app.url}</p>
        </div>
      ),
    },
  ];
  const n = slides.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setI((x) => Math.min(n - 1, x + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setI((x) => Math.max(0, x - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  const slide = slides[i];

  return (
    <div id="slides" className="flex min-h-[70dvh] flex-col rounded-sheet bg-blush p-6 text-center">
      <div className="flex flex-1 flex-col justify-center" aria-live="polite">
        <h2 className="font-display text-[2rem] font-bold leading-tight md:text-[3rem]">{slide.title}</h2>
        {slide.body}
      </div>
      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setI(Math.max(0, i - 1))}
          disabled={i === 0}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-paper px-5 font-display font-bold btn-outline-hover disabled:opacity-40"
        >
          {p.prev}
        </button>
        <span className="font-display font-bold tabular-nums text-ink-muted">{p.counter(i + 1, n)}</span>
        <button
          type="button"
          onClick={() => setI(Math.min(n - 1, i + 1))}
          disabled={i === n - 1}
          className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-display font-bold text-milk hover:bg-berry disabled:opacity-40"
        >
          {p.next}
        </button>
      </div>
      <div className="mt-4">
        <FullscreenButton label={p.fullscreen} />
      </div>
    </div>
  );
}
