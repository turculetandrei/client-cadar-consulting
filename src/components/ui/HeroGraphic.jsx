/**
 * The hero's signature drawing.
 *
 * It is a single technical sheet that states the whole proposition at a
 * glance: on the left a dashed PLOT — the idea, not yet built — and on the
 * right the same site drawn as a finished ELEVATION in solid gold. Between
 * them runs a dimension axis with the five phase ticks, which is literally
 * the work Cadar does to get from one to the other.
 *
 * Every element is drawn from the client's own material: the five phases
 * come from their service list, and the building is there because their
 * clients build things with EU money (cartea construcției, proiect tehnic,
 * avize). It is a blueprint, not decoration.
 *
 * The linework draws itself in on load via CSS stroke-dashoffset — no JS, so
 * this stays a server component, and `prefers-reduced-motion` is handled by
 * the global reset in globals.css.
 */
export default function HeroGraphic({ className = "" }) {
  return (
    <svg
      viewBox="0 0 900 620"
      className={`size-full ${className}`}
      role="img"
      aria-label="Schemă tehnică: de la planul inițial la proiectul finalizat, prin cele cinci etape de lucru"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="hg-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.14" />
        </pattern>
      </defs>

      <g className="text-accent">
        <rect width="900" height="620" fill="url(#hg-grid)" />

        {/* ── LEFT: the plot as proposed — dashed, unbuilt ─────────── */}
        <g className="hg-draw hg-d1" opacity="0.55">
          <path
            d="M70 430 L250 380 L330 420 L150 472 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="7 6"
          />
          <path d="M150 472V330M70 430V292M250 380V244M330 420V286" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" opacity="0.7" />
          <path
            d="M70 292 L250 244 L330 286 L150 330 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="7 6"
          />
        </g>

        {/* ── RIGHT: the same site, built ───────────────────────────── */}
        <g className="hg-draw hg-d2">
          {/* Main hall, pitched roof */}
          <path d="M520 448V300l86-52 86 52v148" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          {/* Secondary volume */}
          <path d="M692 448V336l68-40 68 40v112" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.8" />
          {/* Ground line, extending past both volumes */}
          <path d="M470 448h410" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* Openings */}
          <path d="M556 448v-62h34v62M622 448v-62h34v62" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
          <path d="M724 448v-46h26v46M776 448v-46h26v46" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.5" />
          {/* Ridge and height marks */}
          <path d="M606 248v-34M760 296v-26" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <path d="M598 214h16M752 270h16" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        </g>

        {/* ── the transition: proposal → built ──────────────────────── */}
        <g className="hg-draw hg-d3" opacity="0.8">
          <path d="M360 372h118" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 7" />
          <path d="M470 372l-13-7v14z" fill="currentColor" />
        </g>

        {/* ── BASE: the dimension axis, five phase ticks ────────────── */}
        <g className="hg-draw hg-d4">
          <path d="M70 540h760" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.75" />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 70 + i * 190;
            return (
              <g key={i}>
                <path d={`M${x} 528v24`} fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.75" />
                <circle cx={x} cy={540} r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text
                  x={x}
                  y={578}
                  textAnchor="middle"
                  fill="currentColor"
                  opacity="0.85"
                  style={{ font: "500 13px var(--font-mono)", letterSpacing: "0.18em" }}
                >
                  {`0${i + 1}`}
                </text>
              </g>
            );
          })}
          {/* Closing tick at the far end — the handover. */}
          <path d="M830 528v24" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.75" />
        </g>

        {/* ── title block, as on a real drawing sheet ───────────────── */}
        <g className="hg-draw hg-d5" opacity="0.6">
          <path d="M70 92h250v54H70z" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M70 122h250M188 92v54" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />
          <text x={82} y={112} fill="currentColor" style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.2em" }}>
            FONDURI
          </text>
          <text x={200} y={112} fill="currentColor" style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.2em" }}>
            NERAMB.
          </text>
          <text x={82} y={140} fill="currentColor" style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.2em" }}>
            ETAPE
          </text>
          <text x={200} y={140} fill="currentColor" style={{ font: "500 11px var(--font-mono)", letterSpacing: "0.2em" }}>
            01 — 05
          </text>
        </g>
      </g>
    </svg>
  );
}
