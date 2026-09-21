# Cadar Consulting — Frontend Redesign Spec

**Date:** 2026-09-21
**Status:** Approved design, ready for implementation planning
**Deliverable:** Frontend-only Next.js project, handed off as a zip to a backend developer

---

## 1. Context

Cadar Consulting (cadarconsulting.ro) is a Romanian consultancy specialising in
non-reimbursable / EU funding projects (*fonduri nerambursabile*). This is a
**visual redesign of the frontend only**. A separate developer handles backend,
hosting, and deployment; he receives this project as a zip and wires it up.

There is no shared repository and no live collaboration. The project must
therefore be self-explanatory on open.

### Audit of the existing site

Performed 2026-09-21 against the live site.

- The live site is a **single page**. Probing `/despre`, `/servicii`,
  `/testimoniale`, `/portofoliu`, `/contact`, `/acasa` and both sitemap paths
  returned `404`. The only hrefs in the served HTML are the logo, `#`, and
  `#popup-617545518fe3c` (the consultation modal).
- Total visible copy: **397 words**, the majority of it the service lists.
- **Testimoniale and Portofoliu have zero source content.**
- **Despre** is a single ~70-word paragraph plus three value propositions that
  already appear on the homepage.
- **Contact** has two mobile numbers and nothing else — no email, no address,
  no opening hours.
- The GDPR consent checkbox references *"acordul utilizatorului și politica de
  confidențialitate"*, but neither document exists anywhere on the site.
- Footer reads "Copyright 2023" (hardcoded, stale).

### Decision that follows from the audit

The original brief called for six pages. Two of them would have shipped empty
and a third would have duplicated the homepage. **Scope changed to a single
dense landing page plus two legal routes.** This was the user's call, made on
the evidence above.

---

## 2. Scope

### In scope

A single landing page with these sections, in order:

1. **Hero** — headline, subheadline, primary CTA
2. **Prima Consultanță Gratuită** — free-initial-consultation offer + lead form
3. **Despre** — short about block + three value propositions
4. **Cum lucrăm** — four-step high-level process band
5. **Servicii** — 22 standard services in four phases + 13 optional services
6. **Contact** — phone numbers, call-back form, contact details

Plus two standalone routes:

- `/politica-de-confidentialitate`
- `/termeni`

These are plain-layout legal pages. They must be **real routes**, not modals or
anchors — the consent checkbox links to them and a Romanian business collecting
personal data needs them to exist.

### Out of scope

- Testimoniale and Portofoliu pages (no source content; may be added later)
- All backend logic, database, API integration, email sending
- Hosting, deployment, CI
- New copywriting — existing copy is reused verbatim

### Explicitly deferred, not forgotten

Adding `/testimoniale` or `/portofoliu` later is a new `page.jsx` that imports
existing section components. The App Router structure below is chosen so this
costs nothing to reverse.

---

## 3. Technical decisions

| Decision | Choice | Reasoning |
|---|---|---|
| Router | **App Router** | Root layout renders Header/Footer once; Metadata API handles SEO; it is what a current Next.js project is expected to look like |
| Language | **JavaScript, not TypeScript** | No data layer to type; reduces friction for a backend dev who may not use TS |
| Styling | **Tailwind v4** (CSS-first `@theme`) | Single block of design tokens — see §6 |
| Animation | **Motion** | Three primitives only — see §5 |
| Source layout | `src/` directory | Keeps project root clean for a zip handoff |
| Static export | **Not configured** | `output: 'export'` documented in README as a one-line change. Left to the backend dev — it disables `next/image` optimisation and server actions, which is his call |

### Folder structure

```
cadar-consulting/
├─ public/
│  ├─ logo/           logo-full.svg, logo-mark.svg, logo-on-dark.svg
│  ├─ images/         placeholder SVGs, named as final files will be named
│  └─ favicon.ico, icon.png, apple-icon.png
├─ src/
│  ├─ app/
│  │  ├─ layout.jsx                           Header + Footer + fonts + metadata
│  │  ├─ globals.css                          Tailwind v4 + @theme tokens
│  │  ├─ page.jsx                             the landing page
│  │  ├─ politica-de-confidentialitate/page.jsx
│  │  ├─ termeni/page.jsx
│  │  └─ not-found.jsx
│  ├─ components/
│  │  ├─ layout/     Header, Nav, MobileMenu, Footer, Container, Section
│  │  ├─ ui/         Button, Card, Heading, Eyebrow, Field, Input, Textarea, Checkbox, Accordion
│  │  ├─ motion/     FadeIn, Stagger, Reveal
│  │  ├─ forms/      ConsultationForm, CallbackForm
│  │  └─ sections/   Hero, FreeConsultation, About, Process, Services, Contact
│  ├─ content/       site.js, nav.js, hero.js, despre.js, servicii.js, contact.js, legal.js
│  └─ lib/           submit-form.js            ← the single handoff file
├─ HANDOFF.md        written for the backend dev
└─ README.md
```

