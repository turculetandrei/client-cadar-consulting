# Fotografii — ce trebuie și unde intră

Site-ul funcționează complet **fără** fotografii: fiecare zonă de imagine
afișează un desen tehnic până când apare o poză. Nu se strică nimic dacă
lipsesc, și nu se mișcă layout-ul când apar — fiecare slot are raport fix.

## Cum adaugi o poză

1. Pui fișierul în `public/images/`.
2. Setezi `image` și `imageAlt` în fișierul de conținut indicat mai jos.
3. Atât. Desenul tehnic dispare automat, layout-ul rămâne identic.

```js
// exemplu — src/content/hero.js
image: "/images/hero.jpg",
imageAlt: "Birou cu laptop, agendă și pix, văzut de sus",
```

## Lista de poze

| # | Unde | Fișier de conținut | Cheie | Raport | Minim | Ce trebuie să conțină |
|---|---|---|---|---|---|---|
| 1 | **Hero** | `src/content/hero.js` | `image` | peisaj, ~3:2 | **2400×1600** | Flat-lay de birou văzut de sus: laptop, agendă, pix, eventual o plantă. Fundal închis. Compoziția să lase dreapta liberă — acolo stă textul. |
| 2 | **Despre** | `src/content/despre.js` | `image` | 4:3 | 1600×1200 | Discuție de consultanță — două-trei persoane la masă, documente vizibile. Nu „handshake". |
| 3–5 | **Proiecte** (3 carduri) | `src/content/homepage.js` → `proiecte.items[].image` | `image` | 4:3 | 1600×1200 | Proiectul finanțat în sine: hala, ferma, depozitul. **Astea sunt cele mai valoroase** — sunt dovadă, nu decor. |
| 6–8 | **Echipa** (3 persoane) | `src/content/homepage.js` → `echipa.items[].image` | `image` | 3:4 portret | 1200×1600 | Portret pe fundal simplu, lumină naturală, încadrare de la piept în sus. Consecvente între ele. |

## Hero — detalii

Layout-ul se schimbă automat când pui poza: imaginea umple stânga (52% din
lățime) și se estompează spre dreapta, unde rămâne textul pe fundal
midnight. Sub `lg` poza trece în fundal, întunecată, ca textul să rămână
lizibil — deci **nu e nevoie de o variantă separată pentru mobil**.

Ce funcționează la acest crop: compoziții cu spațiu gol în dreapta, tonuri
închise, contrast mic. Ce nu funcționează: poze cu subiectul fix în centru,
fundal alb/deschis (textul cream devine ilizibil), poze verticale.

## Recomandare despre surse

Fotografia generică de business — strângeri de mână, oameni în costum
zâmbind la laptop — este exact ce folosesc toți competitorii din domeniu.
Dacă se poate, **poze reale de la client** (biroul lor, echipa lor, și mai
ales proiectele pe care chiar le-au finanțat) fac mai mult decât orice
stock, pentru că sunt dovadă.

Dacă totuși e nevoie de stock, surse gratuite cu licență permisivă și
calitate 4K: [Unsplash](https://unsplash.com), [Pexels](https://pexels.com).
Caută „flat lay desk dark", „business meeting documents", „industrial hall
interior".

## Format

- `.webp` sau `.jpg`. `next/image` se ocupă de redimensionare și de formate
  moderne, deci nu trebuie pregătite mai multe variante.
- Nu pune poze sub minimele din tabel — se văd moi pe ecrane retina.
- `imageAlt` în română, descriptiv. Lăsat gol doar dacă poza e pur decorativă.
