import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import servicii from "@/content/servicii";
import site from "@/content/site";

const CEDILLA = /[şţŞŢ]/; // ş ţ Ş Ţ — forbidden

describe("Romanian diacritics", () => {
  it("uses no cedilla forms anywhere in content", () => {
    const offenders = readdirSync("src/content")
      .filter((f) => f.endsWith(".js"))
      .filter((f) => CEDILLA.test(readFileSync(path.join("src/content", f), "utf8")));
    expect(offenders).toEqual([]);
  });
});

describe("servicii", () => {
  it("has four phases", () => {
    expect(servicii.phases).toHaveLength(4);
  });

  it("contains all 22 standard services across the phases", () => {
    const total = servicii.phases.reduce((n, p) => n + p.items.length, 0);
    expect(total).toBe(22);
  });

  it("has 14 optional services", () => {
    expect(servicii.optional).toHaveLength(14);
  });

  it("preserves the original flat order for reversibility", () => {
    expect(servicii.standardOriginalOrder).toHaveLength(22);
    const phased = servicii.phases.flatMap((p) => p.items);
    expect([...phased].sort()).toEqual([...servicii.standardOriginalOrder].sort());
  });

  it("gives every phase a stable id", () => {
    const ids = servicii.phases.map((p) => p.id);
    expect(new Set(ids).size).toBe(4);
  });
});

describe("pending content slots", () => {
  it("marks unfilled slots as obviously unfinished", () => {
    for (const value of Object.values(site.pending)) {
      expect(value).toMatch(/^\[completează /);
    }
  });

  it("invents no address, email or CUI", () => {
    const raw = readFileSync("src/content/site.js", "utf8");
    expect(raw).not.toMatch(/@[a-z0-9-]+\.(ro|com)/i); // no email address
    expect(raw).not.toMatch(/\bRO\d{6,}\b/); // no CUI
  });
});
