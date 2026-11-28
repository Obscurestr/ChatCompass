import { describe, expect, it } from "vitest";
import { mailtoLink, requestMail } from "./workshopMail";

describe("workshop request mail (FR-029)", () => {
  it("fills in the request, encoded, and drops an empty message", () => {
    const link = requestMail(
      "radionice@example.org",
      "Upit za radionicu",
      { org: "Škola", city: "Grad", package: "Radionica", people: "Broj učesnika", name: "Ime" },
      { org: "OŠ Vuk Karadžić", city: "Novi Sad", country: "Srbija", package: "Za učenike", people: "28", name: "Ana", message: " " },
    );
    expect(link.startsWith("mailto:radionice@example.org?subject=")).toBe(true);
    const url = new URL(link);
    expect(url.searchParams.get("subject")).toBe("Upit za radionicu: OŠ Vuk Karadžić");
    expect(url.searchParams.get("body")).toBe(
      "Škola: OŠ Vuk Karadžić\nGrad: Novi Sad (Srbija)\nRadionica: Za učenike\nBroj učesnika: 28\nIme: Ana",
    );
  });

  it("builds a plain link for sponsors", () => {
    expect(mailtoLink("a@b.c", "Sponzorstvo radionice")).toBe("mailto:a@b.c?subject=Sponzorstvo%20radionice&body=");
  });
});
