"use client";

// FR-027b — 45-minute lesson plan for teachers, printable.

import Link from "next/link";
import WorkshopPage from "../../../../../components/WorkshopPage";
import { WORKSHOP_PLUS } from "../../../../../copy/workshopsPlus";
import { useLocale } from "../../../../../i18n/LocaleProvider";

export default function PlanPage() {
  const { lang, href } = useLocale();
  const w = WORKSHOP_PLUS[lang];
  const p = w.plan;
  return (
    <WorkshopPage title={p.title}>
      <div className="flex flex-wrap justify-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {p.print}
        </button>
        <Link
          href={href("/workshops/certificate")}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
        >
          {w.cards.plan.cta2}
        </Link>
      </div>

      <section className="mt-8 break-inside-avoid">
        <h2 className="text-section">{p.goalsTitle}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {p.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p className="mt-3 text-small text-ink-muted">{p.materials}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-section">{p.stepsTitle}</h2>
        <ol className="mt-3 space-y-3">
          {p.steps.map((s) => (
            <li key={s.time} className="break-inside-avoid rounded-sheet border-2 border-ink/15 bg-paper p-4">
              <p className="label-doodle">{s.time}</p>
              <p className="mt-1 font-display text-[1.125rem] font-bold">{s.title}</p>
              <p className="mt-1">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 break-inside-avoid rounded-sheet bg-blush p-5">
        <h2 className="text-section">{p.tipsTitle}</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          {p.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </WorkshopPage>
  );
}
