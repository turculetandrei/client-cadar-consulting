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
  it('confines "use client" to motion/, forms/, MobileMenu and NavLinks', () => {
    const offenders = walk("src")
      .filter((f) => /\.jsx?$/.test(f))
      .filter((f) => /^\s*["']use client["']/m.test(readFileSync(f, "utf8")))
      .map((f) => f.split(path.sep).join("/"))
      .filter(
        (f) =>
          !f.includes("src/components/motion/") &&
          !f.includes("src/components/forms/") &&
          f !== "src/components/layout/MobileMenu.jsx" &&
          f !== "src/components/layout/NavLinks.jsx",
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

// A client component's static properties do not survive the RSC boundary: a
// server component importing Stagger gets a client-reference proxy with no
// `.Item`, so `<Stagger.Item>` prerenders as "Element type is invalid".
// Use the named `StaggerItem` export instead. This cost a full page outage
// during Task 12 and is easy to reintroduce from memory.
describe("client component statics", () => {
  it("never reaches for a static property on a client component", () => {
    // Derive the guarded names from the client directories themselves rather
    // than hardcoding "Stagger" — otherwise a future FadeIn.Item or
    // Reveal.Group reintroduces the same page-breaking bug untouched. The
    // guard must cover the class, not the one instance that caused it.
    const clientComponents = [
      ...walk("src/components/motion"),
      ...walk("src/components/forms"),
    ]
      .filter((f) => /\.jsx?$/.test(f))
      .map((f) => path.basename(f).replace(/\.jsx?$/, ""))
      .filter((name) => /^[A-Z]/.test(name));

    expect(clientComponents.length).toBeGreaterThan(0);

    // e.g. /\b(?:FadeIn|Reveal|Stagger)\.[A-Z]\w*/
    const pattern = new RegExp(`\\b(?:${clientComponents.join("|")})\\.[A-Z]\\w*`);

    const offenders = walk("src")
      .filter((f) => /\.jsx?$/.test(f))
      .filter((f) => pattern.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });
});
