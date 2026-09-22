# Handoff — Cadar Consulting frontend

Frontend only. No backend, no database, no API calls anywhere in this
codebase. Next.js App Router, JavaScript (no TypeScript), Tailwind v4, Motion.

Read this whole document before touching anything. It is the only thing you
get with this zip.

## 1. STOP — read this before you ship

`src/lib/submit-form.js` is a **stub**. It returns `{ ok: true }`
unconditionally, without making any network request.

**If you ship this file unmodified, both forms on the site will show the
user a Romanian "thank you" message on every submission, and no data ever
goes anywhere. The client silently loses every single lead. There is no
error, no log line visible to the client, nothing — the UI looks exactly
like a working form.**

The stub does fire an ungated `console.warn` on every call, in every
environment, so it is visible in your server/browser console if you look —
but nothing surfaces to the client or the site visitor. Do not rely on
someone noticing the console.

What to do: open `src/lib/submit-form.js` and replace the body of
`submitForm(formName, payload)` with a real request. The file's header
comment has the exact payload shape, the required return contract, and a
working `fetch` example. Both forms already handle loading, success and
error UI states based on what this function returns — you do not need to
touch `ConsultationForm.jsx`, `CallbackForm.jsx`, or `use-contact-form.js`.

Contract, repeated here because it is easy to get wrong:

```js
export async function submitForm(formName, payload) {
  // formName: "consultation" | "callback"
  // MUST return a Promise resolving to:
  //   { ok: true }
  //   { ok: false, error: "<Romanian message shown to the user>" }
  // Do NOT throw — the forms do not catch, so a rejected promise becomes an
  // unhandled error instead of a message the user can read.
}
```

**Payload gotcha:** from the consultation form, `email` and `mesaj` are
**always present** as keys, and are `""` when the user left them blank. From
the callback form, those keys are **absent entirely**. Check truthiness
(`if (payload.email)`), never presence (`'email' in payload`) — a presence
check will incorrectly reject users who correctly left email blank on the
consultation form.

