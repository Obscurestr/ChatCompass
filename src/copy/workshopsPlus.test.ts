import { describe, expect, it } from "vitest";
import { forYounger } from "../components/ClassExercise";
import { LANGS } from "../i18n/locales";
import { WORKSHOPS } from "./workshops";
import { WORKSHOP_PLUS } from "./workshopsPlus";

describe("workshop tools (FR-027b/c)", () => {
  const verdicts = (lang: (typeof LANGS)[number]) =>
    WORKSHOP_PLUS[lang].scenarios.list.map((s) => s.steps.map((st) => st.choices.map((c) => c.verdict)));

  it("has the same three stories, each with three steps of three choices and a good option, in every language", () => {
    const en = verdicts("en");
    expect(en).toHaveLength(3);
    for (const story of en) {
      expect(story).toHaveLength(3);
      for (const step of story) {
        expect(step).toHaveLength(3);
        expect(step).toContain("good");
      }
    }
    for (const lang of LANGS) expect(verdicts(lang)).toEqual(en);
  });

  it("has the same lesson plan length, slides and glossary size in every language", () => {
    for (const lang of LANGS) {
      const w = WORKSHOP_PLUS[lang];
      expect(w.plan.steps).toHaveLength(6);
      expect(w.glossary.terms).toHaveLength(9);
      expect(w.parents.slides.talk.points).toHaveLength(4);
    }
  });

  it("leaves chats about sexual images and threats out for ages 10–12, but keeps most of them", () => {
    for (const lang of LANGS) {
      const younger = WORKSHOPS[lang].classroom.chats.filter(forYounger);
      expect(younger.length).toBeGreaterThanOrEqual(15);
      for (const chat of younger)
        expect(chat.marks.some((m) => m.category === "images" || m.category === "threats_guilt")).toBe(false);
    }
  });
});
