import { test, expect } from "@playwright/test";

const WIDTHS = [320, 390, 768, 1024, 1440, 1920];

// Wait until smooth scrolling has actually stopped, instead of guessing a
// duration. Chromium's smooth-scroll time scales with distance, so a fixed
// sleep either flakes on slower hardware or samples mid-animation and can
// even pass for the wrong reason.
async function waitForScrollToSettle(page) {
  await page.waitForFunction(
    () =>
      new Promise((resolve) => {
        let last = window.scrollY;
        let stable = 0;
        const tick = () => {
          if (window.scrollY === last) {
            if (++stable >= 3) return resolve(true);
          } else {
            stable = 0;
            last = window.scrollY;
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    null,
    { timeout: 10000 },
  );
}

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
  await waitForScrollToSettle(page);

  const headerBottom = await page
    .locator("header")
    .evaluate((el) => el.getBoundingClientRect().bottom);
  const sectionTop = await page
    .locator("#servicii")
    .evaluate((el) => el.getBoundingClientRect().top);
  const headingTop = await page
    .locator("#servicii h2")
    .evaluate((el) => el.getBoundingClientRect().top);

  // Measure the SECTION box, not the heading: the heading also sits below the
  // section's own py-32, so measuring it conflates scroll offset with design
  // padding and makes any bound meaningless.
  //
  // Lower: the section must clear the sticky header.
  expect(sectionTop).toBeGreaterThanOrEqual(headerBottom - 1);
  // Upper: and must not be flung far past it. Without this, a doubled offset
  // (scroll-padding-top AND scroll-mt stacking) passes unnoticed — which is
  // exactly what happened here, leaving 103px of dead space.
  expect(sectionTop - headerBottom).toBeLessThan(40);

  // The heading itself must still end up on screen.
  expect(headingTop).toBeGreaterThan(headerBottom);
  expect(headingTop).toBeLessThan(600);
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
  await waitForScrollToSettle(page);

  const active = desktopNav.locator("a[aria-current='location']");
  await expect(active).toHaveCount(1);
  await expect(active).toHaveText("Servicii");
});

// This previously asserted "only one accordion item opens at a time", guarded
// by `if (count > 1)`. Services renders exactly ONE accordion entry, so that
// branch never ran and the test passed having asserted nothing.
//
// The single-open behaviour comes from the native `name` attribute on
// <details> and is genuinely untested — but it is also UNUSED, because the
// page only ever renders one entry. Rather than pretend otherwise, this now
// tests what the page actually does: the accordion starts closed, opens on
// click, and reveals every optional service.
test("optional-services accordion opens and reveals all 14 items", async ({ page }) => {
  await page.goto("/");

  const details = page.locator("#servicii details");
  await expect(details).toHaveCount(1);
  await expect(page.locator("#servicii details[open]")).toHaveCount(0);

  await details.locator("summary").click();

  await expect(page.locator("#servicii details[open]")).toHaveCount(1);
  await expect(details.locator("li")).toHaveCount(14);
  await expect(details.locator("li").first()).toBeVisible();
});
