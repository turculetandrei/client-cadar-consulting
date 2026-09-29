// Projects — one list, read by the homepage (first three), /proiecte and
// every /proiecte/[slug] page.
//
// ┌──────────────────────────────────────────────────────────────────────┐
// │  DEMO CONTENT — MUST BE REPLACED BEFORE LAUNCH                       │
// │                                                                      │
// │  Every entry below is INVENTED: the clients, the values, the         │
// │  challenges, the results. Each is flagged `demo: true`, which renders │
// │  the "date demo" badge on the card, a banner on the project page and  │
// │  a `noindex` tag so search engines never list it as real work.        │
// │                                                                      │
// │  tests/content.test.js fails if a flag is removed while the invented  │
// │  values remain. Replace the values first, then drop the flag.         │
// │                                                                      │
// │  Slugs start with `exemplu-` so even the URL says it is an example.   │
// │  A real project gets a real slug — change it with the content.        │
// └──────────────────────────────────────────────────────────────────────┘
//
// `phases` are ids from src/content/servicii.js. The project page lists the
// client's real service wording for those phases, so that part is never
// invented — only which phases a project used is.
//
// `graphic` names the technical drawing shown until a photo is supplied
// (see src/components/ui/TechnicalGraphic.jsx for the variants).

const proiecte = [
  {
    slug: "exemplu-hala-productie",
    title: "Modernizarea unei hale de producție",
    client: "Client Exemplu SRL",
    domain: "Producție",
    programme: "POR 2021–2027",
    year: "2023",
    value: "1,2 mil. €",
    location: "Localitate exemplu",
    duration: "20 de luni",
    summary:
      "Retehnologizarea liniei de fabricație și creșterea capacității de producție cu 40%, de la verificarea eligibilității până la cererea finală de plată.",
    challenge:
      "Firma lucra pe o linie de fabricație veche de peste 15 ani, cu opriri dese și costuri de mentenanță în creștere. Conducerea știa că există finanțare pentru retehnologizare, dar nu știa dacă investiția se încadrează și nici cum se construiește un dosar care să treacă de evaluare.",
    solution: [
      "Am pornit de la o analiză de eligibilitate a firmei și a investiției, înainte de orice cost pentru client.",
      "Am construit planul de afaceri împreună cu echipa tehnică a firmei, pe cifre verificabile, și am pregătit cererea de finanțare.",
      "După contractare am dus procedurile de achiziție pentru utilaje și am coordonat implementarea până la cererea finală de plată.",
    ],
    phases: ["consultanta", "elaborare", "contractare", "implementare", "monitorizare"],
    results: [
      { label: "Capacitate de producție", value: "+40%" },
      { label: "Utilaje achiziționate", value: "6" },
      { label: "Cereri de plată aprobate", value: "3 din 3" },
    ],
    testimonial: "t1",
    image: null,
    imageAlt: "",
    graphic: "hall",
    demo: true,
  },
  {
    slug: "exemplu-ferma-vegetala",
    title: "Dotarea unei ferme vegetale",
    client: "Beneficiar Demo 02",
    domain: "Agricultură",
    programme: "AFIR",
    year: "2024",
    value: "0,68 mil. €",
    location: "Localitate exemplu",
    duration: "14 luni",
    summary:
      "Achiziția de utilaje agricole și sistem de irigații, incluzând întreaga procedură de achiziție și monitorizarea implementării.",
    challenge:
      "Ferma depindea de ploaie pentru aproape toată suprafața cultivată și închiria utilajele în sezon. Beneficiarul avea nevoie de dotare proprie, dar partea de achiziții publice era cea care îl oprea să depună.",
    solution: [
      "Am verificat eligibilitatea fermei și am stabilit împreună ce investiții au sens pe suprafața existentă.",
      "Am întocmit dosarul și am răspuns la solicitările de clarificări din evaluare.",
      "Am pregătit documentația de achiziție și am dus procedura până la contract, apoi am monitorizat livrarea și montajul.",
    ],
    phases: ["consultanta", "elaborare", "implementare", "monitorizare"],
    results: [
      { label: "Suprafață irigată", value: "120 ha" },
      { label: "Utilaje proprii", value: "4" },
      { label: "Proceduri de achiziție", value: "2" },
    ],
    testimonial: "t2",
    image: null,
    imageAlt: "",
    graphic: "field",
    demo: true,
  },
  {
    slug: "exemplu-centru-logistic",
    title: "Centru logistic regional",
    client: "Client Exemplu 03 SRL",
    domain: "Logistică",
    programme: "PNRR",
    year: "2022",
    value: "2,1 mil. €",
    location: "Localitate exemplu",
    duration: "26 de luni",
    summary:
      "Construcția unui depozit și a infrastructurii aferente, cu coordonarea proiectului tehnic, a avizelor și a corespondenței cu constructorul.",
    challenge:
      "Un proiect cu construcție nouă înseamnă avize, proiect tehnic, constructor, diriginte de șantier și termene care depind unele de altele. Beneficiarul avea terenul și planul, dar nu și pe cineva care să țină toate firele legate.",
    solution: [
      "Am pregătit cererea de finanțare și planul de afaceri pentru construcția depozitului.",
      "După semnarea contractului am coordonat corespondența pe proiectul tehnic și obținerea avizelor.",
      "Pe durata execuției am ținut legătura cu constructorul și dirigintele și am depus raportările și cererile de plată la termen.",
    ],
    phases: ["elaborare", "contractare", "implementare", "monitorizare"],
    results: [
      { label: "Suprafață construită", value: "4.800 mp" },
      { label: "Locuri de muncă noi", value: "22" },
      { label: "Raportări depuse la termen", value: "8 din 8" },
    ],
    testimonial: "t3",
    image: null,
    imageAlt: "",
    graphic: "depot",
    demo: true,
  },
  {
    slug: "exemplu-atelier-prelucrare",
    title: "Extinderea unui atelier de prelucrare",
    client: "Client Exemplu 04 SRL",
    domain: "Producție",
    programme: "POR 2021–2027",
    year: "2024",
    value: "0,45 mil. €",
    location: "Localitate exemplu",
    duration: "12 luni",
    summary:
      "Extinderea spațiului de producție și dotarea cu echipamente de prelucrare, cu sprijin la contestație după prima evaluare.",
    challenge:
      "Prima cerere a firmei, depusă fără consultant, fusese respinsă la evaluare pentru punctaj insuficient. Beneficiarul voia să afle dacă merită să conteste sau să redepună.",
    solution: [
      "Am analizat grila de evaluare și motivele respingerii și am întocmit contestația.",
      "Am completat dosarul cu documentele justificative care lipseau.",
      "După contractare am sprijinit firma la achiziția echipamentelor și la raportări.",
    ],
    phases: ["elaborare", "contractare", "implementare"],
    results: [
      { label: "Contestație", value: "Admisă" },
      { label: "Echipamente noi", value: "3" },
      { label: "Spațiu de producție", value: "+60%" },
    ],
    image: null,
    imageAlt: "",
    graphic: "hall",
    demo: true,
  },
  {
    slug: "exemplu-livada-irigatii",
    title: "Înființarea unei livezi cu sistem de irigații",
    client: "Beneficiar Demo 05",
    domain: "Agricultură",
    programme: "AFIR",
    year: "2023",
    value: "0,32 mil. €",
    location: "Localitate exemplu",
    duration: "16 luni",
    summary:
      "Plantarea unei livezi noi și montarea sistemului de irigații prin picurare, cu planificare financiară pe toată durata proiectului.",
    challenge:
      "O livadă nouă produce abia după câțiva ani, așa că planul de afaceri trebuia să arate clar cum se susține ferma până atunci. Beneficiarul avea nevoie și de un calendar realist pentru plantare și montaj.",
    solution: [
      "Am construit planul de afaceri pe un orizont care acoperă anii fără producție.",
      "Am întocmit un plan financiar și de timp care a ținut cont de sezonul de plantare.",
      "Am coordonat informarea și publicitatea proiectului și am depus cererea de plată.",
    ],
    phases: ["consultanta", "elaborare", "implementare", "monitorizare"],
    results: [
      { label: "Suprafață plantată", value: "8 ha" },
      { label: "Sistem de irigații", value: "Prin picurare" },
      { label: "Cerere de plată", value: "Aprobată" },
    ],
    image: null,
    imageAlt: "",
    graphic: "field",
    demo: true,
  },
  {
    slug: "exemplu-depozit-frigorific",
    title: "Depozit frigorific pentru produse agricole",
    client: "Client Exemplu 06 SRL",
    domain: "Logistică",
    programme: "PNRR",
    year: "2025",
    value: "1,6 mil. €",
    location: "Localitate exemplu",
    duration: "22 de luni",
    summary:
      "Construcția unui depozit frigorific și dotarea lui, cu finanțare bancară pentru cofinanțare și modificări la contractul de finanțare.",
    challenge:
      "Beneficiarul avea nevoie de credit bancar pentru partea de cofinanțare, iar banca și autoritatea de finanțare cereau documente diferite, în momente diferite. Pe parcurs, prețurile echipamentelor au crescut.",
    solution: [
      "Am pregătit corespondența cu banca pentru creditul de cofinanțare.",
      "Am întocmit actul adițional la contractul de finanțare după creșterea prețurilor.",
      "Am monitorizat execuția și am arhivat și predat proiectul la final.",
    ],
    phases: ["contractare", "implementare", "monitorizare"],
    results: [
      { label: "Capacitate de stocare", value: "2.000 t" },
      { label: "Acte adiționale", value: "1" },
      { label: "Proiect predat", value: "Arhivat complet" },
    ],
    image: null,
    imageAlt: "",
    graphic: "depot",
    demo: true,
  },
];

export function getProject(slug) {
  return proiecte.find((p) => p.slug === slug);
}

export default proiecte;
