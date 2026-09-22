/**
 * Drawn graphics for the image regions, in the site's technical-elevation
 * language. These are real designed artwork, not grey boxes — the client has
 * no photography, and a blueprint of the thing a project actually built says
 * more than a stock photo of a handshake would.
 *
 * Each variant is a schematic of its subject: a production hall, an irrigated
 * field, a logistics depot. Portraits are abstract figure constructions, so
 * nothing implies a likeness of a real person.
 *
 * Everything is currentColor + the accent token, so variants inherit the
 * palette and re-skin with it.
 */

function Frame({ children, label }) {
  return (
    <svg
      viewBox="0 0 320 240"
      className="size-full"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="tg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.18" />
        </pattern>
      </defs>
      <rect width="320" height="240" fill="url(#tg-grid)" className="text-accent" />

      {/* Dimension rule along the base — the detail that makes it read as a
          drawing rather than an illustration. */}
      <g className="text-accent" opacity="0.5">
        <path d="M24 214H296" stroke="currentColor" strokeWidth="0.75" />
        <path d="M24 210v8M296 210v8M160 211v6" stroke="currentColor" strokeWidth="0.75" />
      </g>

      {children}
    </svg>
  );
}

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinejoin: "round",
};

function Hall() {
  return (
    <g className="text-accent">
      {/* Pitched-roof industrial hall, elevation */}
      <path d="M40 190V110l60-34 60 34v80" {...STROKE} />
      <path d="M160 190v-56l52-30 52 30v56" {...STROKE} opacity="0.75" />
      <path d="M40 190h224" {...STROKE} />
      {/* Bay divisions and openings */}
      <path d="M64 190v-42h28v42M110 190v-42h28v42" {...STROKE} opacity="0.6" />
      <path d="M186 190v-34h22v34M228 190v-34h22v34" {...STROKE} opacity="0.45" />
      {/* Roof ridge tick */}
      <path d="M100 76v-14M212 104v-12" {...STROKE} opacity="0.5" />
    </g>
  );
}

function Field() {
  return (
    <g className="text-accent">
      {/* Cultivated rows in perspective */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${40 + i * 6} 190 L${96 + i * 26} 120`}
          {...STROKE}
          opacity={0.32 + i * 0.08}
        />
      ))}
      <path d="M40 190h240" {...STROKE} />
      <path d="M96 120h184" {...STROKE} opacity="0.5" />
      {/* Pivot irrigation arm */}
      <circle cx="214" cy="96" r="6" {...STROKE} />
      <path d="M214 96H120M214 96h56" {...STROKE} opacity="0.8" />
      <path d="M150 92v8M180 92v8M240 92v8" {...STROKE} opacity="0.55" />
    </g>
  );
}

function Depot() {
  return (
    <g className="text-accent">
      {/* Long-span depot with loading bays */}
      <path d="M36 190v-72h192v72" {...STROKE} />
      <path d="M36 118l40-26h192l-40 26" {...STROKE} opacity="0.7" />
      <path d="M228 190V92" {...STROKE} opacity="0.7" />
      <path d="M36 190h248" {...STROKE} />
      {/* Loading bays */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${56 + i * 44} 190v-30h30v30`} {...STROKE} opacity="0.6" />
      ))}
      {/* Yard marking */}
      <path d="M244 190v-22h34" {...STROKE} opacity="0.4" />
    </g>
  );
}

// Abstract figure constructions — deliberately not likenesses of anyone.
// The three differ in head size, shoulder span and construction geometry, so
// a row of them reads as three people rather than one drawing repeated.
const FIGURES = [
  { head: 30, span: 62, drop: 24, guide: "circle" },
  { head: 26, span: 74, drop: 16, guide: "square" },
  { head: 34, span: 54, drop: 30, guide: "diagonal" },
];

function Portrait({ seed = 0 }) {
  const f = FIGURES[seed % FIGURES.length];
  const cy = 96 + f.drop - 24;

  return (
    <g className="text-accent">
      {/* Construction guide — a different one per figure. */}
      {f.guide === "circle" && <circle cx="160" cy={cy} r={f.head + 18} {...STROKE} opacity="0.22" />}
      {f.guide === "square" && (
        <rect
          x={160 - f.head - 16}
          y={cy - f.head - 16}
          width={(f.head + 16) * 2}
          height={(f.head + 16) * 2}
          {...STROKE}
          opacity="0.22"
        />
      )}
      {f.guide === "diagonal" && (
        <path
          d={`M${160 - f.head - 20} ${cy + f.head + 20}L${160 + f.head + 20} ${cy - f.head - 20}M${160 - f.head - 20} ${cy - f.head - 20}L${160 + f.head + 20} ${cy + f.head + 20}`}
          {...STROKE}
          opacity="0.2"
        />
      )}

      <path d={`M160 ${cy - f.head - 26}v${f.head * 2 + 52}M${160 - f.head - 26} ${cy}h${(f.head + 26) * 2}`} {...STROKE} opacity="0.28" />

      <circle cx="160" cy={cy} r={f.head} {...STROKE} />
      <path
        d={`M${160 - f.span} 206v-${f.drop}a${f.span} ${f.span} 0 0 1 ${f.span * 2} 0v${f.drop}`}
        {...STROKE}
        opacity="0.9"
      />
      <path d={`M${160 - 22} 206v-${f.drop + 10}M${160 + 22} 206v-${f.drop + 10}`} {...STROKE} opacity="0.4" />
    </g>
  );
}

function Dossier() {
  // The funding file itself — three stacked sheets, annotated and stamped.
  // It is the thing Cadar actually produces, so it earns the Despre slot
  // better than a generic illustration would.
  const sheet = (x, y, o) => (
    <g opacity={o}>
      <path d={`M${x} ${y}h108v146H${x}z`} {...STROKE} />
      <path d={`M${x + 14} ${y + 26}h64M${x + 14} ${y + 44}h80M${x + 14} ${y + 62}h52`} {...STROKE} opacity="0.55" />
      <path d={`M${x + 14} ${y + 88}h80M${x + 14} ${y + 106}h58`} {...STROKE} opacity="0.4" />
    </g>
  );

  return (
    <g className="text-accent">
      {sheet(48, 28, 0.35)}
      {sheet(66, 46, 0.6)}
      {sheet(84, 64, 1)}

      {/* Approval mark on the top sheet */}
      <circle cx="206" cy="150" r="22" {...STROKE} opacity="0.85" />
      <path d="M196 150l7 8 14-17" {...STROKE} strokeWidth="1.75" />

      {/* Dimension callouts down the right edge */}
      <path d="M236 64v146M230 64h12M230 210h12" {...STROKE} opacity="0.45" />
      <path d="M236 137h20" {...STROKE} opacity="0.3" />
    </g>
  );
}

const VARIANTS = {
  dossier: { node: <Dossier />, label: "Schemă tehnică: dosarul cererii de finanțare" },
  hall: { node: <Hall />, label: "Schemă tehnică: hală de producție" },
  field: { node: <Field />, label: "Schemă tehnică: teren agricol cu irigații" },
  depot: { node: <Depot />, label: "Schemă tehnică: centru logistic" },
  "portrait-a": { node: <Portrait seed={0} />, label: "Portret schematic" },
  "portrait-b": { node: <Portrait seed={1} />, label: "Portret schematic" },
  "portrait-c": { node: <Portrait seed={2} />, label: "Portret schematic" },
};

export default function TechnicalGraphic({ variant = "hall" }) {
  const chosen = VARIANTS[variant] ?? VARIANTS.hall;
  return <Frame label={chosen.label}>{chosen.node}</Frame>;
}
