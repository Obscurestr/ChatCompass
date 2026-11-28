"use client";

// FR-027 — true-or-false quiz about common myths, for workshops. On the device only; nothing stored.

import { useState } from "react";
import { WORKSHOPS } from "../copy/workshops";
import { useLocale } from "../i18n/LocaleProvider";
import JumpTo from "./JumpTo";

export default function MythQuiz() {
  const { lang } = useLocale();
  const q = WORKSHOPS[lang].quiz;
  const [index, setIndex] = useState(0);
  const [vote, setVote] = useState<boolean | null>(null);

  if (index >= q.items.length) {
    return (
      <div className="rounded-sheet border-2 border-ink bg-paper p-6 text-center">
        <p className="font-display text-section font-bold">{q.done}</p>
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setVote(null);
          }}
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {q.restart}
        </button>
      </div>
    );
  }

  const item = q.items[index];
  const revealed = vote !== null;
  const options: Array<[boolean, string]> = [
    [true, q.trueLabel],
    [false, q.falseLabel],
  ];

  return (
    <div>
      <p className="label-doodle text-center">{q.progress(index + 1, q.items.length)}</p>
      <JumpTo
        label={q.choose}
        count={q.items.length}
        current={index}
        onPick={(i) => {
          setIndex(i);
          setVote(null);
        }}
      />
      <p className="mt-4 rounded-sheet border-2 border-ink bg-paper p-6 text-center font-display text-[1.375rem] font-bold leading-snug md:text-[1.75rem]">
        {item.statement}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {options.map(([value, label]) => {
          const right = revealed && value === item.answer;
          const chosen = vote === value;
          return (
            <button
              key={label}
              type="button"
              disabled={revealed}
              aria-pressed={chosen}
              onClick={() => setVote(value)}
              className={`min-h-14 rounded-sheet border-2 px-4 py-3 font-display text-[1.125rem] font-bold ${
                right ? "border-ink bg-marker-mint" : chosen ? "border-ink bg-marker-rose" : "border-ink/20 bg-paper"
              } ${revealed ? "cursor-default" : "btn-outline-hover"}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {revealed && (
        <section aria-live="polite" className="mt-6 rounded-sheet bg-blush p-5 text-center">
          <p className="font-display text-section font-bold">
            {vote === item.answer ? q.correct : `${q.notQuite} ${q.answerIs} ${item.answer ? q.trueLabel : q.falseLabel}`}
          </p>
          <p className="mx-auto mt-2">{item.why}</p>
          <button
            type="button"
            onClick={() => {
              setIndex(index + 1);
              setVote(null);
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
          >
            {q.next}
          </button>
        </section>
      )}
    </div>
  );
}
