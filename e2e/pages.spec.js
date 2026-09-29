import { test, expect } from "@playwright/test";

const PAGES = [
  "/despre",
  "/servicii",
  "/contact",
  "/proiecte",
  "/proiecte/exemplu-hala-productie",
  "/articole",
  "/articole/exemplu-verificare-eligibilitate",
];

for (const path of PAGES) {
  test(`${path}: one h1, no horizontal scroll at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);

    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflows, `horizontal scroll on ${path}`).toBe(false);
  });

  // Same rule as the homepage check in a11y.spec.js — see there for why each
  // exemption exists.
  test(`${path}: standalone targets are at least 44px tall`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(path);

    const small = await page.evaluate(() =>
      [...document.querySelectorAll("a, button, input, textarea")]
        .filter((el) => el.offsetParent !== null && !el.closest(".sr-only"))
        // Inline links inside a sentence (the consent text) — exempt per 2.5.8.
        .filter((el) => {
          if (getComputedStyle(el).display !== "inline") return true;
          const siblingText = [...(el.parentElement?.childNodes ?? [])]
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n) => n.textContent.trim())
            .join("");
          return siblingText.length <= 10;
        })
        .filter((el) => {
          const stretched = getComputedStyle(el, "::after").position === "absolute";
          const box =
            (el.type === "checkbox" || el.type === "radio") && el.closest("label")
              ? el.closest("label")
              : stretched && el.closest("article")
                ? el.closest("article")
                : el;
          return box.getBoundingClientRect().height < 44;
        })
        .map((el) => `${el.tagName}: ${(el.textContent || "").trim().slice(0, 40)}`),
    );
    expect(small, `targets under 44px: ${small.join(" | ")}`).toEqual([]);
  });
}

// Invented projects and articles must never be indexed as the firm's work.
for (const path of PAGES.filter((p) => /proiecte|articole/.test(p))) {
  test(`${path}: demo content is noindex`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
}

test("demo detail pages open with the demo banner", async ({ page }) => {
  for (const path of ["/proiecte/exemplu-ferma-vegetala", "/articole/exemplu-plan-de-afaceri"]) {
    await page.goto(path);
    await expect(page.getByText("pagină exemplu", { exact: true })).toBeVisible();
  }
});

test("an unknown slug is a 404, not an empty page", async ({ page }) => {
  for (const path of ["/proiecte/nu-exista", "/articole/nu-exista"]) {
    const response = await page.goto(path);
    expect(response.status(), path).toBe(404);
  }
});

test("a homepage project card opens its project page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const card = page.locator("#proiecte article").first();
  await card.scrollIntoViewIfNeeded();
  // Click the card's lower edge, well away from the title: the whole card is
  // the target.
  const box = await card.boundingBox();
  await card.click({ position: { x: box.width / 2, y: box.height - 12 } });
  await page.waitForURL(/\/proiecte\/exemplu-hala-productie$/);
  await expect(page.locator("h1")).toHaveText("Modernizarea unei hale de producție");
});

test("the articles list is newest first", async ({ page }) => {
  await page.goto("/articole");
  const dates = await page.locator("main ol time").evaluateAll((els) =>
    els.map((el) => el.getAttribute("datetime")),
  );
  expect(dates.length).toBeGreaterThan(1);
  expect(dates).toEqual([...dates].sort().reverse());
});
