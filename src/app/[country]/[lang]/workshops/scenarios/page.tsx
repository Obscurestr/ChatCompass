"use client";

// FR-027b — "What would you do?" branching stories.

import FullscreenButton from "../../../../../components/FullscreenButton";
import Scenarios from "../../../../../components/Scenarios";
import WorkshopPage from "../../../../../components/WorkshopPage";
import { WORKSHOP_PLUS } from "../../../../../copy/workshopsPlus";
import { useLocale } from "../../../../../i18n/LocaleProvider";

export default function ScenariosPage() {
  const { lang } = useLocale();
  const w = WORKSHOP_PLUS[lang];
  return (
    <WorkshopPage title={w.scenarios.title} intro={w.scenarios.intro}>
      <div className="mb-6 text-center">
        <FullscreenButton label={w.exercise.fullscreen} />
      </div>
      <Scenarios />
    </WorkshopPage>
  );
}
