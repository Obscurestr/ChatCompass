import { describe, expect, it } from "vitest";
import { LANGS } from "../i18n/locales";
import { findQuote } from "../lib/highlight";
import { WORKSHOPS } from "./workshops";

describe("class exercise chats (FR-027)", () => {
  it.each(LANGS)("%s: every mark is found in one of its chat's lines, and every language has the same exercise", (lang) => {
    const chats = WORKSHOPS[lang].classroom.chats;
    expect(chats.map((c) => c.risk)).toEqual(WORKSHOPS.en.classroom.chats.map((c) => c.risk));
    for (const chat of chats) {
      for (const mark of chat.marks) {
        const found = chat.lines.some(([, text]) => findQuote(text, mark.quote).length > 0);
        expect(found, `${lang}: "${mark.quote}"`).toBe(true);
      }
    }
  });

  it("offers the same three workshops in every language", () => {
    for (const lang of LANGS) expect(WORKSHOPS[lang].packages).toHaveLength(3);
  });
});
