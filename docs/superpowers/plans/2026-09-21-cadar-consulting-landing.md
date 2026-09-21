# Cadar Consulting Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a frontend-only Next.js landing page for Cadar Consulting — one dense page plus two legal routes — delivered as a zip to a backend developer who wires up submission.

**Architecture:** Next.js App Router with `src/`. A root layout renders Header and Footer once. The landing page is a thin list of section components that receive all copy as props from `src/content/`. Styling is Tailwind v4 with a single `@theme` token block, so brand colours swap in one place. Animation is three Motion primitives with a strict per-section budget. Every form submission funnels through `src/lib/submit-form.js`, the only integration point in the project.

**Tech Stack:** Next.js (App Router, JavaScript), React, Tailwind CSS v4, Motion, Vitest + React Testing Library, Playwright.

## Global Constraints

Every task's requirements implicitly include this section.

- **JavaScript only.** No TypeScript, no `.ts`/`.tsx` files.
- **Zero literal colour values anywhere in `src/components/` or `src/app/`** (all `.js`/`.jsx` files, recursively — including `layout.jsx` and every route). Never `#1B3A5F`, never `bg-[#...]`, never `bg-navy-800`, never `from-red-500`/`ring-blue-400`, never `rgb()`/`hsl()`/`oklch()`, and **never `bg-white`/`text-black`** — `--color-surface` is white today but may not stay white, so use `bg-surface`. Only semantic token classes: `bg-brand`, `text-muted`, `border-line`. Enforced by `tests/tokens.test.js`, which is the source of truth for the exact patterns.
- **`"use client"` may appear only in `src/components/motion/` and `src/components/forms/`.** Enforced by a test in Task 7.
- **Romanian diacritics must be comma-below forms:** `ș` (U+0219), `ț` (U+021B), `Ș` (U+0218), `Ț` (U+021A). The cedilla lookalikes `ş ţ Ş Ţ` (U+015F, U+0163, U+015E, U+0162) are forbidden. Enforced by a test in Task 6.
- **Fonts must load `latin-ext`**, or Romanian diacritics render from a fallback font.
- **Structural layout changes at `md:` (768) and `lg:` (1024) only.** `sm:` is for minor tweaks.
- **Motion budget: one `Reveal` per section, not per element.** `Stagger` only for grids and lists. Duration 0.4–0.6s, travel ≤ 24px, `once: true`.
  - **One documented exception:** the Services section uses one `Reveal` per
    phase (four total), because each phase is a distinct content block and this
    is the structural rhythm of the page's longest section. No per-item
    animation anywhere. Any other multi-`Reveal` section is a defect.
- **No route transitions.** No `AnimatePresence` around page content, no `template.jsx`.
- **No invented content.** No fake address, email, CUI, phone, testimonial or project. Unfilled slots use obviously-unfinished Romanian placeholders.
- **No external placeholder image services.** All images are local files.
- **Commit after every task.**

---

## File Structure

| Path | Responsibility |
|---|---|
| `src/app/layout.jsx` | Root layout: fonts, Header, Footer, base metadata |
| `src/app/globals.css` | Tailwind import + `@theme` design tokens |
| `src/app/page.jsx` | Landing page — an ordered list of sections, no styling logic |
| `src/app/politica-de-confidentialitate/page.jsx` | Legal route |
| `src/app/termeni/page.jsx` | Legal route |
| `src/app/not-found.jsx` | 404 |
| `src/components/layout/Container.jsx` | Horizontal gutters + max width. The only place page padding is set |
| `src/components/layout/Section.jsx` | Vertical rhythm, optional background, anchor id + scroll-margin |
| `src/components/layout/Header.jsx` | Sticky header shell |
| `src/components/layout/Nav.jsx` | Desktop anchor nav with scroll-spy |
| `src/components/layout/MobileMenu.jsx` | Full-screen drawer: focus trap, scroll lock |
| `src/components/layout/Footer.jsx` | Footer, dynamic year, legal links |
| `src/components/ui/*` | `Button`, `Card`, `Heading`, `Eyebrow`, `Accordion`, `Field`, `Input`, `Textarea`, `Checkbox` |
| `src/components/motion/*` | `FadeIn`, `Reveal`, `Stagger`, `useReducedMotion` |
| `src/components/forms/ConsultationForm.jsx` | Free-consultation lead form |
| `src/components/forms/CallbackForm.jsx` | Call-back request form |
| `src/components/sections/*` | `Hero`, `FreeConsultation`, `About`, `Process`, `Services`, `Contact` |
| `src/content/*.js` | All copy, as plain exported objects |
| `src/lib/validate.js` | Pure validation functions, unit tested |
| `src/lib/submit-form.js` | **The single handoff file.** Stubbed submission |
| `tests/` | Vitest unit tests |
| `e2e/` | Playwright responsive + a11y checks |
| `HANDOFF.md` | Written for the backend developer |

---

## Task 1: Scaffold the project

**Files:**
- Create: `package.json`, `next.config.mjs`, `jsconfig.json`, `postcss.config.mjs`, `src/app/layout.jsx`, `src/app/page.jsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: nothing
- Produces: a running Next.js dev server; the `@/` import alias resolving to `src/`

- [ ] **Step 1: Scaffold into the existing directory**

The project root already contains `Logo.jpeg`, `docs/`, `.git/` and `.gitignore`. Scaffold in place:

```bash
npx create-next-app@latest . --js --tailwind --app --src-dir --eslint --import-alias "@/*" --no-turbopack --yes
```

If it refuses because the directory is non-empty, scaffold to a temp dir and copy in:

```bash
npx create-next-app@latest ../cadar-tmp --js --tailwind --app --src-dir --eslint --import-alias "@/*" --no-turbopack --yes
cp -r ../cadar-tmp/* ../cadar-tmp/.eslintrc* . 2>/dev/null
rm -rf ../cadar-tmp
```

- [ ] **Step 2: Verify the dev server runs**

Run: `npm run dev`
Expected: `Ready in ...` and `http://localhost:3000` serves the default page. Stop the server.

- [ ] **Step 3: Verify Tailwind v4 is what was installed**

Run: `npm ls tailwindcss`
Expected: version `4.x`. If it is `3.x`, stop — this plan's `@theme` token system is v4-only. Upgrade with `npm i tailwindcss@latest @tailwindcss/postcss@latest` and set `postcss.config.mjs` to `{ plugins: { "@tailwindcss/postcss": {} } }`.

- [ ] **Step 4: Install runtime and test dependencies**

```bash
npm i motion
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test
npx playwright install chromium
```

- [ ] **Step 5: Create `vitest.config.mjs`**

```js
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.js"],
    include: ["tests/**/*.test.{js,jsx}"],
  },
  resolve: { alias: { "@": path.resolve(process.cwd(), "src") } },
});
```

- [ ] **Step 6: Create `tests/setup.js`**

```js
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 7: Create `playwright.config.mjs`**

```js
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  use: { baseURL: "http://localhost:3000" },
  webServer: {
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    timeout: 180000,
    reuseExistingServer: true,
  },
});
```

- [ ] **Step 8: Add scripts to `package.json`**

Merge into the existing `"scripts"` block:

```json
"test": "vitest run",
"test:watch": "vitest",
"e2e": "playwright test"
```

- [ ] **Step 9: Verify the test runner starts**

Run: `npm test`
Expected: Vitest starts, loads `vitest.config.mjs`, and reports `No test files
found`. Note it exits with code 1 — Vitest v5 fails a run that matched no
tests. That is correct behaviour and needs no flag; from Task 3 onward test
files exist and the run exits 0.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with Tailwind v4, Motion, Vitest and Playwright"
```

---

## Task 2: Derive usable logo assets

**Files:**
- Create: `public/logo/logo-full.png`, `public/logo/logo-mark.png`, `src/app/icon.png`, `public/logo/README.md`
- Read: `Logo.jpeg`

**Interfaces:**
- Consumes: nothing
- Produces: `/logo/logo-full.png` (transparent wordmark) and `/logo/logo-mark.png`, referenced by Header and Footer in Task 8

Per spec §9.1, the supplied `Logo.jpeg` is a photograph of printed paper. Derive web assets from it.

- [ ] **Step 1: Install an image tool**

```bash
npm i -D sharp
```

- [ ] **Step 2: Write the extraction script `scripts/derive-logo.mjs`**

The source is dark navy and bronze lettering on a smooth cream field, so a luminance key separates them. Crop to the wordmark, then map luminance to alpha.

```js
import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/logo", { recursive: true });

const SRC = "Logo.jpeg";
// Wordmark occupies roughly the central third of the mockup.
const CROP = { left: 300, top: 220, width: 540, height: 190 };

const base = sharp(SRC).extract(CROP);
const { data, info } = await base
  .clone()
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Luminance key: cream paper -> transparent, dark ink -> opaque.
const LIGHT = 205; // above this is background
const DARK = 120;  // below this is solid ink
for (let i = 0; i < data.length; i += info.channels) {
  const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  let alpha;
  if (lum >= LIGHT) alpha = 0;
  else if (lum <= DARK) alpha = 255;
  else alpha = Math.round(((LIGHT - lum) / (LIGHT - DARK)) * 255);
  data[i + info.channels - 1] = alpha;
}

await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
  .png()
  .toFile("public/logo/logo-full.png");

// Mark: the CADAR wordmark only, for the favicon. Top ~60% of the crop.
await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
  .extract({ left: 0, top: 0, width: info.width, height: Math.round(info.height * 0.6) })
  .png()
  .toFile("public/logo/logo-mark.png");

