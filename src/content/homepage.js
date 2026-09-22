// Content for the sections the client's sitemap added.
//
// PLACEHOLDER DISCIPLINE: every entry the client has not supplied is written
// as an obvious example — "Proiect exemplu", "[completează …]". Nothing here
// invents a client name, a funding figure, a person or a quote. A fabricated
// testimonial or statistic on a real company's site is worse than a visible
// gap, and tests/content.test.js fails the suite if a plausible-looking
// identifier appears anywhere in this directory.
//
// Search for "completează" to find everything still outstanding.

const PENDING = "[completează]";

export const trust = {
  eyebrow: "De ce Cadar",
  title: "Ce primiți de la prima discuție",
  items: [
    {
      id: "experienta",
      label: "Experiență",
      // No source copy exists for this one. It is also the item that most
      // wants a real number — years active, or projects delivered.
      body: `[completează: ani de activitate sau număr de proiecte]`,
      pending: true,
    },
    {
      id: "expertiza",
      label: "Expertiză",
      body: "Consultanță adaptată nevoilor specifice ale fiecărui client, asigurând o abordare precisă și eficientă.",
    },
    {
      id: "abordare",
      label: "Abordare",
      body: "Prin analize amănunțite și comunicare clară, garantăm înțelegerea completă a procesului și rezolvarea îndoielilor.",
    },
    {
      id: "asistenta",
      label: "Asistență",
      body: "Soluții personalizate și asistență constantă pentru succesul în obținerea finanțării.",
    },
  ],
};

export const proiecte = {
  eyebrow: "Proiecte",
  title: "Proiecte finanțate cu sprijinul Cadar Consulting",
  body: "Exemple din proiectele pe care le-am însoțit de la eligibilitate până la predare.",
  cta: "Ai un proiect similar?",
  // Three example cards. The client supplies the real ones.
  items: [
    {
      id: "exemplu-1",
      title: "Proiect exemplu 01",
      domain: PENDING,
      programme: PENDING,
      year: PENDING,
      value: PENDING,
      summary: "[completează: ce a urmărit proiectul și ce rezultat a avut]",
      pending: true,
    },
    {
      id: "exemplu-2",
      title: "Proiect exemplu 02",
      domain: PENDING,
      programme: PENDING,
      year: PENDING,
      value: PENDING,
      summary: "[completează: ce a urmărit proiectul și ce rezultat a avut]",
      pending: true,
    },
    {
      id: "exemplu-3",
      title: "Proiect exemplu 03",
      domain: PENDING,
      programme: PENDING,
      year: PENDING,
      value: PENDING,
      summary: "[completează: ce a urmărit proiectul și ce rezultat a avut]",
      pending: true,
    },
  ],
};

export const rezultate = {
  eyebrow: "Rezultate",
  title: "Cifrele din spatele proiectelor",
  // Every one of these must come from the client. Inventing a funding total
  // for a real consultancy would be a published falsehood.
  items: [
    { id: "proiecte", value: PENDING, label: "Proiecte depuse", pending: true },
    { id: "finantare", value: PENDING, label: "Finanțare atrasă", pending: true },
    { id: "rata", value: PENDING, label: "Rată de succes", pending: true },
    { id: "ani", value: PENDING, label: "Ani de activitate", pending: true },
  ],
};

export const echipa = {
  eyebrow: "Echipa",
  title: "Oamenii din spatele proiectelor",
  body: "[completează: o frază despre echipă]",
  items: [
    { id: "p1", name: "[completează numele]", role: "[completează rolul]", pending: true },
    { id: "p2", name: "[completează numele]", role: "[completează rolul]", pending: true },
    { id: "p3", name: "[completează numele]", role: "[completează rolul]", pending: true },
  ],
};

export const testimoniale = {
  eyebrow: "Testimoniale",
  title: "Ce spun clienții",
  items: [
    { id: "t1", quote: "[completează testimonialul]", author: "[completează]", company: "[completează]", pending: true },
    { id: "t2", quote: "[completează testimonialul]", author: "[completează]", company: "[completează]", pending: true },
    { id: "t3", quote: "[completează testimonialul]", author: "[completează]", company: "[completează]", pending: true },
  ],
};

export const clienti = {
  title: "Au lucrat cu noi",
  items: [
    { id: "c1", name: "[completează]", pending: true },
    { id: "c2", name: "[completează]", pending: true },
    { id: "c3", name: "[completează]", pending: true },
    { id: "c4", name: "[completează]", pending: true },
  ],
};

export const finalCta = {
  title: "Ai un proiect în minte?",
  body: "Prima consultanță este gratuită. Verificăm împreună eligibilitatea firmei și a investiției.",
  cta: "Solicită o discuție",
};
