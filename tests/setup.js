import "@testing-library/jest-dom/vitest";

// jsdom ships no matchMedia at all — not a stub, the property is simply
// absent — so any component that asks the platform about the viewport throws
// on mount rather than failing an assertion. Everything here reports "no
// match", which is the right default for a jsdom window: components fall back
// to their mobile/base branch and tests stay deterministic. A test that cares
// about the matched branch should override this per-case.
if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = (query) => ({
    media: query,
    matches: false,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}