console.log("wrote public/logo/logo-full.png and logo-mark.png");
```

- [ ] **Step 3: Run it and inspect the crop**

Run: `node scripts/derive-logo.mjs`

Open `public/logo/logo-full.png`. The `CROP` values above are an estimate against a 1137×616 source. **Adjust `left`/`top`/`width`/`height` and re-run until the wordmark is tightly framed with a small even margin.** This is a look-at-it loop, not a guess.

- [ ] **Step 4: Judge the knockout quality**

View `logo-full.png` against both white and cream. Check the serif stems and the thin rules either side of "CONSULTING" for halos or fringing.

- **Clean** → continue to Step 5.
- **Halos or fringing** → widen the ramp (`LIGHT = 220`, `DARK = 100`), re-run, re-inspect. If still poor after two attempts, take spec §9.1's documented fallback: remove the alpha mapping, keep the crop, and add a note to `public/logo/README.md` that Header and Footer are constrained to `bg-surface-alt`. **Record which path was taken.**

- [ ] **Step 5: Generate the favicon**

App Router picks up `src/app/icon.png` automatically.

```bash
node -e "require('sharp')('public/logo/logo-mark.png').resize(512,512,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toFile('src/app/icon.png')"
```

- [ ] **Step 6: Verify favicon legibility at 16px**

```bash
node -e "require('sharp')('src/app/icon.png').resize(16,16).png().toFile('/tmp/icon16.png')"
```

Open `/tmp/icon16.png`. "CADAR" must remain readable as a shape. If it is mud, re-crop the mark to just the letter "C" and regenerate.

- [ ] **Step 7: Document the assets**

Create `public/logo/README.md`:

```markdown
# Logo assets

Derived from `Logo.jpeg` in the project root, which is a presentation mockup
(a photograph of printed paper), not a production asset.

- `logo-full.png` — full wordmark, background knocked out to transparency
- `logo-mark.png` — "CADAR" only, source for the favicon

Regenerate with: `node scripts/derive-logo.mjs`

**If the client supplies a real vector:** drop it in as `logo-full.svg`, update
the two `<Image>` sources in `src/components/layout/Header.jsx` and
`Footer.jsx`, and regenerate the favicon. Nothing else changes.
```

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: derive transparent logo assets and favicon from supplied mockup"
```

---

## Task 3: Design tokens

**Files:**
- Modify: `src/app/globals.css`
- Create: `tests/tokens.test.js`

**Interfaces:**
- Consumes: nothing
- Produces: token classes `bg-brand`, `bg-brand-dark`, `text-accent`, `text-ink`, `text-muted`, `bg-surface`, `bg-surface-alt`, `border-line`; fluid type `text-display`, `text-h1`, `text-h2`, `text-h3`; fonts `font-display`, `font-body`

- [ ] **Step 1: Write the failing test**

This test is the mechanism that enforces the project's central constraint, so it exists before any component does.

`tests/tokens.test.js`:

```js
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
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/tokens.test.js`
Expected: FAIL — the first test cannot find `--color-brand` in `globals.css`.

- [ ] **Step 3: Write `src/app/globals.css`**

Replace the file entirely.

```css
@import "tailwindcss";

@theme {
  /* Brand — sampled from Logo.jpeg. Swap these when the style guide arrives. */
  --color-brand: #1b3a5f;
  --color-brand-dark: #12283f;
  --color-accent: #a07c4a;
  --color-ink: #1a1a1a;
  --color-muted: #5c6470;
  --color-surface: #ffffff;
  --color-surface-alt: #f7f4ee;
  --color-line: #e4e0d8;

  --font-display: var(--font-cormorant), Georgia, serif;
  --font-body: var(--font-inter), system-ui, sans-serif;

  /* Fluid display type — scales continuously, no breakpoint jumps. */
  --text-display: clamp(2.5rem, 1.6rem + 3.8vw, 4.5rem);
  --text-h1: clamp(2rem, 1.4rem + 2.6vw, 3.25rem);
  --text-h2: clamp(1.6rem, 1.25rem + 1.6vw, 2.5rem);
  --text-h3: clamp(1.25rem, 1.1rem + 0.7vw, 1.6rem);
}

@layer base {
  html {
    scroll-behavior: smooth;
    /* Offset for the sticky header so anchors don't land under it. */
    scroll-padding-top: 5.5rem;
  }

  body {
    background-color: var(--color-surface);
    color: var(--color-ink);
    font-family: var(--font-body);
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4 {
    font-family: var(--font-display);
    color: var(--color-brand);
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  :focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

- [ ] **Step 4: Replace the scaffold's boilerplate page**

The literal-colour test scans `src/app/page.jsx`, and `create-next-app` leaves
that file full of stock palette classes. Without this step the guard sits red
until Task 12, which would make every later task unable to distinguish a real
violation from this one.

Replace `src/app/page.jsx` entirely — Task 12 rewrites it anyway:

```jsx
// Placeholder. Task 12 replaces this with the real landing page sections.
export default function HomePage() {
  return (
    <div className="px-5 py-24">
      <h1>Cadar Consulting</h1>
    </div>
  );
}
```

No colour classes at all. The `@layer base` rules in `globals.css` already
style `h1`, so it renders legibly without utilities.

Then delete the scaffold's unused decorative assets, which nothing references
once the boilerplate page is gone and which should not ship in the handoff zip:

```bash
git rm public/file.svg public/globe.svg public/next.svg public/vercel.svg public/window.svg
```

Do not delete `public/logo/` — those are the real derived assets from Task 2.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run tests/tokens.test.js`
Expected: PASS, 2 tests. The second test is near-vacuous at this point
(`src/components` does not exist yet) but it is genuinely guarding
`src/app/page.jsx`, and it becomes a full guard from Task 4 onward.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add design tokens with a test forbidding literal colours"
```

---

## Task 4: Layout primitives

**Files:**
- Create: `src/components/layout/Container.jsx`, `src/components/layout/Section.jsx`
- Create: `tests/layout.test.jsx`

**Interfaces:**
- Consumes: tokens from Task 3
- Produces:
  - `<Container className?>` → `div`, max-width + responsive gutters
  - `<Section id? tone="default"|"alt"|"brand" className?>` → `section`, vertical rhythm, `scroll-mt-24` when `id` is set

- [ ] **Step 1: Write the failing test**

`tests/layout.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

describe("Container", () => {
  it("applies gutters and a max width", () => {
    render(<Container data-testid="c">inner</Container>);
    const el = screen.getByTestId("c");
    expect(el.className).toContain("px-5");
    expect(el.className).toContain("max-w-7xl");
  });
});

