# Logo assets

These three PNGs are the logo. There is no source file behind them any more
and no script that regenerates them — treat them as originals, not as build
output.

- `logo-full.png` (470×163) — full "CADAR CONSULTING" wordmark on
  transparency. Used in `src/components/layout/Footer.jsx`.
- `logo-on-dark.png` (470×163) — the same wordmark recoloured to the cream
  surface token (#E8DCC8) for the midnight header. Used in
  `src/components/layout/Header.jsx` and
  `src/components/layout/MobileMenu.jsx`.
- `logo-mark.png` (92×110) — the letter **"C"** alone. Source for
  `src/app/icon.png`, the favicon. The full wordmark was tried first and
  became an unreadable smudge at 16px, so it was cropped to just the "C",
  which stays legible as a shape at favicon size.

## History, and what it means for you

They were originally derived by a script from `Logo.jpeg`, a presentation
mockup in the project root — a photograph of printed paper, cream texture, no
transparency. The background was knocked out with a luminance key, and the
crop boxes were measured by hand against that specific 1125×608 photograph.

**Both the photograph and the script were deleted on purpose.** So:

- Nothing in the build reads them. `public/` is copied verbatim, these files
  are fetched by path at runtime, and no npm script ever invoked the
  derivation. Removing the source cannot break a build.
- They cannot be regenerated, re-cropped or produced at a larger size. What
  is in this folder is all there is. Back it up before any cleanup that
  touches `public/`.

## When a real logo arrives

The old crop boxes and luminance thresholds were tuned to one specific
photograph and are worthless for a different file, so there is nothing to
reuse — this starts from scratch either way.

Best case, ask the designer for the assets directly: an SVG of the wordmark
plus a square mark for the favicon, on transparency. Then drop `logo-full.svg`
in here, point the three `<Image>` sources at it (Header, Footer, MobileMenu),
produce a light variant for the midnight header, and re-export
`src/app/icon.png` at 512×512 from the mark.

If all that arrives is another photograph or a flat JPEG, it needs its own
knock-out pass: measure the wordmark's bounding box in the new file, key the
background out by luminance, and export the three sizes above. `sharp` is
already a dependency and can do all of it.