### Component architecture

Three tiers:

1. **`ui/`** — dumb, styleable primitives. Variants (`primary` / `secondary` /
   `ghost`), not boolean proliferation.
2. **`layout/`** — `Container` owns all horizontal gutters; `Section` owns
   vertical rhythm and optional background. Nothing else sets page padding.
3. **`sections/`** — composed blocks taking content as props.
   `<Services phases={servicii.phases} optional={servicii.optional} />`

`app/page.jsx` should read as a list of sections, roughly 30 lines, with no
styling logic.

**Guardrail:** no component is abstracted until it is used twice. A component
library invented up front makes a handoff harder to read, not easier.

---

## 4. Responsive strategy

Mobile-first. **Stock Tailwind breakpoints, not customised** — `md:` should mean
what the reader expects it to mean.

**Core rule: structural layout changes happen at `md:` (768) and `lg:` (1024)
only.** `sm:` (640) is reserved for minor tweaks. Using `sm:` for the
phone-to-desktop jump is the most common responsive bug in Tailwind sites and
breaks on large phones in landscape.

- Design anchors: **390px, 768px, 1440px**. Verified at 320px and 1920px.
- `Container`: `px-5` → `md:px-8` → `max-w-7xl` centred.
- **Fluid display type** via `clamp()` in the theme tokens — headings scale
  continuously. Body copy stays stepped.
- Mobile nav is a **full-screen drawer**: focus trap, body scroll lock, closes
  on navigation.
- Minimum 44px touch targets.
- **Hard check:** no horizontal scroll at 320px.

### Anchor navigation

Sticky header with `#despre`, `#cum-lucram`, `#servicii`, `#contact`.

Required details, all of which are commonly missed:

- Scroll-spy active states on nav links
- `scroll-margin-top` on every section target so the sticky header does not
  cover section headings
- Smooth scroll that respects `prefers-reduced-motion`

---

## 5. Motion

Motion is deliberately budgeted. On a single long page, `Reveal` carries the
structural rhythm, which makes restraint more important, not less.

**Three primitives only:**

| Primitive | Use |
|---|---|
| `FadeIn` | on mount |
| `Reveal` | on scroll into view |
| `Stagger` | children sequencing, grids and lists only |

Everything hover- or focus-related uses plain Tailwind transitions — no JS.

**Rules:**

- `Reveal` uses `whileInView` with **`once: true`**. Never re-animate on
  scroll-back.
- **Budget: one reveal per section**, not per element.
- 0.4–0.6s, ease-out, travel ≤ 24px.
- No text scale-ins, no rotation, no parallax, no counters.
- The hero gets **one** distinctive moment. That is the entire flourish budget.
- `prefers-reduced-motion` respected globally via a single hook.

**No route transitions.** They require an `AnimatePresence` + `template.jsx`
layer that fights the App Router, causes content flashes, and is the most common
thing to break when another developer takes over. Decided and agreed.

**Client/server boundary:** `"use client"` appears **only** in `components/motion/`
and `components/forms/`. Pages and sections stay server components, so the
backend dev can add data fetching to any page without untangling a client app.

---

## 6. Swap-later system

The client's style guide, final images, and possibly final copy arrive after
build. Nothing about their arrival may require restructuring.

### Brand colours — one block, semantic names

`src/app/globals.css`:

```css
@theme {
  --color-brand:        #1B3A5F;  /* navy, sampled from the logo */
  --color-brand-dark:   #12283F;
  --color-accent:       #A07C4A;  /* bronze, from the logo rule */
  --color-ink:          #1A1A1A;
  --color-muted:        #5C6470;
  --color-surface:      #FFFFFF;
  --color-surface-alt:  #F7F4EE;  /* cream */
  --color-line:         #E4E0D8;
}
```

**Discipline: no component ever writes a literal colour.** Not `bg-[#1B3A5F]`,
not `bg-navy-800` — always `bg-brand`, `text-muted`, `border-line`. When the
style guide arrives, eight lines change and the site re-skins.

Semantic naming is why this works: if the brand colour turns out to be green,
`--color-brand` still reads correctly. `--color-navy` would not.

Values are **sampled from the logo** so the site looks intentional before the
style guide lands, rather than grey and unfinished.

### Typography

Two variables: `--font-display` (serif, echoing the logo) and `--font-body`
(sans). Swapping the client's fonts is a two-line change.

### Images

A `<Figure>` wrapper around `next/image` that **always** carries an explicit
aspect ratio, so dropping in a real photo never shifts layout.

