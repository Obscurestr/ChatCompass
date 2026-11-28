"use client";

// FR-027b — presentation for a parent meeting.

import ParentSlides from "../../../../../components/ParentSlides";
import WorkshopPage from "../../../../../components/WorkshopPage";
import { WORKSHOP_PLUS } from "../../../../../copy/workshopsPlus";
import { useLocale } from "../../../../../i18n/LocaleProvider";

export default function ParentsPage() {
  const { lang } = useLocale();
  return (
    <WorkshopPage title={WORKSHOP_PLUS[lang].parents.title} wide>
      <ParentSlides />
    </WorkshopPage>
  );
}
