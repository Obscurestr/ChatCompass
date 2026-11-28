"use client";

// FR-027 — class exercise for workshops: a made-up chat on a projector, the class votes,
// then the answer with the warning signs marked in the chat and explained.
// FR-027c — "find the signs" mode (tap words first, then see what was found and missed),
// a filter for ages 10–12, and full screen for projectors.
// Runs entirely on the device: no AI call, nothing sent or stored.

import Link from "next/link";
import { useState } from "react";
import { shortSources } from "../config/sources";
import { WORKSHOPS, type PracticeChat } from "../copy/workshops";
import { WORKSHOP_PLUS } from "../copy/workshopsPlus";
import { useLocale } from "../i18n/LocaleProvider";
import { findQuote } from "../lib/highlight";
import type { Risk } from "../lib/schema";
import FullscreenButton from "./FullscreenButton";
import JumpTo from "./JumpTo";

const RISKS: Risk[] = ["low", "watch", "high"];
const MARKER: Record<Risk, string> = { low: "bg-marker-mint", watch: "bg-marker-yellow", high: "bg-marker-rose" };

/** Chats about sexual images or sextortion are left out for ages 10–12. */
export const forYounger = (chat: PracticeChat) =>
  !chat.marks.some((m) => m.category === "images" || m.category === "threats_guilt");

type Range = [number, number];
const overlap = (a: Range, b: Range) => a[0] < b[1] && b[0] < a[1];

/** Words of a line with their [start, end) offsets. */
function words(text: string): Array<{ word: string; range: Range }> {
  const out: Array<{ word: string; range: Range }> = [];
  for (const m of text.matchAll(/\S+/g)) out.push({ word: m[0], range: [m.index, m.index + m[0].length] });
  return out;
}

/** The first range of each mark, per line. */
function markRanges(chat: PracticeChat): Array<{ line: number; range: Range; quote: string }> {
  return chat.marks.flatMap((m) => {
    for (let line = 0; line < chat.lines.length; line++) {
      const r = findQuote(chat.lines[line][1], m.quote)[0];
      if (r) return [{ line, range: r as Range, quote: m.quote }];
    }
    return [];
  });
}

/** One chat line: plain, with tappable words (find mode), or with the answer's marks. */
function Line({
  text,
  lineIndex,
  chat,
  revealed,
  markClass,
  findMode,
  picked,
  onToggle,
}: {
  text: string;
  lineIndex: number;
  chat: PracticeChat;
  revealed: boolean;
  markClass: string;
  findMode: boolean;
  picked: Set<string>;
  onToggle: (key: string) => void;
}) {
  if (!revealed) {
    if (!findMode) return <>{text}</>;
    return (
      <>
        {words(text).map(({ word, range }, i) => {
          const key = `${lineIndex}:${range[0]}`;
          const on = picked.has(key);
          return (
            <span key={key}>
              {i > 0 && " "}
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(key)}
                className={`rounded-[6px] px-0.5 ${on ? "bg-marker-yellow outline-2 outline-ink" : "hover:bg-marker-yellow/50"}`}
              >
                {word}
              </button>
            </span>
          );
        })}
      </>
    );
  }
  const ranges = markRanges(chat)
    .filter((m) => m.line === lineIndex)
    .map((m) => m.range)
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
  const x = WORKSHOP_PLUS[lang].exercise;
  const [younger, setYounger] = useState(false);
  const [findMode, setFindMode] = useState(false);
  const [index, setIndex] = useState(0);
  const [vote, setVote] = useState<Risk | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const chats = younger ? c.chats.filter(forYounger) : c.chats;
  const done = index >= chats.length;

  const go = (i: number) => {
    setIndex(i);
    setVote(null);
    setPicked(new Set());
  };
  const toggle = (key: string) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const controls = (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <div role="group" className="inline-flex rounded-full border-2 border-ink/15 bg-paper p-1">
        {[false, true].map((y) => (
          <button
            key={String(y)}
            type="button"
            aria-pressed={younger === y}
            onClick={() => {
              setYounger(y);
              go(0);
            }}
            className={`min-h-9 rounded-full px-3 font-display text-small font-bold ${younger === y ? "bg-ink text-milk" : "hover:bg-blush"}`}
          >
            {y ? x.ageYounger : x.ageAll}
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={findMode}
        onClick={() => {
          setFindMode(!findMode);
          setPicked(new Set());
        }}
        className={`inline-flex min-h-11 items-center rounded-full border-2 px-4 font-display text-small font-bold ${
          findMode ? "border-ink bg-marker-yellow" : "border-ink/15 bg-paper btn-outline-hover"
        }`}
      >
        {x.find}
      </button>
      <FullscreenButton label={x.fullscreen} />
    </div>
  );

  if (done) {
    return (
      <div>
        {controls}
        <div className="mt-6 rounded-sheet border-2 border-ink bg-paper p-6 text-center">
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
            onClick={() => go(0)}
            className="mt-3 inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
          >
            {c.restart}
          </button>
        </div>
      </div>
    );
  }

  const chat = chats[index];
  const revealed = vote !== null;
  const markClass = chat.risk === "high" ? "bg-marker-rose" : "bg-marker-yellow";
  const categories = [...new Set(chat.marks.map((m) => m.category))];

  // Find mode: which marks did the class tap at least one word of?
  const pickedRanges = [...picked].map((key) => {
    const [line, start] = key.split(":").map(Number);
    const w = words(chat.lines[line][1]).find((wd) => wd.range[0] === start);
    return { line, range: w?.range ?? ([start, start] as Range) };
  });
  const marks = markRanges(chat);
  const found = marks.filter((m) => pickedRanges.some((p) => p.line === m.line && overlap(p.range, m.range)));
  const missed = marks.filter((m) => !found.includes(m));

  return (
    <div>
      {controls}
      {younger && <p className="mt-2 text-center text-small text-ink-muted">{x.ageNote}</p>}
      <p className="label-doodle mt-4 text-center">{c.progress(index + 1, chats.length)}</p>
      <JumpTo label={c.choose} count={chats.length} current={index} onPick={go} />
      {findMode && !revealed && <p className="mt-3 text-center font-bold">{x.findHint}</p>}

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
              <Line
                text={text}
                lineIndex={i}
                chat={chat}
                revealed={revealed}
                markClass={markClass}
                findMode={findMode}
                picked={picked}
                onToggle={toggle}
              />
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
          {findMode && marks.length > 0 && (
            <div className="mt-3 rounded-[14px] bg-paper p-4">
              <p className="font-bold">{x.found(found.length, marks.length)}</p>
              {missed.length > 0 && (
                <p className="mt-1 text-small">
                  {x.missed} {missed.map((m) => `„${m.quote}“`).join(", ")}
                </p>
              )}
            </div>
          )}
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
                go(index + 1);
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
