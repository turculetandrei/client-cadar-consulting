"use client";

import { useCallback, useRef, useState } from "react";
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
  // One open station at a time. Hover drives it on pointer devices, tap and
  // keyboard drive it everywhere — same state, so the two never disagree.
  const [openId, setOpenId] = useState(null);
  const open = useCallback((id) => setOpenId(id), []);
  const close = useCallback(() => setOpenId(null), []);
  const toggle = useCallback((id) => setOpenId((cur) => (cur === id ? null : id)), []);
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
            isOpen={openId === phase.id}
            onOpen={open}
            onClose={close}
            onToggle={toggle}
          />
        ))}
      </ol>
    </div>
  );
}

function Station({ phase, index, total, progress, reduced, isOpen, onOpen, onClose, onToggle }) {
  // Each station lights up as the rule reaches it.
  const at = total > 1 ? index / (total - 1) : 0;
  const lit = useTransform(progress, (p) => (reduced || p >= at - 0.02 ? 1 : 0.55));

  // Set while a real mouse is hovering, so a click on an already-open
  // station does not close what hover just opened.
  const hoveredByMouse = useRef(false);

  const panelId = `phase-detail-${phase.id}`;
  // Three is enough to show what a phase contains without turning the band
  // into the Services section, which sits directly below it anyway.
  const preview = phase.items.slice(0, 3);
  const rest = phase.items.length - preview.length;

  return (
    <li
      className="relative pl-12 lg:pl-0"
      // Hover opens on MOUSE only. Touch devices emit emulated mouse events
      // after a tap, so without the pointerType filter a tap would open via
      // hover and then immediately close via the click handler below — the
      // panel would flash and vanish on every phone.
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveredByMouse.current = true;
        onOpen(phase.id);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hoveredByMouse.current = false;
        onClose();
      }}
    >
      {/* Station marker, sitting on the rule. */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: lit }}
        className={`bg-surface border-accent absolute left-[0.5rem] top-0 flex size-5 items-center justify-center rounded-full border-2 transition-transform duration-200 ease-out lg:left-0 lg:top-[0.375rem] ${
          isOpen ? "scale-125" : ""
        }`}
      >
        <span className="bg-accent block size-1.5 rounded-full" />
      </motion.span>

      <motion.div style={{ opacity: lit }} className="lg:pt-12">
        {/* Dimension callout — the annotation layer that sells the drawing. */}
        <span className="text-label font-mono block text-xs tracking-[0.2em]">{phase.step}</span>

        {/* Button inside the heading is the standard disclosure pattern: it
            keeps the document outline intact while giving keyboard and touch
            users the same affordance hover gives a mouse. */}
        <h3 className="text-h3 mt-2 font-medium text-balance lg:min-h-16">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => {
              if (hoveredByMouse.current) return; // mouse already has hover
              onToggle(phase.id);
            }}
            onKeyDown={(e) => e.key === "Escape" && onClose()}
            // Full width and 44px min: on touch this button IS the tap
            // target for the whole station, so it has to be comfortably
            // hittable rather than just as tall as one line of text.
            // Open/hover used to recolour this title to gold. On the white
            // band that measured 2.31:1 at 25.6px, against the 3:1 that large
            // text needs — the one piece of the page where the state change
            // itself was the accessibility problem. The underline carries the
            // state instead; the marker still scales and the panel still
            // opens, so the affordance is if anything louder than before.
            className={`text-brand decoration-accent flex min-h-11 w-full items-center text-left underline-offset-[6px] transition-all duration-200 ease-out hover:underline ${
              isOpen ? "underline" : ""
            }`}
          >
            {phase.title}
          </button>
        </h3>

        <p className="text-muted mt-2 text-sm leading-relaxed">{phase.summary}</p>

        {/* No /80 here: muted is tuned to land at 4.75:1 on the beige band,
            so fading it costs the margin it was given — measured 4.03:1. */}
        <span className="text-muted font-mono mt-4 block text-xs tracking-[0.12em]">
          ╎ {phase.items.length} servicii
        </span>

        {/* Detail panel.
            Below lg it expands inline with a 0fr→1fr grid transition, which
            animates height with no magic numbers.
            At lg it becomes absolute so an open station cannot push the row
            taller and shove its neighbours around. */}
        <div
          id={panelId}
          className={`grid transition-all duration-[220ms] ease-out lg:absolute lg:left-0 lg:right-0 lg:top-full lg:z-10 lg:mt-3 ${
            isOpen
              ? "grid-rows-[1fr] opacity-100 lg:pointer-events-auto"
              : "grid-rows-[0fr] opacity-0 lg:pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="border-accent/40 bg-surface mt-3 space-y-1.5 border-l pl-3 lg:mt-0 lg:rounded-sm lg:border lg:p-3 lg:shadow-sm">
              {preview.map((item) => (
                <li
                  key={item}
                  className="text-muted font-mono text-2xs leading-relaxed tracking-[0.04em]"
                >
                  — {item}
                </li>
              ))}
              {rest > 0 && (
                <li className="text-annotation font-mono text-2xs tracking-[0.12em]">
                  + încă {rest}
                </li>
              )}
            </ul>
          </div>
        </div>
      </motion.div>
    </li>
  );
}
