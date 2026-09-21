import { test, expect } from "@playwright/test";

const WIDTHS = [320, 390, 768, 1024, 1440, 1920];

for (const width of WIDTHS) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflows, `horizontal scroll at ${width}px`).toBe(false);
  });
}

test("desktop nav is hidden on mobile and the drawer works", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/");

  await page.getByRole("button", { name: /deschide meniul/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

  await dialog.getByRole("link", { name: "Servicii" }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#servicii$/);
});

test("anchor targets are not hidden under the sticky header", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await page.getByRole("link", { name: "Servicii" }).first().click();
  await page.waitForTimeout(800);

  const headerBottom = await page
    .locator("header")
    .evaluate((el) => el.getBoundingClientRect().bottom);
  const headingTop = await page
    .locator("#servicii h2")
    .evaluate((el) => el.getBoundingClientRect().top);

  expect(headingTop).toBeGreaterThanOrEqual(headerBottom - 1);
});

test("nav links get a scroll-spy active state", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const desktopNav = page.locator("header nav").first();

  // Still up in the Hero — nothing above the fold has an id, so no link
  // should be marked as the current location.
  await expect(desktopNav.locator("a[aria-current='location']")).toHaveCount(0);

  await page.locator("#servicii").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  const active = desktopNav.locator("a[aria-current='location']");
  await expect(active).toHaveCount(1);
  await expect(active).toHaveText("Servicii");
});

test("only one optional-services accordion item opens at a time", async ({ page }) => {
  await page.goto("/");
  const summaries = page.locator("#servicii details summary");
  const count = await summaries.count();
  if (count > 1) {
    await summaries.nth(0).click();
    await summaries.nth(1).click();
    await expect(page.locator("#servicii details[open]")).toHaveCount(1);
  }
});
