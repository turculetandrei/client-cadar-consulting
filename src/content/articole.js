// Articles — one list, read by /articole and every /articole/[slug] page.
//
// ┌──────────────────────────────────────────────────────────────────────┐
// │  DEMO CONTENT — MUST BE REPLACED BEFORE LAUNCH                       │
// │                                                                      │
// │  These four articles were WRITTEN BY US to fill the layout. The      │
// │  client has not read them. Each is flagged `demo: true`, which       │
// │  renders a badge in the list, a banner on the article page and a     │
// │  `noindex` tag.                                                      │
// │                                                                      │
// │  They stay deliberately general: no deadlines, percentages, budgets  │
// │  or eligibility rules of any real programme. Advice like that is     │
// │  believed even with a badge next to it, and it goes out of date.     │
// │  Keep it that way until the client writes or approves the text.      │
// └──────────────────────────────────────────────────────────────────────┘
//
// `body` is a list of blocks rendered by src/components/articole/ArticleBody.jsx:
//   { type: "p", text }        paragraph
//   { type: "h2", text }       sub-heading
//   { type: "list", items }    bulleted list
//   { type: "quote", text }    pull quote
//
// `date` is ISO (YYYY-MM-DD). The list is sorted newest first when read, so
// entries can be added in any order.

// Heading and intro for /articole. Written by us, not the client — shown
// with the "text propus" tag.
export const intro = {
  title: "Articole",
  lead: "Ghiduri și explicații despre fondurile nerambursabile, pe înțelesul oricui.",
};

const articole = [
  {
    slug: "exemplu-verificare-eligibilitate",
    title: "Ce verificăm la prima discuție despre un proiect",
    excerpt:
      "Înainte de orice dosar, stabilim dacă firma și investiția se potrivesc cu o linie de finanțare. Iată ce întrebăm și de ce.",
    date: "2026-06-12",
    author: "Echipa Cadar Consulting",
    category: "Ghiduri",
    cover: null,
    coverAlt: "",
    graphic: "dossier",
    body: [
      {
        type: "p",
        text: "Prima consultanță este gratuită și are un singur scop: să aflăm, împreună cu dvs., dacă merită să mergem mai departe. Un dosar construit pe o investiție neeligibilă costă timp și bani fără șanse reale de finanțare.",
      },
      { type: "h2", text: "Despre firmă" },
      {
        type: "p",
        text: "Ne uităm la forma de organizare, la vechime, la domeniul de activitate și la situația financiară. Fiecare program are propriile condiții, iar unele firme se califică pentru o linie de finanțare și nu pentru alta.",
      },
      { type: "h2", text: "Despre investiție" },
      {
        type: "list",
        items: [
          "Ce anume vreți să finanțați: construcție, utilaje, echipamente, servicii",
          "Unde se face investiția și dacă aveți deja terenul sau spațiul",
          "Ce valoare estimați și cât puteți acoperi din surse proprii",
          "În cât timp aveți nevoie ca investiția să fie funcțională",
        ],
      },
      {
        type: "p",
        text: "La final vă spunem direct ce am găsit: dacă există o linie de finanțare potrivită, ce ar presupune dosarul și ce documente ar trebui pregătite.",
      },
    ],
    demo: true,
  },
  {
    slug: "exemplu-plan-de-afaceri",
    title: "Planul de afaceri: de ce contează cifrele verificabile",
    excerpt:
      "Evaluatorii citesc zeci de planuri de afaceri. Cele care trec sunt cele în care fiecare cifră are o sursă.",
    date: "2026-05-03",
    author: "Echipa Cadar Consulting",
    category: "Ghiduri",
    cover: null,
    coverAlt: "",
    graphic: "hall",
    body: [
      {
        type: "p",
        text: "Planul de afaceri este partea din dosar care explică de ce investiția are sens. Nu este un exercițiu de optimism, ci un calcul pe care evaluatorul trebuie să îl poată urmări pas cu pas.",
      },
      { type: "h2", text: "De unde vin cifrele" },
      {
        type: "p",
        text: "Pornim de la situațiile financiare ale firmei și de la oferte reale de preț pentru ce urmează să cumpărați. Estimările de vânzări se leagă de capacitatea nouă și de piața pe care o aveți deja.",
      },
      {
        type: "quote",
        text: "Un plan de afaceri bun răspunde la întrebări înainte ca evaluatorul să le pună.",
      },
      { type: "h2", text: "Ce greșeli vedem des" },
      {
        type: "list",
        items: [
          "Creșteri de vânzări care nu se leagă de nimic concret",
          "Costuri de funcționare lăsate pe dinafară",
          "Cifre care nu se potrivesc între anexe",
        ],
      },
    ],
    demo: true,
  },
  {
    slug: "exemplu-achizitii-beneficiari-privati",
    title: "Achizițiile într-un proiect finanțat: pe scurt",
    excerpt:
      "Și beneficiarii privați trebuie să respecte reguli de achiziție. Pe scurt, ce înseamnă asta în practică.",
    date: "2026-03-18",
    author: "Echipa Cadar Consulting",
    category: "Implementare",
    cover: null,
    coverAlt: "",
    graphic: "depot",
    body: [
      {
        type: "p",
        text: "Odată semnat contractul de finanțare, cumpărăturile din proiect nu se mai fac ca de obicei. Fiecare achiziție urmează o procedură, iar documentele ei ajung în dosarul de achiziție.",
      },
      { type: "h2", text: "Ce presupune o procedură" },
      {
        type: "list",
        items: [
          "Alegerea procedurii potrivite pentru valoarea și tipul achiziției",
          "Pregătirea documentației și publicarea anunțului",
          "Evaluarea ofertelor și semnarea contractului",
          "Păstrarea tuturor documentelor pentru verificare",
        ],
      },
      {
        type: "p",
        text: "Partea aceasta sperie cei mai mulți beneficiari. De aceea o preluăm noi, de la alegerea procedurii până la contract și dosar.",
      },
    ],
    demo: true,
  },
  {
    slug: "exemplu-dupa-semnarea-contractului",
    title: "Ce urmează după semnarea contractului de finanțare",
    excerpt:
      "Semnarea contractului nu este finalul, ci începutul implementării. O privire asupra etapelor care urmează.",
    date: "2026-01-27",
    author: "Echipa Cadar Consulting",
    category: "Implementare",
    cover: null,
    coverAlt: "",
    graphic: "field",
    body: [
      {
        type: "p",
        text: "Mulți beneficiari răsuflă ușurați la semnarea contractului. E un moment important, dar de aici începe partea cea mai lungă a proiectului: implementarea.",
      },
      { type: "h2", text: "Etapele implementării" },
      {
        type: "list",
        items: [
          "Planificarea financiară și de timp a proiectului",
          "Achizițiile, cu toate procedurile lor",
          "Informarea și publicitatea proiectului",
          "Raportările periodice și cererile de plată",
        ],
      },
      {
        type: "p",
        text: "Fiecare dintre ele are termene și documente proprii. Un termen ratat poate întârzia plata, așa că le ținem într-un calendar comun cu beneficiarul de la prima zi.",
      },
    ],
    demo: true,
  },
];

export function getArticle(slug) {
  return articole.find((a) => a.slug === slug);
}

export function sortedArticles() {
  return [...articole].sort((a, b) => b.date.localeCompare(a.date));
}

export default articole;
