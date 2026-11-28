"use client";

// US6 / FR-026 — workshops for schools, organisations and parents: the project's income.
// The check for children stays free (constitution VIII). A request is an email the visitor
// writes in their own email app (FR-029): this page sends and stores nothing.

import Link from "next/link";
import { useState } from "react";
import Doodle from "../../../../components/Doodle";
import LocaleSwitch from "../../../../components/LocaleSwitch";
import { WORKSHOP_EMAIL } from "../../../../config/app";
import { WORKSHOPS } from "../../../../copy/workshops";
import { WORKSHOP_PLUS } from "../../../../copy/workshopsPlus";
import { useLocale } from "../../../../i18n/LocaleProvider";
import { COUNTRY_INFO } from "../../../../i18n/locales";
import { mailtoLink, requestMail } from "../../../../lib/workshopMail";

const input =
  "mt-1 block min-h-11 w-full rounded-[14px] border-2 border-ink/20 bg-paper px-4 py-2 focus:border-berry focus:outline-none";

export default function WorkshopsPage() {
  const { lang, country, href } = useLocale();
  const w = WORKSHOPS[lang];
  const cards = WORKSHOP_PLUS[lang].cards;
  const [form, setForm] = useState({ org: "", city: "", package: w.packages[0].name, people: "", name: "", message: "" });
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = requestMail(WORKSHOP_EMAIL, w.emailSubject, w.fields, {
      ...form,
      country: COUNTRY_INFO[country].name,
    });
  }

  return (
    <main className="mx-auto max-w-column px-5 py-16">
      <LocaleSwitch />
      <header className="text-center">
        <Doodle name="heart" className="mx-auto" />
        <h1 className="mt-6 text-headline">{w.title}</h1>
        <p className="mx-auto mt-3 text-ink-muted">{w.intro}</p>
        <p className="mx-auto mt-4 inline-block rounded-full bg-marker-mint px-4 py-1.5 text-small font-bold">{w.freeNote}</p>
      </header>

      <section className="mt-12" aria-labelledby="packages">
        <h2 id="packages" className="text-center text-section">
          {w.packagesTitle}
        </h2>
        <ul className="mt-5 space-y-4">
          {w.packages.map((p) => (
            <li key={p.name} className="rounded-sheet border-2 border-ink bg-paper p-5">
              <h3 className="font-display text-[1.25rem] font-bold">{p.name}</h3>
              <p className="mt-1 text-small text-ink-muted">
                {p.audience} · {p.duration}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="label-doodle mt-4">{w.priceOnRequest}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-sheet bg-blush p-5 text-center" aria-labelledby="class">
        <h2 id="class" className="text-section">
          {w.classTitle}
        </h2>
        <p className="mx-auto mt-2">{w.classIntro}</p>
        <Link
          href={href("/workshops/class")}
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {w.classStart}
        </Link>
      </section>

      <section className="mt-8 rounded-sheet bg-marker-mint/70 p-5 text-center" aria-labelledby="quiz">
        <h2 id="quiz" className="text-section">
          {w.quizTitle}
        </h2>
        <p className="mx-auto mt-2">{w.quizIntro}</p>
        <Link
          href={href("/workshops/quiz")}
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display font-bold text-milk hover:bg-berry"
        >
          {w.quizStart}
        </Link>
      </section>

      {/* More tools for the workshop: scenarios, lesson plan + certificate, parent slides, glossary. */}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { key: "scenarios", card: cards.scenarios, path: "/workshops/scenarios" },
          { key: "plan", card: cards.plan, path: "/workshops/plan", extra: { label: cards.plan.cta2, path: "/workshops/certificate" } },
          { key: "parents", card: cards.parents, path: "/workshops/parents" },
          { key: "glossary", card: cards.glossary, path: "/workshops/glossary" },
        ].map(({ key, card, path, extra }) => (
          <li key={key} className="flex flex-col rounded-sheet border-2 border-ink bg-paper p-5 text-center">
            <h2 className="font-display text-[1.25rem] font-bold">{card.title}</h2>
            <p className="mt-2 flex-1">{card.text}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Link
                href={href(path)}
                className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-display font-bold text-milk hover:bg-berry"
              >
                {card.cta}
              </Link>
              {extra && (
                <Link
                  href={href(extra.path)}
                  className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-5 font-display font-bold btn-outline-hover"
                >
                  {extra.label}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-8 rounded-sheet border-2 border-ink/15 bg-paper p-5 text-center" aria-labelledby="materials">
        <h2 id="materials" className="text-section">
          {w.materialsTitle}
        </h2>
        <p className="mx-auto mt-2">{w.materialsIntro}</p>
        <Link
          href={href("/workshops/print")}
          className="mt-4 inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
        >
          {w.materialsOpen}
        </Link>
      </section>

      {WORKSHOP_EMAIL && (
        <>
          <section className="mt-12" aria-labelledby="inquiry">
            <h2 id="inquiry" className="text-center text-section">
              {w.inquiryTitle}
            </h2>
            <p className="mx-auto mt-2 text-center text-ink-muted">{w.inquiryIntro}</p>
            <form onSubmit={submit} className="mt-5 space-y-4 rounded-sheet border-2 border-ink bg-paper p-5">
              <label className="block font-bold">
                {w.fields.org}
                <input required autoComplete="organization" value={form.org} onChange={set("org")} className={input} />
              </label>
              <label className="block font-bold">
                {w.fields.city}
                <input required autoComplete="address-level2" value={form.city} onChange={set("city")} className={input} />
              </label>
              <label className="block font-bold">
                {w.fields.package}
                <select value={form.package} onChange={set("package")} className={input}>
                  {w.packages.map((p) => (
                    <option key={p.name}>{p.name}</option>
                  ))}
                </select>
              </label>
              <label className="block font-bold">
                {w.fields.people}
                <input inputMode="numeric" value={form.people} onChange={set("people")} className={input} />
              </label>
              <label className="block font-bold">
                {w.fields.name}
                <input required autoComplete="name" value={form.name} onChange={set("name")} className={input} />
              </label>
              <label className="block font-bold">
                {w.fields.message}
                <textarea rows={3} value={form.message} onChange={set("message")} className={`${input} resize-y`} />
              </label>
              <button
                type="submit"
                className="h-13 w-full rounded-full bg-ink px-8 font-display text-[1.125rem] font-bold text-milk hover:bg-berry"
              >
                {w.send}
              </button>
            </form>
          </section>

          <section className="mt-8 rounded-sheet bg-marker-yellow/60 p-5 text-center" aria-labelledby="sponsor">
            <h2 id="sponsor" className="text-section">
              {w.sponsorTitle}
            </h2>
            <p className="mx-auto mt-2">{w.sponsorText}</p>
            <a
              href={mailtoLink(WORKSHOP_EMAIL, w.sponsorSubject)}
              className="mt-4 inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-paper px-6 font-display font-bold btn-outline-hover"
            >
              {w.sponsorCta}
            </a>
          </section>
        </>
      )}

      <div className="mt-10 text-center">
        <Link
          href={href()}
          replace
          className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-6 font-display font-bold btn-outline-hover"
        >
          {w.back}
        </Link>
      </div>
    </main>
  );
}
