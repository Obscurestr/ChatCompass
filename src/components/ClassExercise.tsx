"use client";

// FR-027 — class exercise for workshops: a made-up chat on a projector, the class votes,
// then the answer with the warning signs marked in the chat and explained.
// Runs entirely on the device: no AI call, nothing sent or stored.

import Link from "next/link";
import { useState } from "react";
import { shortSources } from "../config/sources";
import { WORKSHOPS, type PracticeChat } from "../copy/workshops";
import { useLocale } from "../i18n/LocaleProvider";
import JumpTo from "./JumpTo";
import { findQuote } from "../lib/highlight";
import type { Risk } from "../lib/schema";

const RISKS: Risk[] = ["low", "watch", "high"];
const MARKER: Record<Risk, string> = { low: "bg-marker-mint", watch: "bg-marker-yellow", high: "bg-marker-rose" };

/** One chat line with the answer's quotes highlighted (only after the vote). */
function Line({ text, chat, revealed, markClass }: { text: string; chat: PracticeChat; revealed: boolean; markClass: string }) {
  if (!revealed) return <>{text}</>;
  const ranges = chat.marks
    .flatMap((m) => findQuote(text, m.quote).slice(0, 1))
    .sort((a, b) => a[0] - b[0]);
  const parts: React.ReactNode[] = [];
  let pos = 0;
  ranges.forEach(([start, end], i) => {
    if (start < pos) return;
    if (start > pos) parts.push(text.slice(pos, start));
    parts.push(
      <span key={i} className={`rounded-mark px-1 [box-decoration-break:clone] ${markClass}`}>
        {text.slice(start, end)}
      </span>,
    );
    pos = end;
  });
  parts.push(text.slice(pos));
  return <>{parts}</>;
}

export default function ClassExercise() {
  const { copy, lang, href } = useLocale();
  const c = WORKSHOPS[lang].classroom;
  const [index, setIndex] = useState(0);
  const [vote, setVote] = useState<Risk | null>(null);
  const done = index >= c.chats.length;

  if (done) {
    return (
      <div className="rounded-sheet border-2 border-ink bg-paper p-6 text-center">
        <p className="font-display text-section font-bold">{c.done}</p>
        <Link
          href={href("/workshops/quiz")}
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {c.quizCta}
        </Link>
        <br />
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setVote(null);
          }}
          className="mt-3 inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
        >
          {c.restart}
        </button>
      </div>
    );
  }

  const chat = c.chats[index];
  const revealed = vote !== null;
  const markClass = chat.risk === "high" ? "bg-marker-rose" : "bg-marker-yellow";
  const categories = [...new Set(chat.marks.map((m) => m.category))];

  return (
    <div>
      <p className="label-doodle text-center">{c.progress(index + 1, c.chats.length)}</p>
      <JumpTo
        label={c.choose}
        count={c.chats.length}
        current={index}
        onPick={(i) => {
          setIndex(i);
          setVote(null);
        }}
      />

      {/* The chat, large enough to read from the back of a classroom. */}
      <div className="mt-4 space-y-3 rounded-sheet border-2 border-ink bg-paper p-5 text-[1.125rem] md:text-[1.375rem]">
        {chat.lines.map(([side, text], i) => (
          <div key={i} className={`flex ${side === "me" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] rounded-[18px] px-4 py-2.5 ${
                side === "me" ? "rounded-br-[5px] bg-marker-mint" : "rounded-bl-[5px] bg-blush"
              }`}
            >
              <span className="sr-only">{side === "me" ? c.me : c.them}: </span>
              <Line text={text} chat={chat} revealed={revealed} markClass={markClass} />
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center font-display text-section font-bold">{c.question}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {RISKS.map((risk) => {
          const chosen = vote === risk;
          const right = revealed && risk === chat.risk;
          return (
            <button
              key={risk}
              type="button"
              disabled={revealed}
              aria-pressed={chosen}
              onClick={() => setVote(risk)}
              className={`min-h-14 rounded-sheet border-2 px-4 py-3 font-display font-bold ${
                right ? `border-ink ${MARKER[risk]}` : chosen ? "border-ink bg-paper" : "border-ink/20 bg-paper"
              } ${revealed ? "cursor-default" : "btn-outline-hover"}`}
            >
              {c.votes[risk]}
            </button>
          );
        })}
      </div>

      {revealed && (
        <section aria-live="polite" className="mt-6 rounded-sheet bg-blush p-5">
          <p className="font-display text-section font-bold">
            {vote === chat.risk ? c.correct : `${c.notQuite} ${c.answerIs} ${c.votes[chat.risk]}`}
          </p>
          {categories.length === 0 ? (
            <p className="mt-2">{c.noSigns}</p>
          ) : (
            <>
              <p className="label-doodle mt-4">{c.signsTitle}</p>
              <ul className="mt-2 space-y-3">
                {categories.map((cat) => (
                  <li key={cat}>
                    <p className="font-bold">{copy.categories[cat].title}</p>
                    <p>{copy.categories[cat].short}</p>
                    <p className="text-small text-ink-muted">
                      {copy.signSheet.sources}: {shortSources(cat)}
                    </p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {chat.discuss && chat.discuss.length > 0 && (
            <div className="mt-5 rounded-[14px] bg-paper p-4">
              <p className="label-doodle">{c.discussTitle}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 font-bold">
                {chat.discuss.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => {
                setIndex(index + 1);
                setVote(null);
                window.scrollTo({ top: 0 });
              }}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
            >
              {c.next}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
