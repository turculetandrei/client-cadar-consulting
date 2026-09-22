const phases = [
  {
    id: "elaborare",
    step: "01",
    title: "Elaborare proiect",
    summary: "Analizăm eligibilitatea, construim dosarul și îl depunem.",
    items: [
      "Consiliere elaborare proiect",
      "Asistență la achiziția altor servicii necesare pentru elaborarea proiectului",
      "Întocmire dosar cerere de finanțare și plan de afaceri",
      "Răspuns la solicitările de clarificări",
      "Întocmirea unei contestații",
      "Transmitere documente pentru contractare",
    ],
  },
  {
    id: "achizitii",
    step: "02",
    title: "Achiziții",
    summary: "Alegem procedura, pregătim documentația și derulăm achiziția.",
    items: [
      "Alegerea procedurii de achiziție",
      "Pregătirea documentației pentru lansarea achiziției",
      "Consultanță la derularea procedurii de achiziție",
      "Contract de achiziție",
      "Dosar de achiziție",
      "Modificările contractului de achiziție",
    ],
  },
  {
    id: "implementare",
    step: "03",
    title: "Implementare",
    summary: "Monitorizăm, raportăm și ținem corespondența pe tot parcursul.",
    items: [
      "Planificare financiară și de timp",
      "Consiliere implementare",
      "Informare și publicitate proiect",
      "Proiect tehnic - corespondență proiect",
      "Finanțare bancară - corespondență proiect",
      "Modificări la contractul de finanțare",
      "Monitorizare proiect și raportări în perioada de implementare",
      "Corespondență cu constructor, diriginte, ș.a.",
    ],
  },
  {
    id: "finalizare",
    step: "04",
    title: "Finalizare și predare",
    summary: "Depunem cererea de plată și predăm proiectul arhivat.",
    items: ["Cerere de plată", "Arhivare și predare proiect"],
  },
];

// Original flat order as published on the previous site. Kept so the phased
// presentation can be reverted without re-transcribing the copy. See spec §7.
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
  // {count} is replaced with servicii.optional.length at render time.
  optionalToggle: "Vezi toate serviciile opționale ({count})",
  phases,
  optional,
  standardOriginalOrder,
};

// The "Cum lucrăm" band shows these same four phases at a high level.
// Kept here rather than in the component so final copy stays a content edit.
export const proces = {
  eyebrow: "Cum lucrăm",
  title: "De la prima analiză până la predarea proiectului",
};

export default servicii;
