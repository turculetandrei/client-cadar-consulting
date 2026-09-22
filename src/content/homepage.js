// Content for the sections the client's sitemap added.
//
// ┌──────────────────────────────────────────────────────────────────────┐
// │  DEMO CONTENT — MUST BE REPLACED BEFORE LAUNCH                       │
// │                                                                      │
// │  Everything marked `demo: true` below is INVENTED. The numbers, the  │
// │  projects and the people are not real. They exist so the page can be │
// │  shown to the client as a finished design.                           │
// │                                                                      │
// │  Every demo entry renders with a visible "exemplu" / "date demo"     │
// │  badge, and tests/content.test.js fails if that flag is removed      │
// │  while the invented values remain. Do not strip the flags to tidy    │
// │  the page up — that is precisely how fiction ships as fact.          │
// │                                                                      │
// │  Company names use an obvious pattern (Client Exemplu SRL,           │
// │  Beneficiar Demo 02) and people carry the surname "Exemplu", so no   │
// │  value here resolves to a real, searchable company or person.        │
// └──────────────────────────────────────────────────────────────────────┘
//
// Items marked `pending: true` with a `[completează]` value are still
// genuinely empty — search for "completează" to find them.

const PENDING = "[completează]";

export const trust = {
  eyebrow: "De ce Cadar",
  title: "Ce primiți de la prima discuție",
  items: [
    {
      id: "experienta",
      label: "Experiență",
      body: "12 ani de activitate în consultanță pentru fonduri nerambursabile, în proiecte de producție, agricultură și infrastructură.",
      demo: true,
    },
    // These three are the client's own value propositions, restored
    // WORD-FOR-WORD from cadarconsulting.ro. An earlier pass shortened the
    // headings and reworded the bodies to fit a four-item band; that was an
    // edit to client copy we had no mandate to make. Do not trim them again.
    {
      id: "expertiza",
      label: "Expertiză Personalizată",
      body: "Cadar Consulting oferă consultanță adaptată nevoilor specifice ale fiecărui client, asigurând o abordare precisă și eficientă.",
    },
    {
      id: "abordare",
      label: "Angajament pentru Claritate și Detaliu",
      body: "Prin analize amănunțite și comunicare clară, compania garantează înțelegerea completă a procesului și rezolvarea îndoielilor clientului.",
    },
    {
      id: "asistenta",
      label: "Soluții Customizate și Asistență Continuă",
      body: "Cadar Consulting se dedică rezolvării provocărilor clienților cu soluții personalizate și asistență constantă pentru succesul în obținerea finanțării.",
    },
  ],
};

export const proiecte = {
  eyebrow: "Proiecte",
  title: "Proiecte finanțate cu sprijinul Cadar Consulting",
  body: "Exemple din proiectele pe care le-am însoțit de la eligibilitate până la predare.",
  cta: "Ai un proiect similar?",
  items: [
    {
      id: "exemplu-1",
      title: "Modernizarea unei hale de producție",
      client: "Client Exemplu SRL",
      domain: "Producție",
      programme: "POR 2021–2027",
      year: "2023",
      value: "1,2 mil. €",
      summary:
        "Retehnologizarea liniei de fabricație și creșterea capacității de producție cu 40%, de la verificarea eligibilității până la cererea finală de plată.",
      image: null,
      imageAlt: "",
      graphic: "hall",
      demo: true,
    },
    {
      id: "exemplu-2",
      title: "Dotarea unei ferme vegetale",
      client: "Beneficiar Demo 02",
      domain: "Agricultură",
      programme: "AFIR",
      year: "2024",
      value: "0,68 mil. €",
      summary:
        "Achiziția de utilaje agricole și sistem de irigații, incluzând întreaga procedură de achiziție și monitorizarea implementării.",
      image: null,
      imageAlt: "",
      graphic: "field",
      demo: true,
    },
    {
      id: "exemplu-3",
      title: "Centru logistic regional",
      client: "Client Exemplu 03 SRL",
      domain: "Logistică",
      programme: "PNRR",
      year: "2022",
      value: "2,1 mil. €",
      summary:
        "Construcția unui depozit și a infrastructurii aferente, cu coordonarea proiectului tehnic, a avizelor și a corespondenței cu constructorul.",
      image: null,
      imageAlt: "",
      graphic: "depot",
      demo: true,
    },
  ],
};

export const echipa = {
  eyebrow: "Echipa",
  title: "Oamenii din spatele proiectelor",
  body: "O echipă mică, care duce fiecare proiect de la prima analiză până la predare.",
  items: [
    {
      id: "p1",
      // Surname "Exemplu" throughout — unmistakably constructed, so no entry
      // here can be mistaken for, or confused with, a real person.
      name: "Andrei Exemplu",
      role: "Consultant senior, fonduri nerambursabile",
      image: null,
      imageAlt: "",
      graphic: "portrait-a",
      demo: true,
    },
    {
      id: "p2",
      name: "Maria Exemplu",
      role: "Coordonator implementare și raportare",
      image: null,
      imageAlt: "",
      graphic: "portrait-b",
      demo: true,
    },
    {
      id: "p3",
      name: "Radu Exemplu",
      role: "Specialist achiziții și avize",
      image: null,
      imageAlt: "",
      graphic: "portrait-c",
      demo: true,
    },
  ],
};

export const finalCta = {
  title: "Ai un proiect în minte?",
  body: "Prima consultanță este gratuită. Verificăm împreună eligibilitatea firmei și a investiției.",
  cta: "Solicită o discuție",
};

export const testimoniale = {
  eyebrow: "Testimoniale",
  title: "Ce spun clienții",
  items: [
    {
      id: "t1",
      // Companies match the three demo projects above, so the two sections
      // read as one consistent fiction rather than two unrelated ones.
      quote:
        "Am știut de la prima discuție ce este eligibil și ce nu. Dosarul a fost depus la termen, iar la solicitările de clarificări au răspuns ei, nu noi.",
      author: "Mihai Exemplu",
      company: "Client Exemplu SRL",
      demo: true,
    },
    {
      id: "t2",
      quote:
        "Partea de achiziții ne speria cel mai mult. Au pregătit documentația și au dus procedura până la contract, fără să trebuiască să învățăm noi regulile.",
      author: "Elena Exemplu",
      company: "Beneficiar Demo 02",
      demo: true,
    },
    {
      id: "t3",
      quote:
        "Au ținut proiectul în mână până la final, inclusiv corespondența cu constructorul și cererea de plată. Raportările au ieșit la timp de fiecare dată.",
      author: "Cristian Exemplu",
      company: "Client Exemplu 03 SRL",
      demo: true,
    },
  ],
};

// ⚠ NU ESTE AFIȘAT NICĂIERI PE SITE.
//
// Secțiunea „Au lucrat cu noi" a fost scoasă din pagină la cererea
// clientului. Conținutul este păstrat aici pentru cazul în care se
// reintroduce, dar `clienti` nu este importat de nicio componentă —
// verifică cu `grep -r clienti src/` înainte să presupui că se vede.
//
// Dacă nu se reintroduce, poate fi șters complet.
export const clienti = {
  title: "Au lucrat cu noi",
  items: [
    { id: "c1", name: PENDING, pending: true },
    { id: "c2", name: PENDING, pending: true },
    { id: "c3", name: PENDING, pending: true },
    { id: "c4", name: PENDING, pending: true },
  ],
};
