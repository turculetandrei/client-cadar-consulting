import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

function walk(dir) {
  if (!statSync(dir, { throwIfNoEntry: false })) return [];
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

describe("design tokens", () => {
  it("defines every semantic colour token", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const token of [
      "--color-brand",
      "--color-brand-dark",
      "--color-accent",
      "--color-ink",
      "--color-muted",
      "--color-surface",
      "--color-surface-alt",
      "--color-line",
    ]) {
      expect(css).toContain(token);
    }
  });

  it("uses no literal colour values in components or the page", () => {
    const files = [...walk("src/components"), "src/app/page.jsx"].filter((f) =>
      /\.jsx?$/.test(f),
    );
    const offenders = [];
    for (const file of files) {
      const src = readFileSync(file, "utf8");
      // hex literals, arbitrary colour values, and Tailwind's default palette
      const patterns = [
        /#[0-9a-fA-F]{3,8}\b/,
        /(?:bg|text|border|from|to|via|ring|fill|stroke)-\[/,
        /\b(?:bg|text|border)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/,
      ];
      if (patterns.some((p) => p.test(src))) offenders.push(file);
    }
    expect(offenders).toEqual([]);
  });
});
