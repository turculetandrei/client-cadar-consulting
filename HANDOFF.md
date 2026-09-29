# Predare — site Cadar Consulting

Designul și codul sunt gata. Ce mai lipsește e conținut real — mai jos e tot
ce trebuie completat înainte de lansare. Detaliile tehnice încep de la
"Site live".

## 1. Formularul

Formularul nu trimite nimic nicăieri. Omul care îl completează vede
"mulțumim", iar cererea se pierde fără nicio eroare. Se rezolvă în
src/lib/submit-form.js (explicat la secțiunea tehnică 1.1).

## 2. Date despre firmă — de cerut clientului

Toate apar pe site scrise între paranteze, ca [completează ...].

- Adresa de email — src/content/site.js
- Adresa firmei — src/content/site.js
- CUI-ul firmei — src/content/site.js
- Textul politicii de confidențialitate — src/content/legal.js
- Textul termenilor și condițiilor — src/content/legal.js

Numerele de telefon sunt deja reale, nu trebuie cerute.

## 3. Conținut real — de cerut clientului

Proiectele sunt în src/content/proiecte.js, articolele în
src/content/articole.js, restul în src/content/homepage.js. Fotografiile se
pun în public/images/.

- Proiecte reale — câte are clientul; acum sunt 6 exemple. Primele 3 din
  listă apar și pe prima pagină. Pentru fiecare:
  - titlu, client, domeniu, program, an, valoare, localitate, durată
  - o descriere scurtă (1–2 fraze, apare pe card)
  - "Provocarea" — de la ce situație s-a pornit (un paragraf)
  - "Soluția" — ce s-a făcut, în 2–4 pași
  - "Rezultate" — 2–3 cifre, fiecare cu eticheta ei
  - care etape din "Cum lucrăm" au fost prestate (01–05)
  - opțional, testimonialul clientului respectiv
- Articole — scrise sau aprobate de client; acum sunt 4 exemple. Pentru
  fiecare: titlu, un rezumat de 1–2 fraze, data, categoria și textul.
  Imaginea e opțională — fără ea apare desenul tehnic, care poate rămâne.
- 3 persoane din echipă — nume și rol
- 3 testimoniale — citat, numele persoanei și firma
- Cifra de ani din "Experiență" — acum scrie "12 ani", inventat
- 4 logo-uri de clienți — atenție, secțiunea "Au lucrat cu noi" a fost
  scoasă din pagină la cererea clientului, deci astea nu se văd nicăieri
  momentan
- Fotografii — câte una pentru fiecare proiect și 3 portrete de echipă.
  Locurile sunt marcate vizibil pe pagină; dimensiunile cerute sunt în
  public/images/README.md

Site-ul arată complet și fără fotografii — în locul lor apare un desen
tehnic. Hero-ul, secțiunea "Despre" și articolele folosesc desenul ca
alegere de design, nu ca loc gol, și pot rămâne așa.

## 4. Date inventate — trebuie înlocuite obligatoriu

Ca să poată fi arătat clientului ca site finalizat, am pus date inventate
în 17 locuri. Toate se văd pe site cu eticheta "DATE DEMO".

- "Ce primiți de la prima discuție" — cifra de ani (1 loc) —
  src/content/homepage.js
- Proiecte — toate cele 6, cu tot ce e pe paginile lor: client, valoare,
  localitate, durată, provocare, soluție, rezultate (6 locuri) —
  src/content/proiecte.js. Primele 3 sunt cele de pe prima pagină.
- Echipa — toate cele 3 persoane (3 locuri) — src/content/homepage.js
- Testimoniale — toate cele 3 (3 locuri) — src/content/homepage.js. Apar
  și pe paginile primelor 3 proiecte.
- Articole — toate cele 4 (4 locuri) — src/content/articole.js. Scrise de
  mine, intenționat generale: fără termene, procente, bugete sau reguli ale
  vreunui program real. Semnate "Echipa Cadar Consulting", nu cu un nume
  inventat.

Paginile de proiect și de articol inventate au în plus, sus, o bandă
"PAGINĂ EXEMPLU". Nu sunt indexate de Google (noindex) și lipsesc din
sitemap; la fel /proiecte și /articole, cât timp toate intrările sunt demo.
Adresele lor încep cu exemplu- (ex. /proiecte/exemplu-hala-productie).

Proiectele inventate folosesc nume reale de programe de finanțare (POR
2021-2027, AFIR, PNRR) puse pe beneficiari care nu există, iar acum au
pagini întregi de detalii convingătoare. E cel mai credibil lucru inventat
de pe site — de înlocuit primul. Cum se înlocuiește: vezi "Proiecte și
articole" în partea tehnică.

## 5. Texte scrise — neconfirmate de client

Apar pe site cu eticheta "TEXT PROPUS", în 9 locuri. Sunt derivate din
materialele clientului, dar el nu le-a văzut — de citit împreună cu el și
de păstrat sau rescris.

