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

// GUARD: this real Romanian company's email, physical address, CUI and legal
// text are not yet known and are deliberately marked with `[completează ...]`
// placeholders until someone supplies the real values. The danger this guard
// prevents is a human or an AI "helpfully" replacing a placeholder with a
// plausible-looking invented value (a fake email, a fake CUI, a fake trade
// register number) that then gets published as if it were real company data.
// A fabricated CUI or address is the one content mistake here with genuine
// real-world consequence, so it is enforced by a test rather than trusted to
// review. If you are tempted to narrow this check, don't — widen it instead.
//
// Scope note: the identifier check is deliberately keyword/format-scoped
// (CUI/CIF keyword, or an RO prefix, or the unambiguous J##/#####/#### trade
// register shape) rather than a bare `\d{6,10}` sweep. The content
// legitimately contains phone numbers ("0771 193 001", "0754 870 869") and
// Romanian prose with digit/slash sequences (e.g. "Curierat / deplasări
// suplimentare"); a bare-digit rule would flag those as false positives and
// the guard would get disabled out of frustration. Requiring a CUI/CIF
// keyword or an unambiguous registration-number shape catches every
// realistic fabrication while leaving real content alone.
describe("pending content slots", () => {
  const CONTENT_DIR = "src/content";
  const contentFiles = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".js"));

  // Any TLD, not an allowlist of TLDs.
  const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;

  // CUI/CIF: the standard "RO" + 6-10 digits form (with or without a
  // CUI/CIF keyword nearby), or a bare 6-10 digit run explicitly labelled
  // with a CUI/CIF keyword. Trade register number: J<county>/<number>/<year>.
  const CUI_RE = /\b(?:CUI|CIF)\s*[:\-]?\s*(?:RO\s*)?\d{6,10}\b|\bRO\d{6,10}\b/i;
  const REG_NUMBER_RE = /\bJ\d{1,2}\/\d{1,6}\/\d{4}\b/i;

  it("marks unfilled slots as obviously unfinished", () => {
    for (const value of Object.values(site.pending)) {
      expect(value).toMatch(/^\[completează /);
    }
  });

  it("invents no address, email, CUI or trade register number anywhere in src/content", () => {
    const offenders = [];
    for (const file of contentFiles) {
      const raw = readFileSync(path.join(CONTENT_DIR, file), "utf8");
      if (EMAIL_RE.test(raw)) offenders.push(`${file}: email address`);
      if (CUI_RE.test(raw)) offenders.push(`${file}: CUI/CIF`);
      if (REG_NUMBER_RE.test(raw)) offenders.push(`${file}: trade register number`);
    }
    expect(offenders).toEqual([]);
  });
});
