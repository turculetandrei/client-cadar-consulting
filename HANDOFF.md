# Predare — Cadar Consulting Frontend

Next.js App Router, JavaScript, Tailwind v4, Motion. Frontend only, zero backend/API.

## ⚠ ÎNAINTE DE LANSARE — conținut demo inventat

**Pagina conține date INVENTATE, ca să poată fi arătată clientului ca design finalizat. Nimic din următoarele nu este real:**

| Secțiune | Ce este inventat |
|---|---|
| Trust band | „12 ani de activitate…” |
| Proiecte | toate cele 3 proiecte — titlu, client, program, an, valoare, descriere |
| Echipa | toate cele 3 persoane — nume și rol |
| Testimoniale | toate cele 3 testimoniale — citat, autor, firmă |

Toate sunt în `src/content/homepage.js`, marcate `demo: true`, și se afișează pe pagină cu badge-ul vizibil **„date demo”**.

**Nu șterge flag-urile `demo: true` ca să arate mai curat.** Flag-ul este ceea ce afișează badge-ul; fără el, datele inventate arată ca date reale. `tests/content.test.js` pică dacă un flag este scos iar valoarea inventată rămâne — verifică asta intenționat.

Numele firmelor („Client Exemplu SRL”, „Beneficiar Demo 02”) și ale persoanelor (numele de familie „Exemplu”) sunt construite deliberat ca să nu corespundă unei firme sau unei persoane reale.

**Înainte de lansare:** clientul trebuie să trimită 3 proiecte reale, datele echipei, 3 testimoniale reale și o cifră reală pentru „Experiență". Înlocuiește valorile și șterge `demo: true` din fiecare intrare — în această ordine.

