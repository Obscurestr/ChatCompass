"use client";

// FR-027b — glossary for parents and teachers.

import WorkshopPage from "../../../../../components/WorkshopPage";
import { WORKSHOP_PLUS } from "../../../../../copy/workshopsPlus";
import { useLocale } from "../../../../../i18n/LocaleProvider";

export default function GlossaryPage() {
  const { lang } = useLocale();
  const g = WORKSHOP_PLUS[lang].glossary;
  return (
    <WorkshopPage title={g.title} intro={g.intro}>
      <dl className="space-y-3">
        {g.terms.map((t) => (
          <div key={t.term} className="rounded-sheet border-2 border-ink/15 bg-paper p-4">
            <dt className="font-display text-[1.125rem] font-bold">{t.term}</dt>
            <dd className="mt-1">{t.def}</dd>
          </div>
        ))}
      </dl>
    </WorkshopPage>
  );
}
