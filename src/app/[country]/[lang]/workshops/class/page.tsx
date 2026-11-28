"use client";

// FR-027 — the class exercise, full page for a projector.

import Link from "next/link";
import ClassExercise from "../../../../../components/ClassExercise";
import LocaleSwitch from "../../../../../components/LocaleSwitch";
import { WORKSHOPS } from "../../../../../copy/workshops";
import { useLocale } from "../../../../../i18n/LocaleProvider";

export default function ClassPage() {
  const { lang, href } = useLocale();
  const w = WORKSHOPS[lang];
  return (
    <main className="mx-auto max-w-[760px] px-5 pt-20 pb-16">
      <LocaleSwitch />
      <h1 className="text-center text-headline">{w.classroom.title}</h1>
      <div className="mt-8">
        <ClassExercise />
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
