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
      "--color-earth",
      // Band-relative: the same utility has to resolve to a different colour
      // on a light band and a dark one, so these are tokens rather than a
      // choice made at each call site.
      "--color-label",
      "--color-annotation",
    ]) {
      expect(css).toContain(token);
    }
  });

  it("uses no literal colour values in components or the page", () => {
    // Scope is intentionally .js/.jsx only: co-located CSS is out of scope
    // by choice (it lives under src/app/globals.css, which owns the token
    // definitions), not because the walk forgot about it.
    const files = [...walk("src/components"), ...walk("src/app")].filter((f) =>
      /\.jsx?$/.test(f),
    );
    const offenders = [];
    for (const file of files) {
      const src = readFileSync(file, "utf8");
      // hex literals, arbitrary colour values, Tailwind's default palette,
      // the white/black/transparent/current keywords, and CSS colour functions
      const patterns = [
        /#[0-9a-fA-F]{3,8}\b/,
        /(?:bg|text|border|from|to|via|ring|fill|stroke)-\[/,
        /\b(?:bg|text|border|from|to|via|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/,
        /\b(?:bg|text|border|from|to|via|ring|fill|stroke)-(?:white|black|transparent|current)\b/,
        /\b(?:rgb|rgba|hsl|hsla|oklch)\(/,
      ];
      if (patterns.some((p) => p.test(src))) offenders.push(file);
    }
    expect(offenders).toEqual([]);
  });
});

// The palette is only as good as the pairings it is actually used in, and a
// hex nudged "just a shade" is exactly the edit that silently drops body copy
// under AA — which is how --color-muted spent its first life at 2.59:1 on the
// beige band. These read the real token values out of globals.css so the
// numbers cannot drift away from the stylesheet.
describe("palette contrast", () => {
  const css = readFileSync("src/app/globals.css", "utf8");

  function token(name) {
    const hex = css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{3,8})`))?.[1];
    if (!hex) throw new Error(`no literal value for ${name} in globals.css`);
    return hex;
  }

  function channels(hex) {
    const h =
      hex.length === 4
        ? [...hex.slice(1)].map((c) => parseInt(c + c, 16))
        : [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return h;
  }

  function luminance(hex) {
    const [r, g, b] = channels(hex).map((c) => {
      const v = c / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  }

  const surface = () => token("--color-surface");
  const surfaceAlt = () => token("--color-surface-alt");

  // [foreground, background, minimum, why]
  const PAIRS = [
    ["--color-muted", "--color-surface", 4.5, "body copy on white"],
    ["--color-muted", "--color-surface-alt", 4.5, "body copy on the beige band"],
    ["--color-ink", "--color-surface", 4.5, "default text colour on white"],
    ["--color-brand", "--color-surface", 4.5, "headings and eyebrows on white"],
    ["--color-brand", "--color-surface-alt", 4.5, "headings and eyebrows on beige"],
    // Gold is legible only on the dark bands. That is the whole reason
    // --color-label exists, so it is asserted rather than assumed.
    ["--color-accent", "--color-brand", 4.5, "gold label on navy"],
    ["--color-accent", "--color-brand-dark", 4.5, "gold label on midnight"],
    ["--color-accent", "--color-earth", 4.5, "gold label on the brown band"],
    ["--color-surface", "--color-earth", 4.5, "white copy on the brown band"],
    ["--color-surface", "--color-brand", 4.5, "white copy on navy"],
  ];

  it.each(PAIRS)("%s on %s clears %s:1 (%s)", (fg, bg, min) => {
    const ratio = contrast(token(fg), token(bg));
    expect(ratio, `${token(fg)} on ${token(bg)} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(
      min,
    );
  });

  // The counterpart: gold must NOT be treated as a text colour on a light
  // band. If someone lightens the beige or darkens the gold until this
  // passes, the --color-label indirection can be retired — until then it is
  // load-bearing and this test says so out loud.
  it("gold is still unusable as text on the light bands", () => {
    expect(contrast(token("--color-accent"), surface())).toBeLessThan(4.5);
    expect(contrast(token("--color-accent"), surfaceAlt())).toBeLessThan(4.5);
  });
});
