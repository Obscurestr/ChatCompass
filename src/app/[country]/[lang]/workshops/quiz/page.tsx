"use client";

// FR-027 — true-or-false quiz, full page for a projector.

import Link from "next/link";
import LocaleSwitch from "../../../../../components/LocaleSwitch";
import MythQuiz from "../../../../../components/MythQuiz";
import { WORKSHOPS } from "../../../../../copy/workshops";
import { useLocale } from "../../../../../i18n/LocaleProvider";

export default function QuizPage() {
  const { lang, href } = useLocale();
  const w = WORKSHOPS[lang];
  return (
    <main className="mx-auto max-w-[760px] px-5 pt-20 pb-16">
      <LocaleSwitch />
      <h1 className="text-center text-headline">{w.quiz.title}</h1>
      <p className="mx-auto mt-2 text-center text-ink-muted">{w.quiz.intro}</p>
      <div className="mt-8">
        <MythQuiz />
      </div>
      <div className="mt-10 text-center">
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
