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

// The optional services were behind an accordion; the client asked for them
// shown outright, since hiding the most substantive content on the page
// behind a click buries it. This asserts the new requirement directly: all
// 14 present and readable with NO interaction at all.
test("all 14 optional services are visible without interaction", async ({ page }) => {
  await page.goto("/");

  // No disclosure widget may reappear in this section.
  await expect(page.locator("#servicii details")).toHaveCount(0);

  const optional = page.locator("#servicii li").filter({ hasText: "avize" }).first();
  await expect(optional).toBeVisible();

  // 24 across the five phase cards (2 pre-contract consultation + the 22
  // contract services) plus the 14 optional = 38.
  await expect(page.locator("#servicii li")).toHaveCount(38);
});

// The phase stations are a disclosure. Hover drives it on pointer devices,
// but touch and keyboard users go through the button — so that path is what
// gets tested here. A hover-only implementation would pass a mouse test and
// leave phones with no way in at all.
test("phase stations disclose their services on tap", async ({ browser }) => {
  // A real touch context, not a mouse click. Browsers emit emulated mouse
  // events after a tap, and an implementation that opens on hover then
  // toggles on click closes the panel instantly on a phone — which is
  // exactly the bug this caught. A mouse-click test would have passed it.
  const ctx = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("/");

  const station = page.getByRole("button", { name: "Elaborarea proiectului" });
  await expect(station).toHaveAttribute("aria-expanded", "false");

  await station.tap();
  await expect(station).toHaveAttribute("aria-expanded", "true");

  // The panel it controls must actually show service items.
  const panelId = await station.getAttribute("aria-controls");
  await expect(page.locator(`#${panelId} li`).first()).toBeVisible();

  // Tapping again closes it.
  await station.tap();
  await expect(station).toHaveAttribute("aria-expanded", "false");

  await ctx.close();
});

// The drawer used to render INSIDE the header, which carries `backdrop-blur`.
// backdrop-filter makes an element the containing block for its fixed
// descendants, so `inset-0` resolved against the 80px header instead of the
// viewport: the overlay covered only the header strip and its links landed as
// navy-on-navy text on top of the hero. The old "drawer works" test above
// passed throughout, because a 390x80 panel is still `toBeVisible()`.
// Assert the geometry, not just visibility.
test("the mobile drawer covers the whole viewport", async ({ page }) => {
  const viewport = { width: 390, height: 844 };
  await page.setViewportSize(viewport);
  await page.goto("/");

  await page.getByRole("button", { name: /deschide meniul/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const box = await dialog.boundingBox();
  expect(box).toMatchObject({ x: 0, y: 0 });
  expect(box.width).toBe(viewport.width);
  expect(box.height).toBe(viewport.height);

  // And nothing from the page behind it may show through: the point in the
  // middle of the drawer must belong to the drawer.
  const onTop = await page.evaluate(() => {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return Boolean(el?.closest('[role="dialog"]'));
  });
  expect(onTop).toBe(true);
});

// The drawer is `lg:hidden`. Widening past lg hides it in CSS, but the body
// scroll lock it set has to come off too, or the desktop page is frozen.
test("resizing to desktop with the drawer open releases the scroll lock", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: /deschide meniul/i }).click();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

// The nav entries are stored as bare ids ("#servicii") because the scroll-spy
// hands them to querySelector. As LINKS those only resolve on the homepage —
// from Termeni or Politica de confidențialitate there is no such id on the
// page, so every nav item was a link to nothing: enabled-looking, silent, no
// clue why. Reported from the live site. Both the desktop nav and the drawer
// go through sectionHref now, and this covers both.
for (const page_ of ["/termeni", "/politica-de-confidentialitate"]) {
  test(`desktop nav reaches homepage sections from ${page_}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(page_);

    await page.locator("header nav").first().getByRole("link", { name: "Servicii" }).click();
    await page.waitForURL(/\/#servicii$/);
    await waitForScrollToSettle(page);

    const heading = page.locator("#servicii h2").first();
    await expect(heading).toBeInViewport();
  });
}

test("the mobile drawer reaches homepage sections from a legal page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/termeni");

  await page.getByRole("button", { name: /deschide meniul/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  await dialog.getByRole("link", { name: "Despre noi" }).click();
  await page.waitForURL(/\/#despre$/);
  await waitForScrollToSettle(page);

  await expect(page.locator("#despre h2").first()).toBeInViewport();
});

// The same link on the homepage must stay a same-document jump: "/#servicii"
// from "/" is a fragment, not a navigation, so nothing about the existing
// behaviour may change there.
test("the prefixed hash still scrolls in place on the homepage", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const href = await page
    .locator("header nav")
    .first()
    .getByRole("link", { name: "Servicii" })
    .getAttribute("href");
  expect(href).toBe("/#servicii");

  await page.locator("header nav").first().getByRole("link", { name: "Servicii" }).click();
  await waitForScrollToSettle(page);

  const sectionTop = await page
    .locator("#servicii")
    .evaluate((el) => el.getBoundingClientRect().top);
  const headerBottom = await page
    .locator("header")
    .evaluate((el) => el.getBoundingClientRect().bottom);

  expect(sectionTop).toBeGreaterThanOrEqual(headerBottom - 1);
  expect(sectionTop - headerBottom).toBeLessThan(40);
});
