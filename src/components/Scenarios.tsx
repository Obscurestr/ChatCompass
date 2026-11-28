"use client";

// FR-027b — "What would you do?": short branching stories. At each step the class picks a choice and
// sees the outcome (good / not bad / risky). On the device only; nothing stored.

import { useState } from "react";
import { WORKSHOP_PLUS, type Verdict } from "../copy/workshopsPlus";
import { useLocale } from "../i18n/LocaleProvider";

const VERDICT_STYLE: Record<Verdict, string> = {
  good: "bg-marker-mint",
  ok: "bg-marker-yellow",
  risky: "bg-marker-rose",
};

export default function Scenarios() {
  const { lang } = useLocale();
  const s = WORKSHOP_PLUS[lang].scenarios;
  const [story, setStory] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const reset = () => {
    setStory(null);
    setStep(0);
    setChoice(null);
    setDone(false);
  };

  // Story list
  if (story === null) {
    return (
      <ul className="space-y-4">
        {s.list.map((sc, i) => (
          <li key={sc.title} className="rounded-sheet border-2 border-ink bg-paper p-5">
            <h2 className="font-display text-[1.25rem] font-bold">{sc.title}</h2>
            <p className="mt-2">{sc.intro}</p>
            <button
              type="button"
              onClick={() => setStory(i)}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
            >
              {s.start}
            </button>
          </li>
        ))}
      </ul>
    );
  }

  const sc = s.list[story];

  if (done) {
    return (
      <div className="rounded-sheet border-2 border-ink bg-paper p-6 text-center">
        <p className="label-doodle">{s.remember}</p>
        <p className="mt-2 font-display text-section font-bold">{sc.takeaway}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {s.again}
        </button>
      </div>
    );
  }

  const current = sc.steps[step];
  const picked = choice !== null ? current.choices[choice] : null;
  const last = step === sc.steps.length - 1;

  return (
    <div>
      <p className="label-doodle text-center">
        {sc.title} · {s.step(step + 1, sc.steps.length)}
      </p>
      {step === 0 && <p className="mx-auto mt-3 text-center text-ink-muted">{sc.intro}</p>}
      <p className="mt-4 rounded-sheet border-2 border-ink bg-paper p-6 text-center font-display text-[1.25rem] font-bold leading-snug md:text-[1.625rem]">
        {current.text}
      </p>

      <div className="mt-5 space-y-3">
        {current.choices.map((c, i) => {
          const chosen = choice === i;
          return (
            <button
              key={c.label}
              type="button"
              disabled={choice !== null}
              aria-pressed={chosen}
              onClick={() => setChoice(i)}
              className={`block min-h-14 w-full rounded-sheet border-2 px-5 py-3 text-left font-bold ${
                choice === null
                  ? "border-ink/20 bg-paper btn-outline-hover"
                  : chosen
                    ? `border-ink ${VERDICT_STYLE[c.verdict]}`
                    : `border-ink/10 ${VERDICT_STYLE[c.verdict]} opacity-60`
              } ${choice !== null ? "cursor-default" : ""}`}
            >
              {c.label}
              {choice !== null && <span className="mt-1 block text-small font-normal">{s.verdicts[c.verdict]}</span>}
            </button>
          );
        })}
      </div>

      {picked && (
        <section aria-live="polite" className="mt-6 rounded-sheet bg-blush p-5 text-center">
          <p className="font-display text-section font-bold">{s.verdicts[picked.verdict]}</p>
          <p className="mx-auto mt-2">{picked.feedback}</p>
          <button
            type="button"
            onClick={() => {
              if (last) setDone(true);
              else {
                setStep(step + 1);
                setChoice(null);
              }
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
          >
            {last ? s.finish : s.next}
          </button>
        </section>
      )}
    </div>
  );
}
