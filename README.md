# Cadar Consulting — website

Frontend redesign of cadarconsulting.ro. Single landing page plus two legal
routes (`/politica-de-confidentialitate`, `/termeni`). Next.js App Router,
JavaScript, Tailwind v4, Motion.

```bash
npm install && npm run dev
```

- **Backend developer, start here:** [HANDOFF.md](./HANDOFF.md) — what needs
  to change before this ships, and what will break if it doesn't.
- **Design decisions and rationale:** `docs/superpowers/specs/` and
  `docs/superpowers/plans/`.

```bash
npm run build   # production build
npm test        # unit tests (vitest)
npm run e2e     # Playwright: responsive + accessibility checks
```
