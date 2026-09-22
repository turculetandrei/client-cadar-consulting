"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * The phase elevation — the page's signature piece.
 *
 * Drawn as a technical elevation rather than a generic step list, because the
 * client's own services are construction-adjacent (cartea construcției,
 * proiect tehnic, avize) — their clients are building things with EU money.
 *
 * A gold rule draws itself through the stations as the section scrolls.
 * Horizontal on desktop, vertical on mobile.
 *
 * Reduced motion: the rule renders complete and static. No draw, no springs.
 */
// Tailwind only emits classes it can see as literals, so the column count
// is a lookup rather than an interpolation.
const COLS = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

export default function PhaseTrack({ phases }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.55"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const drawn = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-14 md:mt-20">
      {/* ── the rule ───────────────────────────────────────────────── */}
      {/* Desktop: horizontal, sits behind the station row. */}
      <div
        aria-hidden="true"
        className="border-line absolute left-0 right-0 top-[1.125rem] hidden border-t lg:block"
      />
      <motion.div
        aria-hidden="true"
        className="bg-accent absolute left-0 top-[1.125rem] hidden h-px origin-left lg:block lg:right-0"
        style={{ scaleX: reduced ? 1 : drawn }}
      />

      {/* Mobile/tablet: vertical, runs down the left gutter. */}
      <div
        aria-hidden="true"
        className="border-line absolute bottom-0 left-[1.125rem] top-0 border-l lg:hidden"
      />
      <motion.div
        aria-hidden="true"
        className="bg-accent absolute bottom-0 left-[1.125rem] top-0 w-px origin-top lg:hidden"
        style={{ scaleY: reduced ? 1 : drawn }}
      />

      {/* ── stations ───────────────────────────────────────────────── */}
      {/* Column count follows the data, so adding or removing a phase cannot
          silently wrap a station onto a second row and orphan it from the
          rule — which is exactly what happened at four columns with five
          phases. */}
      {/* Literal class names, because Tailwind cannot see an interpolated one
          and would not emit it. */}
      <ol className={`relative grid gap-12 lg:gap-6 ${COLS[phases.length] ?? "lg:grid-cols-4"}`}>
        {phases.map((phase, i) => (
          <Station
            key={phase.id}
            phase={phase}
            index={i}
            total={phases.length}
            progress={drawn}
            reduced={reduced}
          />
        ))}
      </ol>
    </div>
  );
}

function Station({ phase, index, total, progress, reduced }) {
  // Each station lights up as the rule reaches it.
  const at = total > 1 ? index / (total - 1) : 0;
  const lit = useTransform(progress, (p) => (reduced || p >= at - 0.02 ? 1 : 0.55));

  return (
    <li className="relative pl-12 lg:pl-0">
      {/* Station marker, sitting on the rule. */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: lit }}
        className="bg-surface border-accent absolute left-[0.5rem] top-0 flex size-5 items-center justify-center rounded-full border-2 lg:left-0 lg:top-[0.375rem]"
      >
        <span className="bg-accent block size-1.5 rounded-full" />
      </motion.span>

      <motion.div style={{ opacity: lit }} className="lg:pt-12">
        {/* Dimension callout — the annotation layer that sells the drawing. */}
        <span className="text-accent font-mono block text-xs tracking-[0.2em]">
          {phase.step}
        </span>

        {/* Fixed two-line block so summaries align across stations regardless
            of how each title wraps. */}
        <h3 className="text-h3 text-brand mt-2 font-medium text-balance lg:min-h-16">
          {phase.title}
        </h3>

        <p className="text-muted mt-2 text-sm leading-relaxed">{phase.summary}</p>

        <span className="text-muted/80 font-mono mt-4 block text-xs tracking-[0.12em]">
          ╎ {phase.items.length} servicii
        </span>
      </motion.div>
    </li>
  );
}
