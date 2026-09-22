# Predare — site Cadar Consulting

Next.js (App Router), JavaScript, Tailwind v4, Motion. Doar frontend — zero
backend, zero bază de date, zero apeluri API în acest proiect.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producție
npm test         # teste unitare
npm run e2e      # teste de browser (responsive + accesibilitate)
```

---

# 1. Ce trebuie să faci tu, Cristi

## 1.1 Formularele nu trimit nimic — ăsta e primul lucru

`src/lib/submit-form.js` este un **stub**. Returnează mereu succes fără să
trimită nimic nicăieri.

**Dacă site-ul ajunge live cu fișierul ăsta neschimbat, fiecare persoană care
completează formularul vede un mesaj de mulțumire în română, iar datele nu
ajung nicăieri. Clientul pierde toate cererile, fără nicio eroare și fără
niciun semn. Formularul arată perfect funcțional.**

Ce ai de făcut: înlocuiește corpul funcției `submitForm(formName, payload)`
cu request-ul real. Contractul:

```js
export async function submitForm(formName, payload) {
  // formName: "consultation" | "callback"
  // trebuie să returneze:
  //   { ok: true }
  //   { ok: false, error: "<mesaj în română, afișat utilizatorului>" }
  // NU face throw — formularele nu prind excepții, ar deveni unhandled error
}
```

**Capcană la payload:** de la formularul `consultation`, câmpurile `email` și
`mesaj` sunt **mereu prezente**, dar pot fi `""` dacă omul nu le-a completat.
De la `callback`, cheile **lipsesc complet**. Verifică `if (payload.email)`,
nu `'email' in payload` — altfel respingi oameni care au lăsat corect emailul
gol.

Nu trebuie să atingi `ConsultationForm.jsx`, `CallbackForm.jsx` sau
`use-contact-form.js` — ele tratează deja loading, succes și eroare pe baza a
ce returnează funcția de mai sus.

## 1.2 `sharp` — poate strica imaginile în producție

`sharp` este în `devDependencies`, ceea ce e corect pentru cum îl folosim noi
(doar la build, pentru generarea logo-ului). **Dar** Next are nevoie de el
**la runtime** pentru optimizarea imaginilor (`next/image`).

Dacă faci deploy cu `npm ci --omit=dev` sau `--production`, optimizarea
imaginilor se strică. Alege una:

- instalezi inclusiv devDependencies, sau
- muți `sharp` în `dependencies`, sau
- pui `output: "export"` + `images: { unoptimized: true }` în
  `next.config.mjs` (pierzi server rendering)

---

# 2. Ce lipsește și trebuie să vină de la client

Totul de mai jos se vede pe pagină, în paranteze pătrate sau cu badge. Caută
`completează` în proiect ca să le găsești pe toate.

| Ce lipsește | Unde se pune |
|---|---|
| Adresă de email | `src/content/site.js` → `pending.email` |
| Adresă fizică | `src/content/site.js` → `pending.address` |
| CUI | `src/content/site.js` → `pending.cui` |
| Text politică de confidențialitate | `src/content/legal.js` → `privacy.body` |
| Text termeni și condiții | `src/content/legal.js` → `terms.body` |
| 3 proiecte reale | `src/content/homepage.js` → `proiecte.items` |
| Datele echipei (nume, rol) | `src/content/homepage.js` → `echipa.items` |
| 3 testimoniale reale | `src/content/homepage.js` → `testimoniale.items` |
| Cifra pentru „Experiență" | `src/content/homepage.js` → `trust.items[0]` |
| Logo-uri clienți | `src/content/homepage.js` → `clienti` — **atenție: momentan nu e afișat nicăieri pe pagină** |
| 6 fotografii reale | vezi `public/images/README.md` |

**Nu completa nimic cu date inventate care par reale** (email fals, CUI fals,
număr de înregistrare fals). `npm test` pică dacă detectează așa ceva în
`src/content/`. E intenționat: un CUI inventat, publicat pe site-ul unei
firme reale, e mai rău decât un loc gol vizibil.

## Fotografiile

Site-ul funcționează complet fără ele — fiecare zonă de imagine afișează un
desen tehnic. Șase zone sunt marcate vizibil pe pagină că așteaptă poze:

- 3 carduri de proiect → **„[poză proiect finalizat]"**
- 3 portrete de echipă → **„[poză portret echipă]"**

Hero-ul și secțiunea Despre folosesc desene tehnice ca **alegere de design**,
nu ca placeholder — pot rămâne așa.

Lista completă cu rapoarte, dimensiuni minime și ce funcționează la fiecare
încadrare: `public/images/README.md`.

---

# 3. Conținut inventat de noi — TREBUIE înlocuit înainte de lansare

Ca să poată fi arătată clientului ca design finalizat, pagina conține **date
inventate**. Nimic din următoarele nu este real:

| Secțiune | Ce e inventat |
|---|---|
| Trust band | „12 ani de activitate…" |
| Proiecte | toate cele 3 proiecte — titlu, client, program, an, valoare, descriere |
| Echipa | toate cele 3 persoane — nume și rol |
| Testimoniale | toate cele 3 testimoniale — citat, autor, firmă |

Toate sunt în `src/content/homepage.js`, marcate `demo: true`, și se afișează
pe pagină cu badge-ul vizibil **„DATE DEMO"**.

**Nu șterge flag-urile `demo: true` ca să arate mai curat.** Flag-ul e ceea ce
afișează badge-ul. `npm test` pică dacă scoți un flag iar valoarea inventată
rămâne — asta e verificată intenționat.

Numele firmelor („Client Exemplu SRL", „Beneficiar Demo 02") și ale
persoanelor (numele de familie „Exemplu") sunt construite deliberat ca să nu
corespundă unei firme sau unei persoane reale.

**Atenție la programe:** proiectele demo folosesc nume reale de programe de
finanțare (POR 2021–2027, AFIR, PNRR) atașate unor beneficiari inventați.
Programele sunt reale și publice; proiectele nu sunt. Badge-ul „DATE DEMO" e
chiar lângă ele, dar ăsta e cel mai „real" lucru de pe pagină — de înlocuit
primul.

**Ordinea corectă la înlocuire:** întâi pui valorile reale, apoi ștergi
`demo: true`. Invers, ai date inventate fără badge.

---

# 4. Text scris de noi — neaprobat de client

Site-ul vechi are foarte puțin text (397 de cuvinte în total). Ca să
funcționeze structura noii pagini, am scris noi titlurile de secțiune și
câteva texte scurte. **Sunt derivate din materialul clientului, dar clientul
nu le-a văzut.**

Pe pagină apar marcate cu badge-ul **„TEXT PROPUS"**, ca să nu poată fi
confundate cu text aprobat.

| Ce | Fișier |
|---|---|
| Subtitlul din hero | `src/content/hero.js` |
| „De la prima analiză până la predarea proiectului" | `src/content/servicii.js` → `proces` |
| Cele 5 rezumate de etapă | `src/content/servicii.js` → `phases[].summary` |
| „Ce primiți de la prima discuție" | `src/content/homepage.js` → `trust.title` |
| Titlu + intro Proiecte | `src/content/homepage.js` → `proiecte` |
| Titlu + intro Echipa | `src/content/homepage.js` → `echipa` |
| „Ce spun clienții" | `src/content/homepage.js` → `testimoniale.title` |
| Titlu + text CTA final | `src/content/homepage.js` → `finalCta` |
| Titlu secțiunea „De la dosar la teren" | `src/components/sections/Santier.jsx` |

**Ce NU trebuie confirmat** — preluat cuvânt cu cuvânt de pe
cadarconsulting.ro: cele 22 de servicii standard, cele 14 opționale, titlul
hero, paragraful „Despre Cadar Consulting", cele 3 propuneri de valoare
(Expertiză Personalizată / Angajament pentru Claritate și Detaliu / Soluții
Customizate și Asistență Continuă), ambele numere de telefon și textul de
consimțământ GDPR.

Există un test care verifică aceste texte caracter cu caracter. Dacă cineva
le „ajustează", `npm test` pică. S-a întâmplat deja o dată — trei texte
fuseseră scurtate ca să încapă mai bine într-un layout, fără să se vadă nimic
pe pagină.

---

# 5. Ce trebuie să știi ca să nu strici ceva

## Testele

- `npm test` — teste unitare (vitest, jsdom). **Nu prind erorile de graniță
  server/client.** Un bug real a trecut de toate testele unitare și a stricat
  complet build-ul de producție.
- `npm run build` — **obligatoriu la orice modificare de componentă.** E
  singurul care prinde erorile de prerender.
- `npm run e2e` — Playwright: responsive la 6 lățimi, accesibilitate, focus
  trap, reduced motion, interacțiunea pe touch.

`playwright.config.mjs` are `reuseExistingServer: false` **intenționat**. Cu
`true`, dacă ai deja un server pe portul 3000, Playwright îl refolosește și
`npm run build` nu mai rulează — testezi cod vechi fără să știi. S-a
întâmplat: șase teste sănătoase au raportat eșec pentru că testau un build de
acum douăzeci de minute. Nu pune `true` înapoi.

## Reguli impuse de teste

- **`"use client"` doar în 4 locuri:** `components/motion/`,
  `components/forms/`, `components/layout/MobileMenu.jsx`,
  `components/layout/NavLinks.jsx`. Al cincilea loc pică testul.
- **Nu atașa sub-componente ca proprietăți statice pe o componentă client**
  (ex: `Stagger.Item`). Trec granița server→client ca `undefined` și pagina
  nu se mai randează („Element type is invalid"). Folosește export separat
  (`StaggerItem`). A costat deja o pagină complet albă.
- **Culorile, într-un singur loc:** blocul `@theme` din
  `src/app/globals.css`, 8 variabile. Zero culori literale în componente —
  nici măcar `bg-white`. Testul blochează asta.
- **Fonturile trebuie să păstreze `latin-ext`** în `layout.jsx`. Fără el,
  diacriticele românești cad pe alt font, în mijlocul cuvintelor, fără nicio
  eroare.
- **Diacritice cu virgulă** (`ș`/`ț`), nu cu sedilă (`ş`/`ţ`). Verificat de
  test.
- **`className` pe `Button`/`Card`/`Container`/`Section` nu suprascrie sigur
  clasele proprii** ale componentei — specificitate egală, câștigă ce emite
  Tailwind mai târziu, nu ce ai scris tu. Pune clasa pe un `<span>`/`<div>`
  exterior. Un buton „ascuns" pe mobil s-a văzut pe toate telefoanele din
  cauza asta.
- **Breakpoint-uri structurale doar la `md:` și `lg:`.** `sm:` doar pentru
  ajustări mici.

## Animații

Tot ce mișcă are variantă statică completă sub `prefers-reduced-motion`:
intrarea din hero, desenul care se asamblează în „De la dosar la teren",
linia din „Cum lucrăm" și panourile care se deschid la hover/tap. Dacă adaugi
animații noi, păstrează regula.

Interacțiunea din „Cum lucrăm" (hover pe desktop, tap pe mobil) tratează
separat mouse-ul de touch. **Nu simplifica asta:** telefoanele emit evenimente
de mouse după un tap, iar fără separare panoul se deschidea și se închidea
instantaneu pe orice telefon, în timp ce pe desktop părea perfect.

---

# 6. Înainte de a împacheta

```bash
git clean -xdn   # vezi ce s-ar șterge
git clean -xdf
npm install
npm run build
npm test
```

Referință opțională: `docs/superpowers/specs/` — specul de design, explică de
ce site-ul e o singură pagină și de ce serviciile sunt grupate în 5 etape.