Placeholders ship as **local SVGs** in `public/images/`, at correct aspect
ratios, **named as the final files will be named** (`hero.jpg`, `echipa.jpg`).
Replacement is drag-and-drop. No external placeholder services — they break the
moment the zip is opened offline.

### Copy

One content file per section in `src/content/`, plain exported objects. Sections
import and render. Final copy edits a content file, never a component.

**Romanian diacritics must be the comma-below forms (ș, ț), not the cedilla
lookalikes (ş, ţ).** The wrong forms read as amateur to a Romanian client and
are easily introduced by copy-paste from the old site. This applies to all
content files and is worth an explicit check before handoff.

---

## 7. Content model

### Services — regrouping

The 22 standard services are presented as **four chronological phases** rather
than a flat list. This is a **reordering, not a rewrite**: every item keeps its
exact original wording and diacritics. Only the order changes, plus four phase
headings drawn from the client's own vocabulary.

| Phase | Items | Count |
|---|---|---|
| **1. Elaborare proiect** | Consiliere elaborare proiect → Transmitere documente pentru contractare | 6 |
| **2. Achiziții** | Alegerea procedurii de achiziție → Modificările contractului de achiziție | 6 |
| **3. Implementare** | Planificare financiară și de timp → Corespondență cu constructor, diriginte, ș.a. | 8 |
| **4. Finalizare și predare** | Cerere de plată, Arhivare și predare proiect | 2 |

The 13 **optional** services sit below in a visually quieter accordion, so they
are available without competing for attention.

**Reversibility:** `content/servicii.js` also retains the original flat
`standard` array in its source order, commented, so reverting to the current
site's two-list presentation is trivial if the client objects.

### Cum lucrăm vs. Servicii

These share a spine and must not duplicate each other. They are a deliberate
zoom-in:

- **Cum lucrăm** — four high-level steps, one line each, horizontal band. No
  item lists.
- **Servicii** — the same four phases, expanded, with all 22 items.

Visual treatments must be clearly distinct.

---

## 8. Forms

Two forms: **ConsultationForm** (the "Prima Consultanță Gratuită" / "Doresc
Consultanță" flow) and **CallbackForm** ("Doresc să fiu contactat").

**Full UI is built:** fields, labels, client-side validation, error states,
loading state, success and error messages, GDPR consent checkbox linking to the
two legal routes.

**All submission funnels through one function:** `src/lib/submit-form.js`.

It currently resolves after a simulated delay. The backend developer replaces
**this one file** and both forms work. The file carries a header comment stating
its payload shape, its expected return contract, and that it is the only
integration point in the project.

Rationale: validation, error and loading states are design work. Leaving them
unbuilt would push design decisions onto a backend developer.

---

## 9. Open items — client input required

These block completeness, not the build. Each is a known gap, not an oversight.

| Item | Blocking | Note |
|---|---|---|
| **Clean logo file** | Header, footer, favicon | Supplied asset is a **photograph of printed paper** — cream background, soft focus, no transparency. Unusable in a header. Need SVG or transparent PNG. A traced vector can serve as a stopgap |
| Brand style guide | Final colours, fonts | Token swap only, no restructuring |
| Final images | Hero, about | Placeholder swap only |
| **Email address** | Contact section | Site currently has none |
| **Physical address** | Contact section | Site currently has none. A contact section with only two phone numbers will look sparse regardless of design |
| Opening hours | Contact section | Optional but helps fill the section |
| Privacy policy text | `/politica-de-confidentialitate` | Legally required, does not currently exist |
| Terms text | `/termeni` | Legally required, does not currently exist |
| Company legal details | Footer | CUI / registration number, standard for a Romanian business site |

### Other fixes carried into the redesign

- Footer year becomes **dynamic** (currently hardcoded "2023")
- Consent checkbox **links** to the two legal routes rather than naming them as
  plain text

---

## 10. Definition of done

- [ ] All six sections plus two legal routes build and render
- [ ] No horizontal scroll at 320px; verified at 390 / 768 / 1440 / 1920
- [ ] Mobile drawer: focus trap, scroll lock, closes on navigation
- [ ] Scroll-spy and `scroll-margin-top` correct against the sticky header
- [ ] `prefers-reduced-motion` honoured across all motion
- [ ] Zero literal colour values in any component
- [ ] `"use client"` confined to `motion/` and `forms/`
- [ ] Both forms: validation, error, loading, and success states all reachable
- [ ] All Romanian diacritics use comma-below forms
- [ ] `npm install && npm run dev` works from a clean unzip with no extra steps
- [ ] `HANDOFF.md` documents the submit-form contract, token swap, and image
      replacement procedure
