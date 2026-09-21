import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

function walk(dir) {
  if (!statSync(dir, { throwIfNoEntry: false })) return [];
  return readdirSync(dir).flatMap((e) => {
    const full = path.join(dir, e);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

describe("client/server boundary", () => {
  it('confines "use client" to motion/ and forms/', () => {
    const offenders = walk("src")
      .filter((f) => /\.jsx?$/.test(f))
      .filter((f) => /^\s*["']use client["']/m.test(readFileSync(f, "utf8")))
      .map((f) => f.split(path.sep).join("/"))
      .filter(
        (f) =>
          !f.includes("src/components/motion/") &&
          !f.includes("src/components/forms/") &&
          f !== "src/components/layout/MobileMenu.jsx",
      );
    expect(offenders).toEqual([]);
  });

  it("never wraps page content in AnimatePresence", () => {
    const offenders = walk("src")
      .filter((f) => /\.jsx?$/.test(f))
      .filter((f) => /AnimatePresence/.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("has no template.jsx anywhere in app/", () => {
    expect(walk("src/app").filter((f) => /template\.jsx?$/.test(f))).toEqual([]);
  });
});