- Subtitlul de sus, de sub titlul mare — src/content/hero.js
- "Ce primiți de la prima discuție" — src/content/homepage.js
- "De la prima analiză până la predarea proiectului" —
  src/content/servicii.js
- Titlul și introducerea de la "Proiecte" — src/content/homepage.js.
  Aceleași apar și sus pe pagina /proiecte.
- Titlul și introducerea de la "Echipa" — src/content/homepage.js
- "Ce spun clienții" — src/content/homepage.js
- "Proiectele noastre se termină cu ceva construit" —
  src/components/sections/Santier.jsx
- Titlul și textul de la îndemnul final — src/content/homepage.js. Apare și
  la finalul paginilor noi.
- Introducerea de la "Articole" — src/content/articole.js

Tot scrise de mine, dar fără etichetă pe pagină:

- cele 5 rezumate scurte ale etapelor din "Cum lucrăm" —
  src/content/servicii.js
- etichetele de pe paginile de proiect: "Provocarea", "Soluția",
  "Rezultate", "Pe scurt", "Ce am făcut în acest proiect" —
  src/app/proiecte/[slug]/page.jsx
- "Alte articole", "Toate articolele", "min de citit" —
  src/app/articole/

Paginile Despre noi, Servicii și Contact nu au text nou: refolosesc
secțiunile de pe prima pagină, cu titlul paginii deasupra.

---

# Site live

https://cadar-consulting.vercel.app

Public, pentru arătat clientului — nu e lansarea finală.

| | |
|---|---|
| Cont Vercel | andreiturculet-5227 |
| Proiect | cadar-consulting |
| Deploy nou | vercel deploy --prod |

Formularele de pe linkul live nu trimit nimic — vezi secțiunea 1.

Deploy-urile preview sunt în spatele unui login Vercel SSO; doar --prod e
accesibil public fără cont.

Zip-ul nu conține .vercel/ și .env.local (sunt în .gitignore) — proiectul
nu vine legat de Vercel. vercel link îl reconectează, sau merge oriunde
altundeva, nu are nimic specific Vercel în cod.

# Pornire

