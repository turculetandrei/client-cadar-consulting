// The client's brief frames their work as five stages. Phases 02–05 hold the
// 22 contract services from the live site verbatim; phase 01 uses the wording
// from the existing "Prima Consultanță Gratuită" block, which is real copy
// rather than newly written.
//
// Phase 04 deliberately carries 10 of the 22 — the client's own framing folds
// procurement into implementation. Their model, kept as they set it out.
const phases = [
  {
    id: "consultanta",
    step: "01",
    title: "Consultanță și identificare",
    summary: "Stabilim dacă firma și investiția sunt eligibile, înainte de orice cost.",
    items: [
      "Identificarea nevoilor companiei",
      "Verificarea eligibilității firmei și a investiției",
    ],
  },
  {
    id: "elaborare",
    step: "02",
    title: "Elaborarea proiectului",
    summary: "Construim dosarul, planul de afaceri și răspundem la clarificări.",
    items: [
      "Consiliere elaborare proiect",
      "Asistență la achiziția altor servicii necesare pentru elaborarea proiectului",
      "Întocmire dosar cerere de finanțare și plan de afaceri",
      "Răspuns la solicitările de clarificări",
      "Întocmirea unei contestații",
    ],
  },
  {
    id: "contractare",
    step: "03",
    title: "Depunere și contractare",
    summary: "Depunem documentele și ducem proiectul până la semnarea contractului.",
    items: [
      "Transmitere documente pentru contractare",
      "Modificări la contractul de finanțare",
      "Finanțare bancară - corespondență proiect",
    ],
  },
  {
    id: "implementare",
    step: "04",
    title: "Implementare",
    summary: "Derulăm achizițiile și coordonăm execuția, de la procedură la publicitate.",
    items: [
      "Alegerea procedurii de achiziție",
      "Pregătirea documentației pentru lansarea achiziției",
      "Consultanță la derularea procedurii de achiziție",
      "Contract de achiziție",
      "Dosar de achiziție",
      "Modificările contractului de achiziție",
      "Planificare financiară și de timp",
      "Consiliere implementare",
      "Informare și publicitate proiect",
      "Proiect tehnic - corespondență proiect",
    ],
  },
  {
    id: "monitorizare",
    step: "05",
    title: "Monitorizare",
    summary: "Raportăm, depunem cererea de plată și predăm proiectul arhivat.",
    items: [
      "Monitorizare proiect și raportări în perioada de implementare",
      "Corespondență cu constructor, diriginte, ș.a.",
      "Cerere de plată",
      "Arhivare și predare proiect",
    ],
  },
];

// The 22 contract services exactly as the previous site listed them, in its
// original order. Kept so the regrouping above can be proven to be a reorder
// rather than a rewrite — and so it can be reverted without re-transcribing.
const standardOriginalOrder = [
  "Consiliere elaborare proiect",
  "Asistență la achiziția altor servicii necesare pentru elaborarea proiectului",
  "Întocmire dosar cerere de finanțare și plan de afaceri",
  "Răspuns la solicitările de clarificări",
  "Întocmirea unei contestații",
  "Transmitere documente pentru contractare",
  "Alegerea procedurii de achiziție",
  "Pregătirea documentației pentru lansarea achiziției",
  "Consultanță la derularea procedurii de achiziție",
  "Contract de achiziție",
  "Dosar de achiziție",
  "Modificările contractului de achiziție",
  "Planificare financiară și de timp",
  "Consiliere implementare",
  "Informare și publicitate proiect",
  "Proiect tehnic - corespondență proiect",
  "Finanțare bancară - corespondență proiect",
  "Modificări la contractul de finanțare",
  "Monitorizare proiect și raportări în perioada de implementare",
  "Corespondență cu constructor, diriginte, ș.a.",
  "Cerere de plată",
  "Arhivare și predare proiect",
];

const optional = [
  "Întocmire documentație pentru obținere avize",
  "Obținere avize, autorizații",
  "Obținere diverse documente justificative necesare pentru proiect",
  "Negocierea prețurilor cu diverși prestatori sau furnizori",
  "Proiect tehnic - verificare, completări, definitivare, depunere",
  "Finanțare bancară - servicii suplimentare",
  "Modificări suplimentare la contractul de finanțare",
  "Cerere de plată - obținere documente justificative",
  "Definitivare cartea construcției",
  "Obținere avize finale și autorizații",
  "Curierat / deplasări suplimentare",
  "Urmărire contracte de bunuri, servicii, lucrări",
  "Deplasări în teren",
  "Alte servicii de consultanță necesare proiectului solicitate de client",
];

const servicii = {
  eyebrow: "Servicii",
  title: "Servicii incluse standard în contractul de consultanță",
  optionalTitle: "Servicii opționale care pot fi prestate",
  phases,
  optional,
  standardOriginalOrder,
};

export default servicii;

// The "Cum lucrăm" band shows these same phases at a high level.
export const proces = {
  eyebrow: "Cum lucrăm",
  title: "De la prima analiză până la predarea proiectului",
};
