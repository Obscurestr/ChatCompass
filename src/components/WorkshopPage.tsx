"use client";

// Shared frame for the workshop tool pages: language switch, title, intro, content, "Back to workshops".

import Link from "next/link";
import type { ReactNode } from "react";
import { WORKSHOP_PLUS } from "../copy/workshopsPlus";
import { useLocale } from "../i18n/LocaleProvider";
import LocaleSwitch from "./LocaleSwitch";

export default function WorkshopPage({
  title,
  intro,
  wide = false,
  hideTitleInPrint = false,
  children,
}: {
  title: string;
  intro?: string;
  wide?: boolean;
  /** Certificate: only the certificate itself is printed. */
  hideTitleInPrint?: boolean;
  children: ReactNode;
}) {
  const { lang, href } = useLocale();
  return (
    <main className={`mx-auto px-5 pt-20 pb-16 print:max-w-none print:p-0 ${wide ? "max-w-[900px]" : "max-w-[760px]"}`}>
      <LocaleSwitch />
      <h1 className={`text-center text-headline print:text-[20pt] ${hideTitleInPrint ? "print:hidden" : ""}`}>{title}</h1>
      {intro && <p className="mx-auto mt-2 text-center text-ink-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
      <div className="mt-10 text-center print:hidden">
        <Link
          href={href("/workshops")}
          className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
        >
          {WORKSHOP_PLUS[lang].back}
        </Link>
      </div>
    </main>
  );
}
