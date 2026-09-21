# Logo assets

Derived from `Logo.jpeg` in the project root, which is a presentation mockup
(a photograph of printed paper, cream texture, no transparency), not a
production asset. Real measured source dimensions: 1125 × 608 px.

- `logo-full.png` (470×163) — full "CADAR CONSULTING" wordmark, background
  knocked out to transparency via a luminance key. Clean against both white
  and cream — no halos or grey fringing on the serifs or the hairline rules
  beside "CONSULTING".
- `logo-mark.png` (92×110) — the letter **"C"** only, source for the
  favicon. The full "CADAR" wordmark was tried first but became an
  unreadable smudge at 16px, so the mark was re-cropped to just the "C",
  which stays legible as a shape at favicon size.

Regenerate with: `node scripts/derive-logo.mjs`

Regenerate the favicon with:
```bash
node -e "require('sharp')('public/logo/logo-mark.png').resize(512,512,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toFile('src/app/icon.png')"
```

**If the client supplies a real vector:** drop it in as `logo-full.svg`, update
the two `<Image>` sources in `src/components/layout/Header.jsx` and
`Footer.jsx`, and regenerate the favicon. Nothing else changes.
