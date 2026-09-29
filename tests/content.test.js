import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import servicii from "@/content/servicii";
import site from "@/content/site";
import * as homepage from "@/content/homepage";
import proiecte from "@/content/proiecte";
import articole from "@/content/articole";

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
  it("has five phases, matching the client's own framing", () => {
    expect(servicii.phases).toHaveLength(5);
  });

  it("has 14 optional services", () => {
    expect(servicii.optional).toHaveLength(14);
  });

  // The load-bearing one. Phase 01 is the free consultation, which precedes
  // the contract; phases 02–05 must between them contain every one of the 22
  // services the previous site listed, unchanged. This is what proves the
  // regrouping is a reorder and not a rewrite — the promise made to the client.
  it("keeps all 22 contract services intact across phases 02–05", () => {
    expect(servicii.standardOriginalOrder).toHaveLength(22);

    const contract = servicii.phases.slice(1).flatMap((p) => p.items);
    expect(contract).toHaveLength(22);
    expect([...contract].sort()).toEqual([...servicii.standardOriginalOrder].sort());
  });

  it("puts the pre-contract consultation in phase 01", () => {
    expect(servicii.phases[0].items.length).toBeGreaterThan(0);
    // Nothing from the paid contract list may leak into the free stage.
    for (const item of servicii.phases[0].items) {
      expect(servicii.standardOriginalOrder).not.toContain(item);
    }
  });

  it("gives every phase a stable id and a step label", () => {
    const ids = servicii.phases.map((p) => p.id);
    expect(new Set(ids).size).toBe(servicii.phases.length);
    for (const phase of servicii.phases) {
      expect(phase.step).toMatch(/^0[1-9]$/);
      expect(phase.title).toBeTruthy();
      expect(phase.summary).toBeTruthy();
    }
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

// GUARD: the homepage carries INVENTED demo content — statistics, projects
// and people that do not exist — so the page can be shown to the client as a
// finished design. Every such entry must stay flagged `demo: true`, because
// the flag is what renders the visible "date demo" badge.
//
// Stripping the flags to tidy the page up is exactly how fiction ships as
// fact on a real company's site. This test makes that impossible to do
// quietly: remove a flag and the suite goes red.
describe("demo content stays labelled", () => {
  const DEMO_FINGERPRINTS = [
    // Invented values. If one of these appears, its entry must be flagged.
    "12 ani de activitate",
    "150+",
    "8,4 mil. €",
    "94%",
    "Client Exemplu",
    "Beneficiar Demo",
    "Andrei Exemplu",
    "Maria Exemplu",
    "Radu Exemplu",
    "Mihai Exemplu",
    "Elena Exemplu",
    "Cristian Exemplu",
  ];

  it("flags every invented entry with demo: true", () => {
    const { trust, proiecte, echipa, testimoniale } = homepage;
    const entries = [
      ...trust.items,
      ...proiecte.items,
      ...echipa.items,
      ...testimoniale.items,
    ];

    for (const entry of entries) {
      const blob = JSON.stringify(entry);
      const invented = DEMO_FINGERPRINTS.some((f) => blob.includes(f));
      if (invented) {
        expect(entry.demo, `invented entry is not flagged: ${blob.slice(0, 80)}`).toBe(true);
      }
    }
  });

  it("still has demo entries to flag — the guard is not vacuous", () => {
    const flagged = [
      ...homepage.trust.items,
      ...homepage.proiecte.items,
      ...homepage.echipa.items,
      ...homepage.testimoniale.items,
    ].filter((e) => e.demo === true);
    expect(flagged.length).toBeGreaterThanOrEqual(9);
  });

  it("invents no company that could be mistaken for a real one", () => {
    for (const project of homepage.proiecte.items) {
      // Every fictional client must carry an obvious marker.
      expect(project.client).toMatch(/Exemplu|Demo/);
    }
    for (const person of homepage.echipa.items) {
      expect(person.name).toMatch(/Exemplu/);
    }
    for (const t of homepage.testimoniale.items) {
      expect(t.author).toMatch(/Exemplu/);
      expect(t.company).toMatch(/Exemplu|Demo/);
    }
  });
});

// GUARD: the client's own words, verbatim from cadarconsulting.ro.
//
// An earlier pass shortened the Trust headings and reworded their bodies to
// fit a four-item band. That was an edit to client copy we had no mandate to
// make, and it was invisible — the page looked fine. This pins the exact
// strings so the next "tidy up" fails the suite instead of shipping.
describe("client copy is reproduced verbatim", () => {
  const LIVE_VALUE_PROPS = [
    [
      "Expertiză Personalizată",
      "Cadar Consulting oferă consultanță adaptată nevoilor specifice ale fiecărui client, asigurând o abordare precisă și eficientă.",
    ],
    [
      "Angajament pentru Claritate și Detaliu",
      "Prin analize amănunțite și comunicare clară, compania garantează înțelegerea completă a procesului și rezolvarea îndoielilor clientului.",
    ],
    [
      "Soluții Customizate și Asistență Continuă",
      "Cadar Consulting se dedică rezolvării provocărilor clienților cu soluții personalizate și asistență constantă pentru succesul în obținerea finanțării.",
    ],
  ];

  it("keeps the three value propositions word-for-word", () => {
    const real = homepage.trust.items.filter((i) => !i.demo);
    expect(real).toHaveLength(3);
    real.forEach((item, i) => {
      const [label, body] = LIVE_VALUE_PROPS[i];
      expect(item.label).toBe(label);
      expect(item.body).toBe(body);
    });
  });

  it("keeps the About paragraph word-for-word", async () => {
    const despre = (await import("@/content/despre")).default;
    expect(despre.body).toContain("La Cadar Consulting, înțelegem că fiecare beneficiar și proiect sunt unici.");
    expect(despre.body).toContain("soluții tailor-made care să corespundă nevoilor dvs. specifice.");
  });

  it("keeps both phone numbers exactly", () => {
    expect(site.phones).toEqual(["0771 193 001", "0754 870 869"]);
  });
});

// GUARD: /proiecte and /articole carry the same kind of invented content as
// the homepage, at far greater length — a full project page of convincing
// detail, or an article that reads like the firm's own advice. The flag is
// what renders the badge, the page banner and the `noindex` tag, so it gets
// the same protection.
describe("project and article pages stay labelled", () => {
  const DEMO_CLIENT = /Exemplu|Demo/;

  it("flags every project with an invented client", () => {
    for (const project of proiecte) {
      if (DEMO_CLIENT.test(project.client)) {
        expect(project.demo, `project not flagged: ${project.slug}`).toBe(true);
      }
    }
  });

  it("gives demo entries, and only demo entries, an exemplu- slug", () => {
    for (const entry of [...proiecte, ...articole]) {
      expect(entry.slug.startsWith("exemplu-"), entry.slug).toBe(entry.demo === true);
    }
  });

  it("flags every article while the client has approved none of them", () => {
    // Remove an article's flag only once the client has written or approved
    // its text. Until then every one is ours.
    for (const article of articole) {
      expect(article.demo, `article not flagged: ${article.slug}`).toBe(true);
    }
  });

  it("puts no invented person's name on an article", () => {
    for (const article of articole) {
      expect(article.author).toBe("Echipa Cadar Consulting");
    }
  });
});

describe("project and article content", () => {
  it("uses unique, URL-safe slugs", () => {
    for (const list of [proiecte, articole]) {
      const slugs = list.map((e) => e.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("shows the first three projects on the homepage, from the same list", () => {
    expect(homepage.proiecte.items).toEqual(proiecte.slice(0, 3));
  });

  it("points every project only at phases and testimonials that exist", () => {
    const phaseIds = servicii.phases.map((p) => p.id);
    const quoteIds = homepage.testimoniale.items.map((t) => t.id);
    for (const project of proiecte) {
      expect(project.phases.length).toBeGreaterThan(0);
      for (const id of project.phases) expect(phaseIds).toContain(id);
      if (project.testimonial) expect(quoteIds).toContain(project.testimonial);
    }
  });

  it("gives every project the fields its page renders", () => {
    for (const project of proiecte) {
      for (const field of ["title", "client", "domain", "programme", "year", "value", "summary", "challenge"]) {
        expect(project[field], `${project.slug}.${field}`).toBeTruthy();
      }
      expect(project.solution.length).toBeGreaterThan(0);
      expect(project.results.length).toBeGreaterThan(0);
    }
  });

  it("uses only block types the article renderer knows, and ISO dates", () => {
    const KNOWN = ["p", "h2", "list", "quote"];
    for (const article of articole) {
      expect(article.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(article.date))).toBe(false);
      for (const block of article.body) expect(KNOWN).toContain(block.type);
    }
  });
});
