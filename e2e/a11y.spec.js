import { test, expect } from "@playwright/test";

test("page language is Romanian", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");
});

test("every image has alt text", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator("img:not([alt])").count();
  expect(missing).toBe(0);
});

test("there is exactly one h1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
});

test("all interactive targets are at least 44px tall", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/");

  // WCAG 2.5.8 sizes STANDALONE targets. It explicitly exempts:
  //   - links flowing inline inside a sentence (giving them a 44px box would
  //     overlap the lines around them), and
  //   - a control whose own label provides the real hit area.
  // Asserting "every <a> is 44px tall" would therefore demand changes that
  // visibly damage the page — a 44px checkbox beside 12px text, or padded
  // links colliding with their own paragraph. So the rule below measures what
  // a finger actually has to hit, not the raw element box.
  const small = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll("a, button, input, textarea, summary")];
    return nodes
      .filter((el) => el.offsetParent !== null)
      // Visually hidden until focused (skip link); sized on :focus instead.
      .filter((el) => !el.closest(".sr-only"))
      // Inline links inside running text — exempt per 2.5.8.
      //
      // NOT simply `display === "inline"`: a bare <a> is inline by default, so
      // that alone would exempt almost every link on the page and leave this
      // test asserting nothing. A link only counts as "in a sentence" when its
      // parent carries substantially more text than the link itself.
      .filter((el) => {
        if (getComputedStyle(el).display !== "inline") return true;
        // Look at the link's IMMEDIATE text-node siblings, not the parent's
        // aggregate text. Using parent.textContent would also count sibling
        // ELEMENTS — so a row of short standalone links sharing one <nav> or
        // <ul> would look like "surrounded by lots of prose" and get wrongly
        // exempted. Only genuine prose adjacent to the link counts.
        const siblingText = [...(el.parentElement?.childNodes ?? [])]
          .filter((n) => n.nodeType === Node.TEXT_NODE)
          .map((n) => n.textContent.trim())
          .join("");
        return siblingText.length <= 10;
      })
      .filter((el) => {
        // A checkbox/radio's hit area is its wrapping label, not the glyph.
        const box =
          (el.type === "checkbox" || el.type === "radio") && el.closest("label")
            ? el.closest("label")
            : el;
        return box.getBoundingClientRect().height < 44;
      })
      .map((el) => `${el.tagName}: ${(el.textContent || "").trim().slice(0, 40)}`);
  });

  expect(small, `targets under 44px: ${small.join(" | ")}`).toEqual([]);
});

// Targets #contact deliberately: it is the LAST section on the page, so it is
// guaranteed below the fold on load without scrolling. Reveal uses
// whileInView with amount 0.25, so without reduced motion its heading would
// still be at opacity 0 here — which is what makes this assertion
// discriminate. Pointing it at a section that could ever be above the fold
// would make it pass in both states and prove nothing.
test("reduced motion renders content immediately", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");

  await expect(page.locator("#contact h2")).toBeVisible();
  const opacity = await page
    .locator("#contact h2")
    .evaluate((el) => getComputedStyle(el).opacity);
  expect(Number(opacity)).toBe(1);

  await context.close();
});

test("no unfilled placeholder leaks into a heading or title", async ({ page }) => {
  // page.locator("h1, h2, h3") resolves to many elements, and
  // expect(locator).toContainText(string) requires a single-element locator
  // (Playwright's strict mode) — so we check every matched heading's text
  // individually instead of narrowing the selector.
  await page.goto("/");
  // Blocks the client has not filled yet are marked `data-pending` and carry
  // a visible "exemplu" tag, so a placeholder heading there is intentional.
  // Everywhere else it would be a leak, which is what this guards.
  const headingTexts = await page
    .locator("h1, h2, h3")
    .filter({ hasNot: page.locator("[data-pending] *") })
    .evaluateAll((els) =>
      els.filter((el) => !el.closest("[data-pending]")).map((el) => el.textContent),
    );
  expect(headingTexts.length).toBeGreaterThan(0);
  for (const text of headingTexts) {
    expect(text, `heading text: "${text}"`).not.toContain("[completează");
  }
  await expect(page).not.toHaveTitle(/\[completează/);
});
