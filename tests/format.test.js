import { describe, it, expect } from "vitest";
import { formatDate, readingMinutes } from "@/lib/format";
import { isCurrent } from "@/content/nav";

describe("formatDate", () => {
  it("writes the month out in Romanian", () => {
    expect(formatDate("2026-06-12")).toBe("12 iunie 2026");
  });

  it("does not slip a day at the start of a month", () => {
    expect(formatDate("2026-01-01")).toBe("1 ianuarie 2026");
  });
});

describe("readingMinutes", () => {
  it("counts paragraphs and list items", () => {
    const words = (n) => Array.from({ length: n }, () => "cuvânt").join(" ");
    expect(readingMinutes([{ type: "p", text: words(300) }, { type: "list", items: [words(150)] }])).toBe(3);
  });

  it("never reports zero minutes", () => {
    expect(readingMinutes([{ type: "p", text: "scurt" }])).toBe(1);
  });
});

describe("isCurrent", () => {
  it("marks the section page and everything below it", () => {
    expect(isCurrent("/proiecte", "/proiecte")).toBe(true);
    expect(isCurrent("/proiecte/exemplu-hala-productie", "/proiecte")).toBe(true);
  });

  it("does not match a page that merely shares a prefix", () => {
    expect(isCurrent("/proiecte-vechi", "/proiecte")).toBe(false);
    expect(isCurrent("/", "/proiecte")).toBe(false);
    expect(isCurrent(null, "/proiecte")).toBe(false);
  });
});