Separat, mai sunt câmpuri încă necompletate (`[completează …]`): email, adresă, CUI, textele legale și logo-urile clienților („Au lucrat cu noi" — conținutul există în `homepage.js` dar nu este afișat pe pagină). Caută `completează` în proiect.

## De făcut

**1. `src/lib/submit-form.js` — stub, trebuie înlocuit**
Returnează mereu `{ ok: true }` fără să trimită nimic. Înlocuiește corpul funcției `submitForm(formName, payload)` cu request-ul real. Contract:
```js
export async function submitForm(formName, payload) {
  // formName: "consultation" | "callback"
  // return: { ok: true } sau { ok: false, error: "<mesaj RO>" }
  // NU throw — nu e prins, devine unhandled error
}
```
Gotcha: la `consultation`, `email`/`mesaj` sunt mereu prezente (pot fi `""`). La `callback`, lipsesc complet din payload. Verifică `if (payload.email)`, nu `'email' in payload`.
Nu trebuie atinse `ConsultationForm.jsx`, `CallbackForm.jsx`, `use-contact-form.js`.

**2. `sharp` — devDependency, dar Next are nevoie de el la runtime pentru `next/image`**
Dacă deploy cu `--omit=dev` / `npm ci --production`, se strică image optimization. Alege:
- instalezi fără `--omit=dev`, sau
- muți `sharp` în `dependencies`, sau
- `output: "export"` + `images: { unoptimized: true }` în `next.config.mjs` (pierzi SSR)

**3. Conținut de completat** — caută `[completează` în proiect:

| Ce | Fișier | Cheie |
|---|---|---|
| Email | `src/content/site.js` | `pending.email` |
| Adresă | `src/content/site.js` | `pending.address` |
| CUI | `src/content/site.js` | `pending.cui` |
| Text confidențialitate | `src/content/legal.js` | `privacy.body` |
| Text termeni | `src/content/legal.js` | `terms.body` |

Nu pune date inventate (CUI/email/nr. înregistrare fals) — `tests/content.test.js` blochează `npm test` dacă detectează așa ceva în `src/content/`.

**4. Fotografii** — 6 zone așteaptă poze reale și sunt marcate vizibil pe pagină: cele 3 carduri de proiect („[poză proiect finalizat]") și cele 3 portrete de echipă („[poză portret echipă]"). Hero-ul și Despre folosesc desene tehnice ca alegere de design, nu ca placeholder — pot rămâne așa sau pot fi înlocuite cu poze.

Site-ul merge complet fără ele (fiecare zonă de imagine afișează un desen tehnic). Când apar: pui fișierul în `public/images/`, setezi `image` + `imageAlt` în fișierul de conținut, layout-ul nu se schimbă. Lista completă cu rapoarte și dimensiuni minime: `public/images/README.md`.

Hero-ul comută automat pe layout-ul cu poză (imagine în stânga, text pe panou midnight în dreapta) când `hero.image` nu mai e `null`.

**Text scris de noi — de confirmat cu clientul**

Următoarele nu există pe site-ul vechi; au fost scrise ca să funcționeze structura paginii. Sunt derivate din materialul clientului, dar clientul nu le-a aprobat. De trecut prin el înainte de lansare:

| Ce | Fișier |
|---|---|
| `hero.subtitle` | `src/content/hero.js` |
| `proces.title` — „De la prima analiză până la predarea proiectului" | `src/content/servicii.js` |
| cele 5 rezumate de etapă (`phases[].summary`) | `src/content/servicii.js` |
| `trust.title` — „Ce primiți de la prima discuție" | `src/content/homepage.js` |
| `proiecte.title` + `proiecte.body` | `src/content/homepage.js` |
| `echipa.title` + `echipa.body` | `src/content/homepage.js` |
| `testimoniale.title` — „Ce spun clienții" | `src/content/homepage.js` |
| `finalCta.title` + `finalCta.body` | `src/content/homepage.js` |

Tot ce ține de servicii (cele 22 + 14), textul „Despre", titlul hero și numerele de telefon sunt preluate exact de pe site-ul vechi — acelea nu trebuie confirmate.

**5. Logo real, când vine de la client**
1. Adaugă-l (ex: `public/logo/logo-full.svg`)
2. Update `<Image src="/logo/logo-full.png">` în `Header.jsx` și `Footer.jsx`
3. Regenerează `src/app/icon.png` la dimensiune favicon (comandă `sharp` în `public/logo/README.md`)

## De reținut (constrângeri impuse de teste)

- `"use client"` doar în 4 locuri: `components/motion/`, `components/forms/`, `MobileMenu.jsx`, `NavLinks.jsx` — `tests/motion-boundary.test.js` blochează orice al 5-lea loc
- Nu atașa sub-componente ca proprietăți statice pe o componentă client (ex: `Stagger.Item`) — crapă la prerender ("Element type is invalid"). Folosește export separat (`StaggerItem`)
- Text pagini/secțiuni în `src/content/`. Text formulare (labels, mesaje, consimțământ GDPR) e hardcodat în `ConsultationForm.jsx`/`CallbackForm.jsx`, duplicat în ambele — schimbă-l în ambele fișiere dacă e nevoie
- Culori: un singur loc, `@theme` block în `src/app/globals.css` (8 variabile) — zero culori literale în componente, `tests/tokens.test.js` blochează asta
- Fonturi: păstrează `latin-ext` pe ambele (`Cormorant_Garamond`, `Inter`) în `layout.jsx`, altfel diacriticele cad pe alt font fără eroare
- `className` pe `Button`/`Card`/`Container`/`Section` nu suprascrie sigur clasele proprii (specificitate egală) — wrap în `<span>`/`<div>` extern
- Diacritice: doar forma cu virgulă (`ș`/`ț`), nu sedilă (`ş`/`ţ`) — verificat de test
- `npm run build` obligatoriu la orice schimbare de componentă — testele unitare (jsdom) nu prind erorile de graniță server/client
- Breakpoints structurale doar la `md:`/`lg:`, `sm:` doar ajustări minore

## Verificare finală

```bash
git clean -xdn   # vezi ce s-ar șterge
git clean -xdf
npm install
npm run build
npm test
```

Referințe: `docs/superpowers/specs/` (spec design), `docs/superpowers/plans/` (plan implementare) — opțional, nu blochează lansarea.