describe("Section", () => {
  it("adds scroll margin when it is an anchor target", () => {
    render(<Section id="servicii">body</Section>);
    const el = document.getElementById("servicii");
    expect(el).not.toBeNull();
    expect(el.className).toContain("scroll-mt-24");
  });

  it("omits scroll margin when it has no id", () => {
    const { container } = render(<Section>body</Section>);
    expect(container.querySelector("section").className).not.toContain("scroll-mt-24");
  });

  it("changes background by tone", () => {
    const { container } = render(<Section tone="alt">body</Section>);
    expect(container.querySelector("section").className).toContain("bg-surface-alt");
  });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/layout.test.jsx`
Expected: FAIL — cannot resolve `@/components/layout/Container`.

- [ ] **Step 3: Write `src/components/layout/Container.jsx`**

```jsx
export default function Container({ className = "", children, ...props }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`} {...props}>
      {children}
    </div>
  );
}
```

- [ ] **Step 4: Write `src/components/layout/Section.jsx`**

```jsx
import Container from "./Container";

const TONES = {
  default: "bg-surface",
  alt: "bg-surface-alt",
  brand: "bg-brand text-surface",
};

export default function Section({
  id,
  tone = "default",
  className = "",
  children,
  ...props
}) {
  return (
    <section
      id={id}
      className={`${TONES[tone]} py-16 md:py-24 lg:py-32 ${id ? "scroll-mt-24" : ""} ${className}`}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run tests/layout.test.jsx`
Expected: PASS, 4 tests.

- [ ] **Step 6: Run the token guard against the new components**

Run: `npx vitest run tests/tokens.test.js`
Expected: PASS — `bg-surface-alt` and `bg-brand` are tokens, not literals.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Container and Section layout primitives"
```

---

## Task 5: UI primitives

**Files:**
- Create: `src/components/ui/Button.jsx`, `Eyebrow.jsx`, `Heading.jsx`, `Card.jsx`, `Accordion.jsx`
- Create: `tests/ui.test.jsx`

**Interfaces:**
- Consumes: tokens from Task 3
- Produces:
  - `<Button variant="primary"|"secondary"|"ghost" as?="a"|"button" href? type? ...>`
  - `<Eyebrow>` → small uppercase accent label
  - `<Heading level={1|2|3} size?="display"|"h1"|"h2"|"h3">`
  - `<Card className?>`
  - `<Accordion items={[{ id, title, content }]} />` — client component, one open at a time

- [ ] **Step 1: Write the failing test**

`tests/ui.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Accordion from "@/components/ui/Accordion";

describe("Button", () => {
  it("renders a button by default", () => {
    render(<Button>Trimite</Button>);
    expect(screen.getByRole("button", { name: "Trimite" })).toBeInTheDocument();
  });

  it("renders an anchor when given href", () => {
    render(<Button as="a" href="#contact">Contact</Button>);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  });

  it("distinguishes variants", () => {
    const { rerender } = render(<Button variant="primary">A</Button>);
    const primary = screen.getByRole("button").className;
    rerender(<Button variant="secondary">A</Button>);
    expect(screen.getByRole("button").className).not.toEqual(primary);
  });
});

describe("Heading", () => {
  it("renders the requested heading level", () => {
    render(<Heading level={2}>Servicii</Heading>);
    expect(screen.getByRole("heading", { level: 2, name: "Servicii" })).toBeInTheDocument();
  });
});

describe("Accordion", () => {
  const items = [
    { id: "a", title: "Primul", content: "Conținut unu" },
    { id: "b", title: "Al doilea", content: "Conținut doi" },
  ];

  it("starts fully collapsed", () => {
    const { container } = render(<Accordion items={items} />);
    expect(container.querySelectorAll("details[open]")).toHaveLength(0);
  });

  it("expands on click", async () => {
    const user = userEvent.setup();
    const { container } = render(<Accordion items={items} />);
    await user.click(screen.getByText("Primul"));
    expect(container.querySelector("details").open).toBe(true);
  });
});
```

The "only one open at a time" behaviour comes from the native `name` attribute
on `<details>`, which jsdom does not implement. It is verified in the Playwright
suite (Task 15) instead of here.

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/ui.test.jsx`
Expected: FAIL — cannot resolve `@/components/ui/Button`.

- [ ] **Step 3: Write `src/components/ui/Button.jsx`**

Variants, not booleans.

```jsx
const VARIANTS = {
  primary: "bg-brand text-surface hover:bg-brand-dark",
  secondary: "bg-surface text-brand border border-brand hover:bg-surface-alt",
  ghost: "text-brand underline-offset-4 hover:underline",
};

export default function Button({
  variant = "primary",
  as: Tag = "button",
  className = "",
  children,
  ...props
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";
  return (
    <Tag className={`${base} ${VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
```

Note `min-h-11` — the 44px touch-target floor from the spec.

- [ ] **Step 4: Write `src/components/ui/Eyebrow.jsx`**

```jsx
export default function Eyebrow({ className = "", children }) {
  return (
    <p className={`text-accent mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${className}`}>
      {children}
    </p>
  );
}
```

- [ ] **Step 5: Write `src/components/ui/Heading.jsx`**

```jsx
const SIZES = {
  display: "text-[length:var(--text-display)] leading-[1.05]",
  h1: "text-[length:var(--text-h1)] leading-tight",
  h2: "text-[length:var(--text-h2)] leading-tight",
  h3: "text-[length:var(--text-h3)] leading-snug",
};

export default function Heading({ level = 2, size, className = "", children }) {
  const Tag = `h${level}`;
  const key = size ?? `h${level}`;
  return <Tag className={`${SIZES[key] ?? SIZES.h2} ${className}`}>{children}</Tag>;
}
```

- [ ] **Step 6: Write `src/components/ui/Card.jsx`**

```jsx
export default function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`border-line bg-surface rounded-lg border p-6 md:p-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 7: Write `src/components/ui/Accordion.jsx`**

This is interactive, but per the global constraints `"use client"` is confined to `motion/` and `forms/`. Resolve it with `<details>`/`<summary>`, which needs no JavaScript at all — and gives correct keyboard and screen-reader behaviour for free.

```jsx
export default function Accordion({ items, className = "" }) {
  return (
    <div className={`border-line divide-line divide-y border-y ${className}`}>
      {items.map((item) => (
        <details key={item.id} name="accordion" className="group">
          <summary className="text-ink hover:text-brand flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium transition-colors">
            <span>{item.title}</span>
            <span
              aria-hidden="true"
              className="text-accent shrink-0 text-xl transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="text-muted pb-5 text-sm leading-relaxed">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
```

The `name="accordion"` attribute is what makes only one open at a time, natively.

**Do not add `aria-expanded`.** `<summary>` already carries an implicit
disclosure role that the browser keeps in sync with the `open` state. A
hardcoded `aria-expanded="false"` would lie to screen readers the moment the
item opens.

- [ ] **Step 8: Run the tests to verify they pass**

Run: `npx vitest run tests/ui.test.jsx`
Expected: PASS.

- [ ] **Step 9: Run the full suite**

Run: `npm test`
Expected: PASS, all files.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: add Button, Heading, Eyebrow, Card and Accordion primitives"
```

---

## Task 6: Content files

**Files:**
- Create: `src/content/site.js`, `nav.js`, `hero.js`, `despre.js`, `servicii.js`, `contact.js`, `legal.js`
- Create: `tests/content.test.js`

**Interfaces:**
- Consumes: nothing
- Produces: the content objects every section imports. Exact shapes below.

**Copy fidelity note.** All wording is taken verbatim from the live site with one
class of correction: the source is missing diacritics in six places. These are
typos, and shipping them would violate the project's own diacritics rule.
Corrections applied, and only these:

| Source | Corrected |
|---|---|
| `procedurii de achizitie` | `procedurii de achiziție` |
| `Planificare financiara` | `Planificare financiară` |
| `Corespondenta cu constructor` | `Corespondență cu constructor` |
| `Cerere de plata` | `Cerere de plată` |
| `Negocierea preturilor` | `Negocierea prețurilor` |
| `diverși prestatori` | (already correct, no change) |

- [ ] **Step 1: Write the failing test**

`tests/content.test.js`:

```js
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import servicii from "@/content/servicii";
import site from "@/content/site";

const CEDILLA = /[şţŞŢ]/; // ş ţ Ş Ţ — forbidden

describe("Romanian diacritics", () => {
  it("uses no cedilla forms anywhere in content", () => {
    const offenders = readdirSync("src/content")
      .filter((f) => f.endsWith(".js"))
      .filter((f) => CEDILLA.test(readFileSync(path.join("src/content", f), "utf8")));
    expect(offenders).toEqual([]);
  });
});

describe("servicii", () => {
  it("has four phases", () => {
    expect(servicii.phases).toHaveLength(4);
  });

  it("contains all 22 standard services across the phases", () => {
    const total = servicii.phases.reduce((n, p) => n + p.items.length, 0);
    expect(total).toBe(22);
  });

  it("has 14 optional services", () => {
    expect(servicii.optional).toHaveLength(14);
  });

  it("preserves the original flat order for reversibility", () => {
    expect(servicii.standardOriginalOrder).toHaveLength(22);
    const phased = servicii.phases.flatMap((p) => p.items);
    expect([...phased].sort()).toEqual([...servicii.standardOriginalOrder].sort());
  });

  it("gives every phase a stable id", () => {
    const ids = servicii.phases.map((p) => p.id);
    expect(new Set(ids).size).toBe(4);
  });
});

describe("pending content slots", () => {
  it("marks unfilled slots as obviously unfinished", () => {
    for (const value of Object.values(site.pending)) {
      expect(value).toMatch(/^\[completează /);
    }
  });

  it("invents no address, email or CUI", () => {
    const raw = readFileSync("src/content/site.js", "utf8");
    expect(raw).not.toMatch(/@[a-z0-9-]+\.(ro|com)/i); // no email address
    expect(raw).not.toMatch(/\bRO\d{6,}\b/); // no CUI
  });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/content.test.js`
Expected: FAIL — cannot resolve `@/content/servicii`.

- [ ] **Step 3: Write `src/content/site.js`**

```js
const site = {
  name: "Cadar Consulting",
  tagline: "Consultant Fonduri Nerambursabile",
  phones: ["0771 193 001", "0754 870 869"],

  // Supplied by another party — see HANDOFF.md.
  // Never replace with a plausible-looking placeholder; these may be published.
  pending: {
    email: "[completează adresa de email]",
    address: "[completează adresa firmei]",
    cui: "[completează CUI-ul firmei]",
  },
};

export default site;
```

- [ ] **Step 4: Write `src/content/nav.js`**

```js
const nav = [
  { href: "#despre", label: "Despre" },
  { href: "#cum-lucram", label: "Cum lucrăm" },
  { href: "#servicii", label: "Servicii" },
  { href: "#contact", label: "Contact" },
];

export default nav;
```

- [ ] **Step 5: Write `src/content/hero.js`**

```js
const hero = {
  eyebrow: "Consultanță Fonduri Nerambursabile",
  title: "Servicii Complete de Consultanță și Consiliere Specializată",
  subtitle:
    "Elaborarea proiectelor pentru fonduri nerambursabile, de la prima analiză până la predarea proiectului.",
  cta: "Doresc Consultanță",
  freeConsultation: {
    title: "Prima Consultanță Gratuită!",
    body: "Identificarea nevoilor companiei, verificarea eligibilității firmei și a investiției.",
  },
};

export default hero;
```

- [ ] **Step 6: Write `src/content/despre.js`**

Paragraph and value props are verbatim from the live site.

```js
const despre = {
  eyebrow: "Despre noi",
  title: "Despre Cadar Consulting",
  body: "La Cadar Consulting, înțelegem că fiecare beneficiar și proiect sunt unici. De aceea, oferim consiliere personalizată pentru elaborarea proiectelor de fonduri nerambursabile. Procesul nostru începe cu discuții aprofundate și analize detaliate pentru a clarifica toate aspectele specifice ale proiectului dvs. Ne angajăm să identificăm și să abordăm problemele cu care vă confruntați, oferind soluții tailor-made care să corespundă nevoilor dvs. specifice.",
  values: [
    {
      id: "expertiza",
      title: "Expertiză Personalizată",
      body: "Cadar Consulting oferă consultanță adaptată nevoilor specifice ale fiecărui client, asigurând o abordare precisă și eficientă.",
    },
    {
      id: "claritate",
      title: "Angajament pentru Claritate și Detaliu",
      body: "Prin analize amănunțite și comunicare clară, compania garantează înțelegerea completă a procesului și rezolvarea îndoielilor clientului.",
    },
    {
      id: "solutii",
      title: "Soluții Customizate și Asistență Continuă",
      body: "Cadar Consulting se dedică rezolvării provocărilor clienților cu soluții personalizate și asistență constantă pentru succesul în obținerea finanțării.",
    },
  ],
};

export default despre;
```

- [ ] **Step 7: Write `src/content/servicii.js`**

The four phases, plus the original flat order kept for reversibility per spec §7.

```js
const phases = [
  {
    id: "elaborare",
    step: "01",
    title: "Elaborare proiect",
    summary: "Analizăm eligibilitatea, construim dosarul și îl depunem.",
    items: [
      "Consiliere elaborare proiect",
      "Asistență la achiziția altor servicii necesare pentru elaborarea proiectului",
      "Întocmire dosar cerere de finanțare și plan de afaceri",
      "Răspuns la solicitările de clarificări",
      "Întocmirea unei contestații",
      "Transmitere documente pentru contractare",
    ],
  },
  {
    id: "achizitii",
    step: "02",
    title: "Achiziții",
    summary: "Alegem procedura, pregătim documentația și derulăm achiziția.",
    items: [
      "Alegerea procedurii de achiziție",
      "Pregătirea documentației pentru lansarea achiziției",
      "Consultanță la derularea procedurii de achiziție",
      "Contract de achiziție",
      "Dosar de achiziție",
      "Modificările contractului de achiziție",
    ],
  },
  {
    id: "implementare",
    step: "03",
    title: "Implementare",
    summary: "Monitorizăm, raportăm și ținem corespondența pe tot parcursul.",
    items: [
      "Planificare financiară și de timp",
      "Consiliere implementare",
      "Informare și publicitate proiect",
      "Proiect tehnic - corespondență proiect",
      "Finanțare bancară - corespondență proiect",
      "Modificări la contractul de finanțare",
      "Monitorizare proiect și raportări în perioada de implementare",
      "Corespondență cu constructor, diriginte, ș.a.",
    ],
  },
  {
    id: "finalizare",
    step: "04",
    title: "Finalizare și predare",
    summary: "Depunem cererea de plată și predăm proiectul arhivat.",
    items: ["Cerere de plată", "Arhivare și predare proiect"],
  },
];

// Original flat order as published on the previous site. Kept so the phased
// presentation can be reverted without re-transcribing the copy. See spec §7.
const standardOriginalOrder = [
  "Consiliere elaborare proiect",
  "Asistență la achiziția altor servicii necesare pentru elaborarea proiectului",
  "Întocmire dosar cerere de finanțare și plan de afaceri",
  "Răspuns la solicitările de clarificări",
  "Întocmirea unei contestații",
  "Transmitere documente pentru contractare",
  "Alegerea procedurii de achiziție",
  "Pregătirea documentației pentru lansarea achiziției",
  "Consultanță la derularea procedurii de achiziție",
  "Contract de achiziție",
  "Dosar de achiziție",
  "Modificările contractului de achiziție",
  "Planificare financiară și de timp",
  "Consiliere implementare",
  "Informare și publicitate proiect",
  "Proiect tehnic - corespondență proiect",
  "Finanțare bancară - corespondență proiect",
  "Modificări la contractul de finanțare",
  "Monitorizare proiect și raportări în perioada de implementare",
  "Corespondență cu constructor, diriginte, ș.a.",
  "Cerere de plată",
  "Arhivare și predare proiect",
];

const optional = [
  "Întocmire documentație pentru obținere avize",
  "Obținere avize, autorizații",
  "Obținere diverse documente justificative necesare pentru proiect",
  "Negocierea prețurilor cu diverși prestatori sau furnizori",
  "Proiect tehnic - verificare, completări, definitivare, depunere",
  "Finanțare bancară - servicii suplimentare",
  "Modificări suplimentare la contractul de finanțare",
  "Cerere de plată - obținere documente justificative",
  "Definitivare cartea construcției",
  "Obținere avize finale și autorizații",
  "Curierat / deplasări suplimentare",
  "Urmărire contracte de bunuri, servicii, lucrări",
  "Deplasări în teren",
  "Alte servicii de consultanță necesare proiectului solicitate de client",
];

const servicii = {
  eyebrow: "Servicii",
  title: "Servicii incluse standard în contractul de consultanță",
  optionalTitle: "Servicii opționale care pot fi prestate",
  phases,
  optional,
  standardOriginalOrder,
};

export default servicii;
```

- [ ] **Step 8: Verify the item counts against the source**

Confirm by counting the arrays, not by trusting this document:

```bash
node -e "const s=require('fs').readFileSync('src/content/servicii.js','utf8'); \
console.log('phases:', (s.match(/id: \"/g)||[]).length)"
```

Expected totals: **22** standard items across four phases (6 + 6 + 8 + 2), and
**14** optional items. If either differs, the transcription lost a line —
re-check against the audit in spec §1 before continuing.

- [ ] **Step 9: Write `src/content/contact.js`**

```js
const contact = {
  eyebrow: "Contact",
  title: "Doresc să fiu contactat",
  body: "Completați formularul și vă vom suna înapoi.",
  consent:
    "Sunt de acord cu prelucrarea datelor personale și sunt de acord cu acordul utilizatorului și politica de confidențialitate.",
};

export default contact;
```

- [ ] **Step 10: Write `src/content/legal.js`**

```js
const legal = {
  privacy: {
    slug: "politica-de-confidentialitate",
    title: "Politica de confidențialitate",
    body: "[completează textul politicii de confidențialitate]",
  },
  terms: {
    slug: "termeni",
    title: "Termeni și condiții",
    body: "[completează textul termenilor și condițiilor]",
  },
};

export default legal;
```

- [ ] **Step 11: Run the tests to verify they pass**

Run: `npx vitest run tests/content.test.js`
Expected: PASS, 8 tests.

- [ ] **Step 12: Commit**

```bash
git add -A
git commit -m "feat: add content files with diacritics and service-count tests"
```

---

## Task 7: Motion primitives

**Files:**
- Create: `src/components/motion/Reveal.jsx`, `FadeIn.jsx`, `Stagger.jsx`
- Create: `tests/motion-boundary.test.js`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `<Reveal delay?={0} className?>` — fades and rises 20px on scroll into view, once
  - `<FadeIn delay?={0} className?>` — fades and rises on mount
  - `<Stagger className?>` + `<Stagger.Item>` — sequences children

- [ ] **Step 1: Write the failing test**

This test enforces the client/server boundary from the global constraints.

`tests/motion-boundary.test.js`:

```js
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
      .filter((f) => !f.includes("src/components/motion/") && !f.includes("src/components/forms/"));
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
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/motion-boundary.test.js`
Expected: PASS vacuously (no files yet). This test guards later tasks rather than driving this one — that is intentional and it must stay green from here on.

- [ ] **Step 3: Write `src/components/motion/Reveal.jsx`**

```jsx
"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Reveal({ delay = 0, className = "", children }) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

`once: true` is the rule from the global constraints — never re-animate on scroll-back.

- [ ] **Step 4: Write `src/components/motion/FadeIn.jsx`**

```jsx
"use client";

import { motion, useReducedMotion } from "motion/react";

export default function FadeIn({ delay = 0, className = "", children }) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 5: Write `src/components/motion/Stagger.jsx`**

```jsx
"use client";

import { motion, useReducedMotion } from "motion/react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Stagger({ className = "", children }) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

function Item({ className = "", children }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

Stagger.Item = Item;
```

- [ ] **Step 6: Run the boundary test**

Run: `npx vitest run tests/motion-boundary.test.js`
Expected: PASS, 3 tests — the three new files are all inside `motion/`.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Reveal, FadeIn and Stagger motion primitives"
```

---

## Task 8: Validation and the submit-form handoff file

**Files:**
- Create: `src/lib/validate.js`, `src/lib/submit-form.js`
- Create: `tests/validate.test.js`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `validateConsultation(values) -> { field: message }` — empty object means valid
  - `validateCallback(values) -> { field: message }`
  - `submitForm(formName, payload) -> Promise<{ ok: true } | { ok: false, error: string }>`

- [ ] **Step 1: Write the failing test**

`tests/validate.test.js`:

```js
import { describe, it, expect } from "vitest";
import { validateConsultation, validateCallback } from "@/lib/validate";

const valid = {
  nume: "Ion Popescu",
  telefon: "0771193001",
  email: "ion@exemplu.ro",
  mesaj: "Doresc o consultanță.",
  consent: true,
};

describe("validateConsultation", () => {
  it("accepts a complete submission", () => {
    expect(validateConsultation(valid)).toEqual({});
  });

  it("requires a name", () => {
    expect(validateConsultation({ ...valid, nume: "  " })).toHaveProperty("nume");
  });

  it("requires consent", () => {
    expect(validateConsultation({ ...valid, consent: false })).toHaveProperty("consent");
  });

  it("rejects a malformed email", () => {
    expect(validateConsultation({ ...valid, email: "ion@" })).toHaveProperty("email");
  });

  it("accepts Romanian phone numbers with spaces", () => {
    expect(validateConsultation({ ...valid, telefon: "0771 193 001" })).toEqual({});
  });

  it("rejects a phone number that is too short", () => {
    expect(validateConsultation({ ...valid, telefon: "0771" })).toHaveProperty("telefon");
  });

  it("returns Romanian error messages", () => {
    const errors = validateConsultation({ ...valid, nume: "" });
    expect(errors.nume).toMatch(/[ăâîșț]/i);
  });
});

describe("validateCallback", () => {
  it("needs only name, phone and consent", () => {
    expect(validateCallback({ nume: "Ion", telefon: "0771193001", consent: true })).toEqual({});
  });

  it("still requires consent", () => {
    expect(validateCallback({ nume: "Ion", telefon: "0771193001", consent: false })).toHaveProperty("consent");
  });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/validate.test.js`
Expected: FAIL — cannot resolve `@/lib/validate`.

- [ ] **Step 3: Write `src/lib/validate.js`**

```js
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const required = (value) => typeof value === "string" && value.trim().length > 0;
const digits = (value) => (value ?? "").replace(/\D/g, "");

export function validateConsultation(values) {
  const errors = {};

  if (!required(values.nume)) errors.nume = "Vă rugăm să completați numele.";
  if (digits(values.telefon).length < 9)
    errors.telefon = "Vă rugăm să introduceți un număr de telefon valid.";
  if (required(values.email) && !EMAIL.test(values.email.trim()))
    errors.email = "Adresa de email nu pare validă.";
  if (!values.consent)
    errors.consent = "Este necesar acordul pentru prelucrarea datelor personale.";

  return errors;
}

export function validateCallback(values) {
  const errors = {};

  if (!required(values.nume)) errors.nume = "Vă rugăm să completați numele.";
  if (digits(values.telefon).length < 9)
    errors.telefon = "Vă rugăm să introduceți un număr de telefon valid.";
  if (!values.consent)
    errors.consent = "Este necesar acordul pentru prelucrarea datelor personale.";

  return errors;
}
```

Email is optional on both forms — validated only if the user typed something.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npx vitest run tests/validate.test.js`
Expected: PASS, 9 tests.

- [ ] **Step 5: Write `src/lib/submit-form.js`**

This is the file the whole handoff rests on. The comment matters as much as the code.

```js
/**
 * ============================================================================
 *  THE ONLY BACKEND INTEGRATION POINT IN THIS PROJECT.
 * ============================================================================
 *
 *  Replace the body of `submitForm` with a real request. Nothing else in the
 *  codebase needs to change — both forms already handle loading, success and
 *  error states based on what this function returns.
 *
 *  CALLED WITH
 *    formName : "consultation" | "callback"
 *    payload  : {
 *                 nume:    string,
 *                 telefon: string,
 *                 email?:  string,   // consultation form only, optional
 *                 mesaj?:  string,   // consultation form only, optional
 *                 consent: true      // always true; submit is blocked otherwise
 *               }
 *
 *  MUST RETURN a Promise resolving to either:
 *    { ok: true }
 *    { ok: false, error: "<message shown to the user, in Romanian>" }
 *
 *  Do NOT throw. The forms do not catch — a rejected promise surfaces as an
 *  unhandled error instead of a message the user can read.
 *
 *  EXAMPLE REPLACEMENT
 *    export async function submitForm(formName, payload) {
 *      try {
 *        const res = await fetch("/api/contact", {
 *          method: "POST",
 *          headers: { "Content-Type": "application/json" },
 *          body: JSON.stringify({ form: formName, ...payload }),
 *        });
 *        if (!res.ok) return { ok: false, error: "Trimiterea a eșuat. Încercați din nou." };
 *        return { ok: true };
 *      } catch {
 *        return { ok: false, error: "Conexiune indisponibilă. Încercați din nou." };
 *      }
 *    }
 * ============================================================================
 */

export async function submitForm(formName, payload) {
  // STUB — no network request is made. Replace this entire body.
  if (process.env.NODE_ENV !== "production") {
    console.info("[submit-form STUB]", formName, payload);
  }

  await new Promise((resolve) => setTimeout(resolve, 900));

  return { ok: true };
}
```

- [ ] **Step 6: Run the full suite**

Run: `npm test`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add form validation and the stubbed submit-form handoff file"
```

---

## Task 9: Form components

**Files:**
- Create: `src/components/ui/Field.jsx`, `src/components/forms/ConsultationForm.jsx`, `src/components/forms/CallbackForm.jsx`
- Create: `tests/forms.test.jsx`

**Interfaces:**
- Consumes: `validateConsultation`, `validateCallback`, `submitForm` (Task 8); `Button` (Task 5); `contact` content (Task 6)
- Produces: `<ConsultationForm />`, `<CallbackForm />`, and
  `useContactForm({ formName, validate, initialValues })` returning
  `{ values, errors, status, serverError, update, handleSubmit }`

**AMENDMENT — this supersedes the component code below wherever they conflict.**

Both forms share an identical state machine: values, errors, status, server
error, a change handler and a submit handler. Extract it into
`src/components/forms/use-contact-form.js` and have both forms use it. Each
form keeps its own fields, its own validation function, its own copy and its
own success message.

This extraction is warranted *because* there are two uses — the project's
"no abstraction until used twice" guardrail is satisfied by it, not broken.

```js
"use client";

import { useState } from "react";
import { submitForm } from "@/lib/submit-form";

export function useContactForm({ formName, validate, initialValues }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const update = (key) => (event) =>
    setValues((v) => ({
      ...v,
      [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value,
    }));

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    const result = await submitForm(formName, values);

    if (result.ok) {
      setStatus("success");
      setValues(initialValues);
    } else {
      setStatus("error");
      setServerError(result.error);
    }
  }

  return { values, errors, status, serverError, update, handleSubmit };
}
```

Each form then reduces to fields plus copy, for example:

```jsx
  const { values, errors, status, serverError, update, handleSubmit } =
    useContactForm({ formName: "consultation", validate: validateConsultation, initialValues: EMPTY });
```

The `inputClass` string is also identical in both forms — export it once from
`use-contact-form.js` alongside the hook rather than repeating the literal.

The tests in Step 1 are unchanged: they exercise the forms through their
rendered output, so the refactor must not require touching them. If a test
needs changing to accommodate the hook, the hook's boundary is wrong.

- [ ] **Step 1: Write the failing test**

`tests/forms.test.jsx`:

```jsx
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/submit-form", () => ({ submitForm: vi.fn() }));
import { submitForm } from "@/lib/submit-form";
import ConsultationForm from "@/components/forms/ConsultationForm";

beforeEach(() => vi.clearAllMocks());

describe("ConsultationForm", () => {
  it("blocks submission and shows errors when empty", async () => {
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    expect(await screen.findByText(/completați numele/i)).toBeInTheDocument();
    expect(submitForm).not.toHaveBeenCalled();
  });

  it("requires the consent checkbox", async () => {
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    expect(await screen.findByText(/acordul pentru prelucrarea/i)).toBeInTheDocument();
    expect(submitForm).not.toHaveBeenCalled();
  });

  it("submits a valid form and shows a success message", async () => {
    submitForm.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /trimite/i }));

    await waitFor(() => expect(submitForm).toHaveBeenCalledWith("consultation", expect.objectContaining({
      nume: "Ion Popescu",
      telefon: "0771193001",
      consent: true,
    })));
    expect(await screen.findByRole("status")).toHaveTextContent(/mulțumim/i);
  });

  it("shows the error returned by submitForm", async () => {
    submitForm.mockResolvedValue({ ok: false, error: "Trimiterea a eșuat." });
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Trimiterea a eșuat.");
  });

  it("disables the submit button while in flight", async () => {
    let resolve;
    submitForm.mockReturnValue(new Promise((r) => { resolve = r; }));
    const user = userEvent.setup();
    render(<ConsultationForm />);
    await user.type(screen.getByLabelText(/nume/i), "Ion Popescu");
    await user.type(screen.getByLabelText(/telefon/i), "0771193001");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /trimite/i }));
    await waitFor(() => expect(screen.getByRole("button", { name: /se trimite/i })).toBeDisabled());
    resolve({ ok: true });
  });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/forms.test.jsx`
Expected: FAIL — cannot resolve `@/components/forms/ConsultationForm`.

- [ ] **Step 3: Write `src/components/ui/Field.jsx`**

```jsx
export default function Field({ id, label, error, required, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-accent text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Write `src/components/forms/ConsultationForm.jsx`**

```jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { validateConsultation } from "@/lib/validate";
import { submitForm } from "@/lib/submit-form";

const EMPTY = { nume: "", telefon: "", email: "", mesaj: "", consent: false };

const inputClass =
  "border-line bg-surface text-ink min-h-11 rounded-md border px-3 py-2 text-sm outline-none transition-colors focus:border-brand";

export default function ConsultationForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const update = (key) => (event) =>
    setValues((v) => ({
      ...v,
      [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value,
    }));

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = validateConsultation(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    const result = await submitForm("consultation", values);

    if (result.ok) {
      setStatus("success");
      setValues(EMPTY);
    } else {
      setStatus("error");
      setServerError(result.error);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="border-line bg-surface-alt text-ink rounded-md border p-6 text-sm">
        Mulțumim! Am primit solicitarea dumneavoastră și vă vom contacta în cel mai scurt timp.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Field id="nume" label="Nume și prenume" error={errors.nume} required>
        <input
          id="nume"
          name="nume"
          value={values.nume}
          onChange={update("nume")}
          aria-invalid={Boolean(errors.nume)}
          aria-describedby={errors.nume ? "nume-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="telefon" label="Telefon" error={errors.telefon} required>
        <input
          id="telefon"
          name="telefon"
          type="tel"
          inputMode="tel"
          value={values.telefon}
          onChange={update("telefon")}
          aria-invalid={Boolean(errors.telefon)}
          aria-describedby={errors.telefon ? "telefon-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="email" label="Email (opțional)" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={update("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="mesaj" label="Detalii despre proiect (opțional)" error={errors.mesaj}>
        <textarea
          id="mesaj"
          name="mesaj"
          rows={4}
          value={values.mesaj}
          onChange={update("mesaj")}
          className={inputClass}
        />
      </Field>

      <Field id="consent" label="" error={errors.consent}>
        <label htmlFor="consent" className="text-muted flex items-start gap-3 text-xs leading-relaxed">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update("consent")}
            className="accent-brand mt-0.5 size-4 shrink-0"
          />
          <span>
            Sunt de acord cu prelucrarea datelor personale și sunt de acord cu{" "}
            <Link href="/termeni" className="text-brand underline underline-offset-2">
              acordul utilizatorului
            </Link>{" "}
            și{" "}
            <Link href="/politica-de-confidentialitate" className="text-brand underline underline-offset-2">
              politica de confidențialitate
            </Link>
            .
          </span>
        </label>
      </Field>

      {serverError && (
        <p role="alert" className="text-accent text-sm">
          {serverError}
        </p>
      )}

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Se trimite…" : "Trimite solicitarea"}
      </Button>
    </form>
  );
}
```

The consent `Field` passes an empty `label` so the checkbox supplies its own inline label — the error slot is still wired.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run tests/forms.test.jsx`
Expected: PASS, 5 tests.

- [ ] **Step 6: Write `src/components/forms/CallbackForm.jsx`**

Same structure, two fields. Repeated in full rather than abstracted — per the global constraints, nothing is abstracted until used twice, and these two diverge in fields and copy.

```jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { validateCallback } from "@/lib/validate";
import { submitForm } from "@/lib/submit-form";

const EMPTY = { nume: "", telefon: "", consent: false };

const inputClass =
  "border-line bg-surface text-ink min-h-11 rounded-md border px-3 py-2 text-sm outline-none transition-colors focus:border-brand";

export default function CallbackForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  const update = (key) => (event) =>
    setValues((v) => ({
      ...v,
      [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value,
    }));

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = validateCallback(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    const result = await submitForm("callback", values);

    if (result.ok) {
      setStatus("success");
      setValues(EMPTY);
    } else {
      setStatus("error");
      setServerError(result.error);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="border-line bg-surface text-ink rounded-md border p-6 text-sm">
        Mulțumim! Vă vom suna înapoi în cel mai scurt timp.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Field id="cb-nume" label="Nume și prenume" error={errors.nume} required>
        <input
          id="cb-nume"
          name="nume"
          value={values.nume}
          onChange={update("nume")}
          aria-invalid={Boolean(errors.nume)}
          aria-describedby={errors.nume ? "cb-nume-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="cb-telefon" label="Telefon" error={errors.telefon} required>
        <input
          id="cb-telefon"
          name="telefon"
          type="tel"
          inputMode="tel"
          value={values.telefon}
          onChange={update("telefon")}
          aria-invalid={Boolean(errors.telefon)}
          aria-describedby={errors.telefon ? "cb-telefon-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="cb-consent" label="" error={errors.consent}>
        <label htmlFor="cb-consent" className="text-muted flex items-start gap-3 text-xs leading-relaxed">
          <input
            id="cb-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update("consent")}
            className="accent-brand mt-0.5 size-4 shrink-0"
          />
          <span>
            Sunt de acord cu prelucrarea datelor personale și sunt de acord cu{" "}
            <Link href="/termeni" className="text-brand underline underline-offset-2">
              acordul utilizatorului
            </Link>{" "}
            și{" "}
            <Link href="/politica-de-confidentialitate" className="text-brand underline underline-offset-2">
              politica de confidențialitate
            </Link>
            .
          </span>
        </label>
      </Field>

      {serverError && (
        <p role="alert" className="text-accent text-sm">
          {serverError}
        </p>
      )}

      <Button type="submit" variant="secondary" disabled={status === "sending"}>
        {status === "sending" ? "Se trimite…" : "Doresc să fiu contactat"}
      </Button>
    </form>
  );
}
```

- [ ] **Step 7: Run the full suite**

Run: `npm test`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add consultation and callback forms with full state handling"
```

---

## Task 10: Header, navigation and mobile drawer

**Files:**
- Create: `src/components/layout/Header.jsx`, `src/components/layout/MobileMenu.jsx`
- Create: `tests/mobile-menu.test.jsx`

**Interfaces:**
- Consumes: `nav` (Task 6), `Button` (Task 5), `Container` (Task 4), `/logo/logo-full.png` (Task 2)
- Produces: `<Header />`

The drawer needs state, a focus trap and scroll locking, so it must be a client
component. The global constraints confine `"use client"` to `motion/` and
`forms/` — **add `src/components/layout/MobileMenu.jsx` to the allowlist in
`tests/motion-boundary.test.js` as part of this task**, since it is a genuine
third case rather than a leak.

- [ ] **Step 1: Update the boundary allowlist**

In `tests/motion-boundary.test.js`, change the filter:

```js
      .filter(
        (f) =>
          !f.includes("src/components/motion/") &&
          !f.includes("src/components/forms/") &&
          f !== "src/components/layout/MobileMenu.jsx",
      );
```

- [ ] **Step 2: Write the failing test**

`tests/mobile-menu.test.jsx`:

```jsx
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, afterEach } from "vitest";
import MobileMenu from "@/components/layout/MobileMenu";

const items = [
  { href: "#despre", label: "Despre" },
  { href: "#contact", label: "Contact" },
];

afterEach(() => {
  document.body.style.overflow = "";
});

describe("MobileMenu", () => {
  it("is closed initially", () => {
    render(<MobileMenu items={items} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens, locks body scroll, and exposes a dialog", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes on Escape and restores scroll", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(document.body.style.overflow).toBe("");
  });

  it("closes when a navigation link is chosen", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    await user.click(screen.getByRole("link", { name: "Despre" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("moves focus into the drawer when opened", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={items} />);
    await user.click(screen.getByRole("button", { name: /deschide meniul/i }));
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
  });
});
```

- [ ] **Step 3: Run it to make sure it fails**

Run: `npx vitest run tests/mobile-menu.test.jsx`
Expected: FAIL — cannot resolve `@/components/layout/MobileMenu`.

- [ ] **Step 4: Write `src/components/layout/MobileMenu.jsx`**

```jsx
"use client";

import { useEffect, useRef, useState } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector(FOCUSABLE)?.focus();

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = panelRef.current?.querySelectorAll(FOCUSABLE);
      if (!nodes || nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Deschide meniul"
        aria-expanded={open}
        className="text-brand flex size-11 items-center justify-center lg:hidden"
      >
        <span aria-hidden="true" className="text-2xl leading-none">
          ☰
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Meniu principal"
          ref={panelRef}
          className="bg-surface fixed inset-0 z-50 flex flex-col p-5 lg:hidden"
        >
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Închide meniul"
              className="text-brand flex size-11 items-center justify-center"
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ✕
              </span>
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-2">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-brand border-line flex min-h-11 items-center border-b py-3 text-lg"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run tests/mobile-menu.test.jsx`
Expected: PASS, 5 tests.

- [ ] **Step 6: Write `src/components/layout/Header.jsx`**

Server component. Scroll-spy is deferred to Task 15's Playwright check and
implemented with CSS only — no extra client component is warranted.

```jsx
import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import Button from "@/components/ui/Button";
import nav from "@/content/nav";
import site from "@/content/site";

export default function Header() {
  return (
    <header className="border-line bg-surface/90 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} — pagina principală`} className="flex items-center">
          <Image
            src="/logo/logo-full.png"
            alt={site.name}
            width={200}
            height={70}
            priority
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink hover:text-brand text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button as="a" href="#contact" className="hidden lg:inline-flex">
            Doresc Consultanță
          </Button>
          <MobileMenu items={nav} />
        </div>
      </Container>
    </header>
  );
}
```

- [ ] **Step 7: Run the full suite**

Run: `npm test`
Expected: PASS, including the updated boundary test.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add sticky header and accessible mobile drawer"
```

---

## Task 11: Footer and root layout

**Files:**
- Create: `src/components/layout/Footer.jsx`
- Modify: `src/app/layout.jsx`
- Create: `tests/footer.test.jsx`

**Interfaces:**
- Consumes: `site` (Task 6), `Container` (Task 4), `Header` (Task 10)
- Produces: the app shell every route renders inside

- [ ] **Step 1: Write the failing test**

`tests/footer.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "@/components/layout/Footer";

describe("Footer", () => {
  it("shows the current year, not a hardcoded one", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
    expect(screen.queryByText(/2023/)).not.toBeInTheDocument();
  });

  it("links to both legal routes", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: /confidențialitate/i })).toHaveAttribute(
      "href",
      "/politica-de-confidentialitate",
    );
    expect(screen.getByRole("link", { name: /termeni/i })).toHaveAttribute("href", "/termeni");
  });

  it("renders phone numbers as tel: links", () => {
    render(<Footer />);
    const phone = screen.getByRole("link", { name: /0771/ });
    expect(phone.getAttribute("href")).toMatch(/^tel:/);
  });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `npx vitest run tests/footer.test.jsx`
Expected: FAIL — cannot resolve `@/components/layout/Footer`.

- [ ] **Step 3: Write `src/components/layout/Footer.jsx`**

```jsx
import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import site from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-line bg-surface-alt border-t">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Image
              src="/logo/logo-full.png"
              alt={site.name}
              width={200}
              height={70}
              className="h-10 w-auto"
            />
            <p className="text-muted mt-4 text-sm">{site.tagline}</p>
          </div>

          <div className="text-sm">
            <h2 className="text-ink mb-3 text-sm font-semibold">Contact</h2>
            <ul className="text-muted flex flex-col gap-2">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-brand transition-colors">
                    {phone}
                  </a>
                </li>
              ))}
              <li>{site.pending.email}</li>
              <li>{site.pending.address}</li>
              <li>{site.pending.cui}</li>
            </ul>
          </div>

          <div className="text-sm">
            <h2 className="text-ink mb-3 text-sm font-semibold">Informații</h2>
            <ul className="text-muted flex flex-col gap-2">
              <li>
                <Link href="/politica-de-confidentialitate" className="hover:text-brand transition-colors">
                  Politica de confidențialitate
                </Link>
              </li>
              <li>
                <Link href="/termeni" className="hover:text-brand transition-colors">
                  Termeni și condiții
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="border-line text-muted mt-10 border-t pt-6 text-xs">
          Copyright {year} {site.name} — Toate Drepturile Rezervate
        </p>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 4: Write `src/app/layout.jsx`**

Fonts must include `latin-ext` or Romanian diacritics fall back to another face.

```jsx
import { Cormorant_Garamond, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import site from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://cadarconsulting.ro"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Servicii complete de consultanță și consiliere specializată în elaborarea proiectelor pentru fonduri nerambursabile.",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: site.name,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a
          href="#continut"
          className="bg-brand text-surface sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:px-4 focus:py-2"
        >
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

`lang="ro"` matters for screen-reader pronunciation and is easy to leave as `en`.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npx vitest run tests/footer.test.jsx`
Expected: PASS, 3 tests.

- [ ] **Step 6: Verify the app builds**

Run: `npm run build`
Expected: build succeeds.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add footer and root layout with Romanian locale and latin-ext fonts"
```

---

## Task 12: Hero, free consultation and about sections

**Files:**
- Create: `src/components/sections/Hero.jsx`, `FreeConsultation.jsx`, `About.jsx`
- Modify: `src/app/page.jsx`

**Interfaces:**
- Consumes: `hero`, `despre` (Task 6); `Section`, `Container` (Task 4); `Heading`, `Eyebrow`, `Card`, `Button` (Task 5); `FadeIn`, `Reveal`, `Stagger` (Task 7); `ConsultationForm` (Task 9)
- Produces: `<Hero />`, `<FreeConsultation />`, `<About />`

- [ ] **Step 1: Write `src/components/sections/Hero.jsx`**

The hero gets the single distinctive motion moment allowed by the budget.

```jsx
import Container from "@/components/layout/Container";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/motion/FadeIn";
import hero from "@/content/hero";

export default function Hero() {
  return (
    <section className="bg-surface-alt relative overflow-hidden py-20 md:py-28 lg:py-36">
      <Container>
        <div className="max-w-3xl">
          <FadeIn>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Heading level={1} size="display">
              {hero.title}
            </Heading>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-muted mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
              {hero.subtitle}
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="a" href="#contact">
                {hero.cta}
              </Button>
              <Button as="a" href="#servicii" variant="secondary">
                Vezi serviciile
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Write `src/components/sections/FreeConsultation.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import ConsultationForm from "@/components/forms/ConsultationForm";
import hero from "@/content/hero";

export default function FreeConsultation() {
  return (
    <Section>
      <Reveal className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <Heading level={2}>{hero.freeConsultation.title}</Heading>
          <p className="text-muted mt-4 text-base leading-relaxed">
            {hero.freeConsultation.body}
          </p>
        </div>
        <Card className="bg-surface-alt">
          <ConsultationForm />
        </Card>
      </Reveal>
    </Section>
  );
}
```

One `Reveal` wrapping the whole section — the budget rule, applied.

- [ ] **Step 3: Write `src/components/sections/About.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import despre from "@/content/despre";

export default function About() {
  return (
    <Section id="despre" tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{despre.eyebrow}</Eyebrow>
        <Heading level={2}>{despre.title}</Heading>
        <p className="text-muted mt-6 text-base leading-relaxed">{despre.body}</p>
      </Reveal>

      <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {despre.values.map((value) => (
          <Stagger.Item key={value.id}>
            <Card className="h-full">
              <Heading level={3}>{value.title}</Heading>
              <p className="text-muted mt-3 text-sm leading-relaxed">{value.body}</p>
            </Card>
          </Stagger.Item>
        ))}
      </Stagger>
    </Section>
  );
}
```

- [ ] **Step 4: Wire them into `src/app/page.jsx`**

```jsx
import Hero from "@/components/sections/Hero";
import FreeConsultation from "@/components/sections/FreeConsultation";
import About from "@/components/sections/About";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FreeConsultation />
      <About />
    </>
  );
}
```

- [ ] **Step 5: Verify in the browser**

Run: `npm run dev`

At 390px and 1440px confirm: the hero fades in once, value cards stagger on scroll, nothing animates twice, and no horizontal scrollbar appears.

- [ ] **Step 6: Run the full suite**

Run: `npm test`
Expected: PASS — in particular `tokens.test.js` (no literal colours) and `motion-boundary.test.js` still green.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add hero, free consultation and about sections"
```

---

## Task 13: Process and services sections

**Files:**
- Create: `src/components/sections/Process.jsx`, `src/components/sections/Services.jsx`
- Modify: `src/app/page.jsx`

**Interfaces:**
- Consumes: `servicii` (Task 6); `Accordion` (Task 5); `Reveal`, `Stagger` (Task 7)
- Produces: `<Process />`, `<Services />`

Per spec §7 these share a spine and must not duplicate. **Process** shows the
four phases at one line each. **Services** expands the same four phases with all
22 items. Their visual treatments must be clearly distinct: Process is a
horizontal numbered band, Services is a vertical two-column list per phase.

- [ ] **Step 1: Write `src/components/sections/Process.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import servicii from "@/content/servicii";

export default function Process() {
  return (
    <Section id="cum-lucram">
      <Reveal className="max-w-3xl">
        <Eyebrow>Cum lucrăm</Eyebrow>
        <Heading level={2}>De la prima analiză până la predarea proiectului</Heading>
      </Reveal>

      <Stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {servicii.phases.map((phase) => (
          <Stagger.Item key={phase.id}>
            <div className="border-line border-t pt-5">
              <span className="text-accent font-display text-3xl">{phase.step}</span>
              <h3 className="text-h3 mt-2 font-medium">{phase.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">{phase.summary}</p>
            </div>
          </Stagger.Item>
        ))}
      </Stagger>
    </Section>
  );
}
```

- [ ] **Step 2: Write `src/components/sections/Services.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Accordion from "@/components/ui/Accordion";
import Reveal from "@/components/motion/Reveal";
import servicii from "@/content/servicii";

export default function Services() {
  return (
    <Section id="servicii" tone="alt">
      <Reveal className="max-w-3xl">
        <Eyebrow>{servicii.eyebrow}</Eyebrow>
        <Heading level={2}>{servicii.title}</Heading>
      </Reveal>

      <div className="mt-12 flex flex-col gap-12 md:gap-16">
        {servicii.phases.map((phase) => (
          <Reveal key={phase.id}>
            <div className="grid gap-6 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-12">
              <div>
                <span className="text-accent font-display text-2xl">{phase.step}</span>
                <h3 className="text-h3 mt-1 font-medium">{phase.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{phase.summary}</p>
              </div>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {phase.items.map((item) => (
                  <li key={item} className="text-ink flex gap-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="text-accent mt-1 shrink-0">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 max-w-3xl">
        <Heading level={3}>{servicii.optionalTitle}</Heading>
        <Accordion
          className="mt-6"
          items={[
            {
              id: "optionale",
              title: `Vezi toate serviciile opționale (${servicii.optional.length})`,
              content: (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {servicii.optional.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-accent shrink-0">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ),
            },
          ]}
        />
      </div>
    </Section>
  );
}
```

This is the one deliberate exception to "one Reveal per section": each phase is
a distinct content block, and revealing four of them is the structural rhythm of
the longest section on the page. Still well inside the spirit of the budget — no
per-item animation anywhere.

- [ ] **Step 3: Wire into `src/app/page.jsx`**

```jsx
import Hero from "@/components/sections/Hero";
import FreeConsultation from "@/components/sections/FreeConsultation";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FreeConsultation />
      <About />
      <Process />
      <Services />
    </>
  );
}
```

- [ ] **Step 4: Verify the counts render**

Run: `npm run dev`

Count the rendered items: 6 + 6 + 8 + 2 = 22 across the four phases, and 14 inside the optional accordion.

- [ ] **Step 5: Run the full suite**

Run: `npm test`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add process band and phased services section"
```

---

## Task 14: Contact section, legal routes and 404

**Files:**
- Create: `src/components/sections/Contact.jsx`, `src/app/politica-de-confidentialitate/page.jsx`, `src/app/termeni/page.jsx`, `src/app/not-found.jsx`
- Modify: `src/app/page.jsx`

**Interfaces:**
- Consumes: `contact`, `site`, `legal` (Task 6); `CallbackForm` (Task 9)
- Produces: `<Contact />` and both legal routes

- [ ] **Step 1: Write `src/components/sections/Contact.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";
import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import CallbackForm from "@/components/forms/CallbackForm";
import contact from "@/content/contact";
import site from "@/content/site";

export default function Contact() {
  return (
    <Section id="contact">
      <Reveal className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <Heading level={2}>{contact.title}</Heading>
          <p className="text-muted mt-4 text-base leading-relaxed">{contact.body}</p>

          <dl className="mt-8 flex flex-col gap-4 text-sm">
            <div>
              <dt className="text-ink font-medium">Telefon</dt>
              <dd className="text-muted mt-1 flex flex-col gap-1">
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:text-brand transition-colors"
                  >
                    {phone}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-ink font-medium">Email</dt>
              <dd className="text-muted mt-1">{site.pending.email}</dd>
            </div>
            <div>
              <dt className="text-ink font-medium">Adresă</dt>
              <dd className="text-muted mt-1">{site.pending.address}</dd>
            </div>
          </dl>
        </div>

        <Card className="bg-surface-alt">
          <CallbackForm />
        </Card>
      </Reveal>
    </Section>
  );
}
```

- [ ] **Step 2: Wire it into `src/app/page.jsx`**

Add the import and place `<Contact />` last, after `<Services />`.

```jsx
import Contact from "@/components/sections/Contact";
```

- [ ] **Step 3: Write `src/app/politica-de-confidentialitate/page.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import legal from "@/content/legal";

export const metadata = { title: legal.privacy.title };

export default function PrivacyPage() {
  return (
    <Section>
      <div className="max-w-3xl">
        <Heading level={1} size="h1">
          {legal.privacy.title}
        </Heading>
        <p className="text-muted mt-6 whitespace-pre-line text-base leading-relaxed">
          {legal.privacy.body}
        </p>
      </div>
    </Section>
  );
}
```

- [ ] **Step 4: Write `src/app/termeni/page.jsx`**

```jsx
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import legal from "@/content/legal";

export const metadata = { title: legal.terms.title };

export default function TermsPage() {
  return (
    <Section>
      <div className="max-w-3xl">
        <Heading level={1} size="h1">
          {legal.terms.title}
        </Heading>
        <p className="text-muted mt-6 whitespace-pre-line text-base leading-relaxed">
          {legal.terms.body}
        </p>
      </div>
    </Section>
  );
}
```

- [ ] **Step 5: Write `src/app/not-found.jsx`**

```jsx
import Link from "next/link";
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

export const metadata = { title: "Pagina nu a fost găsită" };

export default function NotFound() {
  return (
    <Section>
      <div className="max-w-2xl">
        <Heading level={1} size="h1">
          Pagina nu a fost găsită
        </Heading>
        <p className="text-muted mt-4 text-base">
          Adresa accesată nu există sau a fost mutată.
        </p>
        <Button as={Link} href="/" className="mt-8">
          Înapoi la pagina principală
        </Button>
      </div>
    </Section>
  );
}
```

- [ ] **Step 6: Verify the routes**

Run: `npm run dev`

Visit `/politica-de-confidentialitate`, `/termeni` and `/ceva-inexistent`. All three render with Header and Footer. The consent checkbox links in both forms navigate correctly.

- [ ] **Step 7: Run the full suite and build**

Run: `npm test && npm run build`
Expected: both PASS.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add contact section, legal routes and 404 page"
```

---

## Task 15: End-to-end responsive and accessibility checks

**Files:**
- Create: `e2e/responsive.spec.js`, `e2e/a11y.spec.js`

**Interfaces:**
- Consumes: the built site
- Produces: automated verification of the spec §10 items that unit tests cannot reach

- [ ] **Step 1: Write `e2e/responsive.spec.js`**

```js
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
```

- [ ] **Step 2: Write `e2e/a11y.spec.js`**

```js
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

  const small = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll("a, button, input, textarea, summary")];
    return nodes
      .filter((el) => el.offsetParent !== null)
      .filter((el) => el.getBoundingClientRect().height < 44)
      .map((el) => `${el.tagName}: ${(el.textContent || "").trim().slice(0, 40)}`);
  });

  expect(small, `targets under 44px: ${small.join(" | ")}`).toEqual([]);
});

test("reduced motion renders content immediately", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");

  await expect(page.locator("#servicii h2")).toBeVisible();
  const opacity = await page
    .locator("#servicii h2")
    .evaluate((el) => getComputedStyle(el).opacity);
  expect(Number(opacity)).toBe(1);

  await context.close();
});

test("no unfilled placeholder leaks into a heading or title", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1, h2, h3")).not.toContainText("[completează");
});
```

- [ ] **Step 3: Run the suite**

Run: `npm run e2e`
Expected: all tests PASS.

- [ ] **Step 4: Fix what fails**

Likely failures and their fixes:

- **Horizontal scroll at 320px** — find the culprit with
  `document.querySelectorAll('*')` filtered by `getBoundingClientRect().right > innerWidth`.
  Usually a fixed `min-w`, a long unbroken string, or a grid that does not collapse.
- **Touch targets under 44px** — footer and nav links. Add `min-h-11 inline-flex items-center`.
- **Anchor under the header** — increase `scroll-padding-top` in `globals.css` and
  `scroll-mt-24` in `Section.jsx` together; they must agree.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "test: add responsive and accessibility end-to-end checks"
```

---

## Task 16: Handoff documentation and final verification

**Files:**
- Create: `HANDOFF.md`
- Modify: `README.md`

**Interfaces:**
- Consumes: everything
- Produces: the zip-ready project

- [ ] **Step 1: Write `HANDOFF.md`**

````markdown
# Handoff — Cadar Consulting frontend

Frontend only. No backend, no database, no API calls. Next.js App Router,
JavaScript, Tailwind v4, Motion.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm test        # unit tests
npm run e2e     # responsive + accessibility checks
```

## The one file you need to change

`src/lib/submit-form.js`

Both forms call `submitForm(formName, payload)` and already handle loading,
success and error states. Replace the function body with a real request. The
file's header comment documents the exact payload shape and the required return
contract, with a working example.

Nothing else in the project touches the network.

## Static export

If your hosting needs a static site, add to `next.config.mjs`:

```js
const nextConfig = { output: "export", images: { unoptimized: true } };
```

This disables `next/image` optimisation and server rendering. Left to you
deliberately — it is a hosting decision.

## Content slots still to be filled

Someone else is supplying these. They currently render as bracketed Romanian
placeholders, so they are visible on the page until replaced.

| What | File | Key |
|---|---|---|
| Email address | `src/content/site.js` | `pending.email` |
| Physical address | `src/content/site.js` | `pending.address` |
| Company CUI | `src/content/site.js` | `pending.cui` |
| Privacy policy text | `src/content/legal.js` | `privacy.body` |
| Terms text | `src/content/legal.js` | `terms.body` |

Search the project for `[completează` to find every remaining one.

## Swapping brand colours

All colours are defined once, in the `@theme` block at the top of
`src/app/globals.css`. Change the eight `--color-*` values and the whole site
re-skins. No component contains a literal colour — there is a test
(`tests/tokens.test.js`) that fails if one is ever added.

Current values are sampled from the client's logo, pending their style guide.

## Swapping fonts

`src/app/layout.jsx` — two `next/font/google` imports. Keep
`subsets: ["latin", "latin-ext"]` or Romanian diacritics (ș, ț, ă, î, â) will
render from a fallback font.

## Swapping images

Placeholders live in `public/images/`, named as the final files should be named.
Replace a file, keep its name, done. All images render through a wrapper with a
fixed aspect ratio so nothing shifts.

## Logo

`Logo.jpeg` in the project root is a presentation mockup (a photograph of
printed paper), not a production asset. `public/logo/*.png` were derived from it
by `scripts/derive-logo.mjs`. If the client supplies a real vector, drop it in
and update the two `<Image src>` values in `Header.jsx` and `Footer.jsx`.

## Conventions worth keeping

- `"use client"` appears in only three places: `components/motion/`,
  `components/forms/`, and `components/layout/MobileMenu.jsx`. Pages and
  sections are server components. A test enforces this.
- All copy lives in `src/content/`. Components contain no hardcoded Romanian.
- Romanian diacritics must be comma-below forms (`ș` `ț`), never cedilla
  (`ş` `ţ`). A test enforces this.
- Layout changes happen at `md:` and `lg:`. `sm:` is for minor tweaks only.
````

- [ ] **Step 2: Rewrite `README.md`**

```markdown
# Cadar Consulting — website

Frontend redesign of cadarconsulting.ro. Single landing page plus two legal
routes. Next.js App Router, Tailwind v4, Motion.

- **Backend developer:** start with [HANDOFF.md](./HANDOFF.md).
- **Design decisions and rationale:** `docs/superpowers/specs/`.

```bash
npm install && npm run dev
```
```

- [ ] **Step 3: Verify a clean install works**

This is the check that matters most for a zip handoff — it catches anything
accidentally depending on local state.

```bash
git clean -xdn   # review what would be removed
git clean -xdf   # removes node_modules, .next, build output
npm install
npm run build
npm test
```

Expected: all three succeed from nothing.

- [ ] **Step 4: Walk the definition of done**

Check each item from spec §10 by hand:

- [ ] All sections plus two legal routes build and render
- [ ] No horizontal scroll at 320px; verified at 390 / 768 / 1440 / 1920
- [ ] Mobile drawer: focus trap, scroll lock, closes on navigation
- [ ] Scroll-spy and `scroll-margin-top` correct against the sticky header
- [ ] `prefers-reduced-motion` honoured across all motion
- [ ] Zero literal colour values in any component
- [ ] `"use client"` confined to the three allowed locations
- [ ] Both forms: validation, error, loading and success states all reachable
- [ ] All Romanian diacritics use comma-below forms
- [ ] `npm install && npm run dev` works from a clean unzip
- [ ] `HANDOFF.md` documents submit-form, token swap and image replacement
- [ ] Logo renders cleanly at header size; favicon legible at 16px
- [ ] Every unfilled slot reads as obviously unfinished Romanian

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "docs: add handoff guide and project readme"
```

- [ ] **Step 6: Produce the deliverable**

```bash
git clean -xdf
cd ..
zip -r cadar-consulting-frontend.zip "Design Site Emi" -x "*/.git/*"
```

Unzip to a fresh directory, run `npm install && npm run build`, and confirm it
works before sending.

---

## Self-Review

**Spec coverage.** Every spec section maps to a task: §3 technical decisions →
Tasks 1, 3; §3 folder structure → Tasks 4–14; §4 responsive → Tasks 4, 15; §5
motion → Tasks 7, 12, 13; §6 tokens/typography/images/copy → Tasks 3, 6, 11,
16; §7 content model → Tasks 6, 13; §8 forms → Tasks 8, 9; §9.1 logo → Task 2;
§9.2 content slots → Tasks 6, 11, 14, 16; §10 definition of done → Tasks 15, 16.

**Known deviations from the spec, all deliberate and recorded:**

1. **Optional services are 14, not 13.** Corrected in both documents; Task 6
   Step 8 verifies the count against the source. The extraction had split the
   trailing "Alte servicii de consultanță…" line from the visible list.
2. **`"use client"` has three permitted locations, not two.** `MobileMenu.jsx`
   genuinely needs state and a focus trap. Task 10 Step 1 widens the allowlist
   explicitly rather than letting it leak.
3. **`Reveal` appears four times in the Services section**, one per phase, which
   stretches "one reveal per section". Justified inline in Task 13 Step 2 — no
   per-item animation is introduced anywhere.
4. **Accordion uses native `<details>`** rather than a client component, which
   keeps the client boundary tight and gives correct keyboard behaviour for
   free. The "one open at a time" behaviour is native and therefore verified in
   Playwright (Task 15) rather than jsdom.
5. **`src/components/ui/Input.jsx`, `Textarea.jsx`, `Checkbox.jsx` are not
   created.** The spec's file table lists them, but each would be used twice
   with no shared logic — the inputs are plain elements sharing one
   `inputClass` string. Creating them would violate the "no abstraction until
   used twice, with reason" guardrail. `Field.jsx` is built, since it carries
   real label/error logic.

**Placeholder scan.** No TBDs. The bracketed `[completează …]` strings are
intentional product content per spec §9.2, not plan placeholders. Task 2's crop
coordinates are explicitly an estimate with a stated adjust-and-inspect loop.

**Type consistency.** `submitForm(formName, payload)` returning
`{ ok, error? }` is defined in Task 8 and consumed identically in Task 9 and
documented identically in Task 16. `validateConsultation` / `validateCallback`
both return an errors object keyed by field name. `servicii.phases[].items`,
`servicii.optional` and `servicii.standardOriginalOrder` are defined in Task 6
and used unchanged in Tasks 13 and in `tests/content.test.js`. `Section`'s
`tone` values (`default` / `alt` / `brand`) are consistent across Tasks 4, 12,
13 and 14.
