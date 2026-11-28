"use client";

// FR-027b — printable certificate of participation. The name is typed on screen and lives only in
// this component's memory: never stored, never sent.

import { useState, useSyncExternalStore } from "react";
import Doodle from "../../../../../components/Doodle";
import WorkshopPage from "../../../../../components/WorkshopPage";
import { WORKSHOP_PLUS } from "../../../../../copy/workshopsPlus";
import { useLocale } from "../../../../../i18n/LocaleProvider";
import { LANG_INFO } from "../../../../../i18n/locales";

const noSubscribe = () => () => {};

export default function CertificatePage() {
  const { lang } = useLocale();
  const c = WORKSHOP_PLUS[lang].certificate;
  const [name, setName] = useState("");
  // Today's date, read in the browser only (the page itself is prerendered).
  const locale = LANG_INFO[lang].htmlLang === "cnr" ? "sr-Latn-ME" : LANG_INFO[lang].htmlLang;
  const date = useSyncExternalStore(noSubscribe, () => new Date().toLocaleDateString(locale), () => "");

  return (
    <WorkshopPage title={c.title} hideTitleInPrint>
      <div className="print:hidden">
        <label className="block font-bold">
          {c.nameLabel}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={c.namePlaceholder}
            autoComplete="off"
            className="mt-1 block min-h-11 w-full rounded-[14px] border-2 border-ink/20 bg-paper px-4 py-2 focus:border-berry focus:outline-none"
          />
        </label>
        <p className="mt-2 text-small text-ink-muted">{c.note}</p>
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
          >
            {c.print}
          </button>
        </div>
      </div>

      {/* The certificate itself (preview on screen, the only thing printed). */}
      <div className="mt-8 rounded-sheet border-[6px] border-double border-ink bg-paper px-6 py-10 text-center print:mt-0 print:border-[8px] print:py-16">
        <Doodle name="heart" className="mx-auto" />
        <p className="mt-6 font-display text-[1.75rem] font-bold md:text-[2.25rem]">{c.heading}</p>
        <p className="mx-auto mt-8 min-h-[2.5rem] max-w-[28rem] border-b-2 border-ink/40 font-display text-[1.75rem] font-bold">
          {name}
        </p>
        <p className="mt-6">{c.body}</p>
        <p className="mt-2 font-display text-[1.25rem] font-bold">„{c.workshop}“</p>
        <div className="mx-auto mt-12 flex max-w-[28rem] justify-between gap-6 text-small">
          <div className="flex-1 border-t-2 border-ink/40 pt-1">
            {c.dateLabel}: {date}
          </div>
          <div className="flex-1 border-t-2 border-ink/40 pt-1">{c.signature}</div>
        </div>
        {/* The brand, not APP_NAME: that one may be a neutral name for discretion on a child's phone. */}
        <p className="mt-8 text-small text-ink-muted">ChatCompass</p>
      </div>
    </WorkshopPage>
  );
}