## 2. Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm test        # unit tests (vitest)
npm run e2e     # Playwright: responsive + accessibility checks
```

## 3. `sharp` is a devDependency but Next needs it at runtime for images

`sharp` is listed in `devDependencies`. That's correct for how *we* use it —
it only runs at build time, in `scripts/derive-logo.mjs`, to generate the PNG
logo/favicon assets from `Logo.jpeg`.

**But** the site uses `next/image` (in `Header.jsx` and `Footer.jsx` for the
logo), and Next's built-in image optimizer needs `sharp` **at runtime** in
production, not just at build time. If you deploy with `npm install
--production` or `npm ci --omit=dev`, `sharp` will not be installed and image
optimization will break at runtime.

Pick one:
- Install with dev dependencies included in production (skip `--omit=dev`), or
- Move `sharp` from `devDependencies` to `dependencies` in `package.json`, or
- Add `output: "export"` and `images: { unoptimized: true }` to
  `next.config.mjs` (see §4) — this removes the need for the optimizer
  entirely, at the cost of losing server rendering.

## 4. Static export (only if your host needs it)

If your hosting is static-only (no Node runtime), add to `next.config.mjs`:

```js
const nextConfig = { output: "export", images: { unoptimized: true } };
```

This disables `next/image` optimization and server rendering. Left as your
decision deliberately — it depends on where you deploy.

## 5. Content someone else must still fill in

These render **visibly on the page right now** as bracketed Romanian
placeholders, by design, so nobody mistakes them for real content:

| What | File | Key |
|---|---|---|
| Email address | `src/content/site.js` | `pending.email` |
| Physical address | `src/content/site.js` | `pending.address` |
| Company CUI | `src/content/site.js` | `pending.cui` |
| Privacy policy text | `src/content/legal.js` | `privacy.body` |
| Terms text | `src/content/legal.js` | `terms.body` |

Search the project for `[completează` to find every remaining one.

**Do not replace these with plausible-looking fake values** (a made-up
email, a made-up CUI/CIF, a made-up trade register number like
`J40/1234/2020`). `tests/content.test.js` fails `npm test` if it finds
anything that looks like a real company identifier anywhere in
`src/content/`. This is deliberate — a fabricated CUI or address is worse
than a visible placeholder.

## 6. Swapping brand colours

All colours are defined once, in the `@theme` block at the top of
`src/app/globals.css`:

```
--color-brand, --color-brand-dark, --color-accent, --color-ink,
--color-muted, --color-surface, --color-surface-alt, --color-line
```

Change those eight values and the whole site re-skins. No component
contains a literal colour value (not even `bg-white` / `text-black`) —
`tests/tokens.test.js` fails `npm test` if one is ever added, so `npm run
build` / `npm test` will catch a regression here immediately.

Current values are sampled from the client's logo (`Logo.jpeg`), pending
their real style guide.

## 7. Fonts — keep `latin-ext`

`src/app/layout.jsx` has two `next/font/google` imports (`Cormorant_Garamond`,
`Inter`), both configured with `subsets: ["latin", "latin-ext"]`. Keep both.
If you drop `latin-ext` from either font, Romanian diacritics (`ș ț ă î â`)
silently fall back to a different font mid-word, across the whole site —
there is no error, just visibly broken typography in production.

## 8. Logo and favicon provenance

`Logo.jpeg` in the project root is a **photograph of printed paper** (a
presentation mockup), not a production asset. `public/logo/logo-full.png`
and `public/logo/logo-mark.png` were derived from it by
`scripts/derive-logo.mjs` (chroma-keyed to transparency; see
`public/logo/README.md` for the exact crop/threshold values). `src/app/icon.png`
(the favicon) was generated from `logo-mark.png` — it is the letter **"C"**
only, because the full wordmark was tried first and became an unreadable
smudge at 16px.

If the client supplies a real vector logo:
1. Drop it in (e.g. `public/logo/logo-full.svg`).
2. Update the `<Image src="/logo/logo-full.png">` values in
   `src/components/layout/Header.jsx` and `src/components/layout/Footer.jsx`.
3. Regenerate `src/app/icon.png` from the new mark at favicon size (see
   `public/logo/README.md` for the one-line `sharp` command), or supply your
   own 512×512 source.

There are no other image placeholders in this project — the only images are
the two logo files above; there is no `public/images/` directory.

## 9. Conventions a new dev must not break

- **`"use client"` appears in exactly four places:** `src/components/motion/`,
  `src/components/forms/`, `src/components/layout/MobileMenu.jsx`, and
  `src/components/layout/NavLinks.jsx`. `tests/motion-boundary.test.js`
  enforces this and fails `npm test` if a fifth location appears. Pages and
  sections are server components.
- **Never attach sub-components as static properties on a client component**
  (e.g. `Stagger.Item`). A client component crossing the server/client
  boundary becomes a reference proxy with no static properties attached — a
  server component that does `<Stagger.Item>` will fail to prerender with
  "Element type is invalid". Use a separate named export instead (e.g.
  `StaggerItem`). This is enforced by a test (`tests/motion-boundary.test.js`)
  and previously caused a full page outage — do not reintroduce it from
  memory or convenience.
- **Section and page copy lives in `src/content/`** — headings, body text,
  the service lists, nav labels, legal page bodies. Change those there, not
  in components.
  **Form chrome is still inline**: field labels, submit button labels, the
  success messages and the GDPR consent sentence are hardcoded in
  `ConsultationForm.jsx` / `CallbackForm.jsx`, and the consent sentence is
  duplicated across both. `src/content/contact.js` exports a `consent` string
  that nothing currently imports. If you reword consent text, change it in
  **both** form files, or wire both to `contact.consent`.
- **A `className` you pass to `Button`, `Card`, `Container` or `Section`
  cannot reliably override that component's own base utilities.** Both are
  plain classes of equal specificity, so whichever Tailwind emits later wins
  — which is not the order you wrote them in. `className="hidden"` on a
  `Button` silently does nothing, because `Button`'s base sets `inline-flex`.
  Wrap the component in a `<span>`/`<div>` and put the overriding class
  there instead.
- **Romanian diacritics must be comma-below forms** (`ș` `ț`), never cedilla
  (`ş` `ţ`). `tests/content.test.js` enforces this.
- **`npm run build` is part of the definition of done, not optional.** The
  unit test suite runs in jsdom and cannot catch server/client boundary
  errors (like the static-property bug above) — only a real `next build`
  catches those. If you change any component, run the build, not just the
  tests.
- Layout breakpoints happen at `md:` and `lg:`. `sm:` is reserved for minor
  tweaks only, not structural layout changes.

## 10. Before zipping / after unzipping — housekeeping

- `test-results/` and `playwright-report/` (Playwright's own run artifacts)
  are already excluded via `.gitignore` and are not tracked in git. If you
  ever see them tracked, remove them — they should never ship.
- To verify this project from a clean state (recommended before you rely on
  it):
  ```bash
  git clean -xdn      # review what would be removed — read this list first
  git clean -xdf       # actually remove node_modules, .next, build output
  npm install
  npm run build
  npm test
  ```
  All three (`install`, `build`, `test`) must succeed with nothing but the
  git-tracked files present. This is the check that catches anything
  accidentally depending on local machine state that won't survive the zip.

## Reference docs

- Design spec and rationale: `docs/superpowers/specs/`
- Implementation plan: `docs/superpowers/plans/`

These explain *why* things are built this way, if you need the background.
They are not required reading to ship a working site — sections 1–9 above
are.