Next.js (App Router), JavaScript, Tailwind v4, Motion. Frontend only.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm test
npm run e2e
```

---
---

# Referință tehnică

## 1.1 Formularul, în detaliu

src/lib/submit-form.js e un stub — returnează mereu succes fără request real.

```js
export async function submitForm(formName, payload) {
  // formName: "consultation" | "callback"
  // return: { ok: true } sau { ok: false, error: "<mesaj RO>" }
  // fără throw — nu e prins, devine unhandled error
}
```

Payload: la consultation, email/mesaj sunt mereu prezente (pot fi ""). La
callback, lipsesc din payload. Verificare pe conținut (if (payload.email)),
nu pe prezența cheii.

ConsultationForm.jsx, CallbackForm.jsx, use-contact-form.js nu au nevoie de
modificări — deja gestionează loading/succes/eroare din ce returnează
funcția de mai sus.

## 1.2 sharp

E în devDependencies. Motivul de la început — generarea logo-ului, care
rula doar la build — nu mai există: am șters scriptul. Singurul lucru care
mai are nevoie de sharp e Next, la runtime, pentru next/image. Deci acum e
clasat greșit.

Deploy cu --omit=dev / --production → optimizarea imaginilor se strică.
Variante: instalezi cu devDependencies incluse, muți sharp în dependencies,
sau output: "export" + images: { unoptimized: true } (pierde server
rendering).

## Fără date inventate care par reale

npm test verifică src/content/ pentru asta, intenționat.

## Flag-urile demo

Flag-urile demo: true sunt verificate de npm test — dacă rămâne o valoare
inventată fără flag, testul pică. Ordine la înlocuire: valoare reală
întâi, apoi demo: true se scoate.

## Paginile

| Adresă | Fișier | Conținut |
|---|---|---|
| / | src/app/page.jsx | Prima pagină, neschimbată |
| /despre | src/app/despre/page.jsx | Despre + De ce Cadar + Echipa |
| /servicii | src/app/servicii/page.jsx | Servicii + Cum lucrăm |
| /contact | src/app/contact/page.jsx | Cele două formulare + telefoane |
| /proiecte | src/app/proiecte/page.jsx | Toate proiectele |
| /proiecte/[slug] | src/app/proiecte/[slug]/page.jsx | Un proiect |
| /articole | src/app/articole/page.jsx | Articolele, cele mai noi primele |
| /articole/[slug] | src/app/articole/[slug]/page.jsx | Un articol |

Meniul (header, meniul mobil, footer) duce la pagini, nu la secțiuni de pe
prima pagină — lista e în src/content/nav.js. Butoanele din interiorul
primei pagini ("Vezi serviciile", "Doresc Consultanță" din hero, "Ai un
proiect similar?") derulează în continuare pe loc; butonul
"Doresc Consultanță" din header duce la /contact de oriunde.

Paginile de proiect/articol se generează la build din listele din
src/content/. O adresă care nu e în listă dă 404.

## Proiecte și articole

Un singur loc pentru fiecare: src/content/proiecte.js și
src/content/articole.js. Pagina de listă, pagina de detaliu și prima pagină
(primele 3 proiecte) citesc toate din aceeași listă — nu se copiază nimic.

Înlocuirea unui proiect sau articol inventat, în ordinea asta:

1. Valorile reale în locul celor inventate.
2. slug nou, fără exemplu- (ex. hala-productie-iasi) — testul cere ca
   exemplu- să apară doar pe intrările demo. Slug-ul e adresa paginii.
3. Scos demo: true. Asta scoate eticheta și banda de pe pagină și face
   pagina indexabilă; intră singură în sitemap.

Articolele au textul ca listă de blocuri (p, h2, list, quote), descrisă în
capul fișierului. Un tip de bloc greșit pică build-ul, intenționat — altfel
paragraful ar dispărea fără urmă. Timpul de citire se calculează singur.

Un proiect nou se adaugă la listă; ordinea din listă e ordinea de pe
/proiecte, iar primele 3 sunt cele de pe prima pagină. Articolele se
sortează singure după dată.

sitemap.xml (src/app/sitemap.js) folosește https://cadarconsulting.ro,
domeniul din metadataBase din layout.jsx — de schimbat amândouă dacă
domeniul final e altul.

## Test caracter-cu-caracter

Verbatim de pe cadarconsulting.ro, fără nevoie de confirmare: 22 servicii
standard, 14 opționale, titlul hero, paragraful Despre, cele 3 propuneri
de valoare, ambele telefoane, textul de consimțământ GDPR. O modificare,
chiar minoră, pică npm test.

## Teste

- npm test — vitest/jsdom. Nu prinde erori de graniță server/client.
- npm run build — obligatoriu la modificare de componentă; singurul care
  prinde erorile de prerender.
- npm run e2e — Playwright: 6 lățimi responsive, accesibilitate, focus
  trap, reduced motion, touch. e2e/pages.spec.js acoperă paginile noi:
  un singur h1, fără scroll orizontal la 320px, ținte de 44px, noindex pe
  demo, 404 pe adrese inexistente.

playwright.config.mjs are reuseExistingServer: false intenționat — cu
true, un server existent pe portul 3000 e refolosit și npm run build nu
rulează, testând cod vechi fără să fie evident.

## Reguli impuse de teste

- "use client" doar în: components/motion/, components/forms/,
  MobileMenu.jsx, NavLinks.jsx. Test blochează al 5-lea loc.
- Fără sub-componente ca proprietăți statice pe componente client (ex.
  Stagger.Item) — trec granița server-client ca undefined. Export separat
  (StaggerItem).
- Culori: blocul @theme din src/app/globals.css, 11 variabile. Zero culori
  literale în componente.
- --color-label / --color-annotation comută după data-tone (contrast aur:
  6.2:1 pe bleumarin, 1.7:1 pe crem). O suprafață de altă culoare în
  interiorul unei benzi are nevoie de propriul data-tone.
- Aurul nu se folosește ca text pe fundal deschis — tests/tokens.test.js
  verifică contrastul direct din CSS.
- latin-ext obligatoriu în layout.jsx pentru diacritice.
- Diacritice cu virgulă (ș/ț), nu sedilă.
- className pe Button/Card/Container/Section nu suprascrie sigur clasele
  componentei (specificitate egală) — clasă pe wrapper extern în loc.
- Breakpoints structurale doar md:/lg:; sm: doar ajustări mici.

## Logo

Cele trei PNG-uri din public/logo/ sunt logo-ul. Nu mai există fișier sursă
în spatele lor și niciun script care să le regenereze — sunt originale, nu
rezultat de build.

Logo.jpeg din rădăcină și scripts/derive-logo.mjs au fost șterse
intenționat. Nimic din build nu le citea: public/ e copiat ca atare,
fișierele se cer după cale la runtime, iar scriptul nu era legat de niciun
npm script. Dar nu se mai pot regenera și nu se mai pot scoate la altă
dimensiune — ce e în folder e tot ce există. Fă backup înainte de orice
curățenie care atinge public/.

Când vine un logo real de la client, se pornește de la zero — decupajele
vechi erau măsurate pe fotografia aceea anume și nu folosesc la nimic
pentru alt fișier. Ideal ceri direct designerului SVG-ul plus un semn
pătrat pentru favicon. Detalii complete în public/logo/README.md.

## Meniul mobil

Randat prin createPortal în document.body, nu în header — header-ul are
backdrop-blur, iar backdrop-filter devine containing block pentru
position: fixed, aceeași capcană ca transform/filter. Randat în header,
panoul se limita la dimensiunea header-ului.

## Animații

Fallback static complet sub prefers-reduced-motion pentru toate: hero,
asamblarea din "De la dosar la teren", linia din "Cum lucrăm", panourile
hover/tap.

Interacțiunea din "Cum lucrăm" tratează separat mouse și touch —
telefoanele emit evenimente de mouse după tap, fără separare panoul se
deschide și închide instant pe mobil.