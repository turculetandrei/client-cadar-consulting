"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * An isometric wireframe building that assembles itself as you scroll, with
 * real parallax depth — and no 3D library.
 *
 * HOW THE DEPTH WORKS
 * Three SVG layers (site → structure → roof) sit at different `translateZ`
 * offsets inside a `perspective` container. Scroll drives a small rotateY /
 * rotateX on the group, so the layers shift relative to one another and read
 * as solid rather than flat.
 *
 * WHY THE TILT STAYS SMALL
 * These are flat planes in 3D space, not a mesh. Past roughly 10° you start
 * seeing three sheets of paper instead of a building, so the rotation is
 * deliberately capped well inside that. A full orbit would need real 3D and
 * would not be worth ~600KB for one decorative element.
 *
 * ASSEMBLY
 * Each layer's `pathLength` is tied to its own slice of the scroll, so the
 * building draws itself bottom-up: site plan, then structure, then roof.
 *
 * REDUCED MOTION
 * Renders the finished drawing, flat and complete — no transform, no
 * scroll-driven values.
 *
 * NOTE ON HOOKS
 * Every motion value is derived once, unconditionally, at the top. They must
 * not be created inside a ternary or a `.map()` — that is a conditional hook
 * call and React will break on it.
 */
export default function BlueprintBuilding() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.4"],
  });

  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 26, restDelta: 0.001 });

  // Staggered draw windows — each layer completes before the next begins.
  const siteLen = useTransform(p, [0.0, 0.35], [0, 1]);
  const structLen = useTransform(p, [0.25, 0.7], [0, 1]);
  const roofLen = useTransform(p, [0.55, 0.95], [0, 1]);

  const rotY = useTransform(p, [0, 1], [-7, 5]);
  const rotX = useTransform(p, [0, 1], [7, 2]);

  // Resolved once, so no hook is called conditionally below.
  const site = reduced ? 1 : siteLen;
  const struct = reduced ? 1 : structLen;
  const roof = reduced ? 1 : roofLen;

  const groupStyle = reduced
    ? undefined
    : { rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" };

  const depth = (z) => (reduced ? undefined : { transform: `translateZ(${z}px)` });

  // Proper isometric volume. Earlier geometry overlapped the roof and walls
  // and read as an abstract crystal rather than a building — these are the
  // three visible faces of a box plus its vertical edges, which is what makes
  // it legible at a glance.
  //
  //   top face   (200,190) (340,120) (480,190) (340,260)
  //   base       (200,300)           (480,300) (340,370)
  const STRUCTURE = [
    // top face
    { d: "M200 190 L340 120 L480 190 L340 260 Z", o: 1 },
    // left wall
    { d: "M200 190 L340 260 L340 370 L200 300 Z", o: 0.9 },
    // right wall
    { d: "M340 260 L480 190 L480 300 L340 370 Z", o: 0.7 },
    // vertical edges, drawn over the faces so the corners read crisply
    { d: "M200 190 L200 300 M340 260 L340 370 M480 190 L480 300", o: 0.9 },
    // mullions on the left wall, following its slope
    { d: "M246 213 L246 323 M292 236 L292 346", o: 0.4 },
    // mullions on the right wall
    { d: "M386 237 L386 347 M432 214 L432 324", o: 0.35 },
  ];

  return (
    <div ref={ref} className="relative w-full" style={{ perspective: "1200px" }}>
      <motion.div style={groupStyle} className="mx-auto w-full max-w-3xl">
        <svg
          viewBox="0 0 680 420"
          className="text-accent size-full"
          role="img"
          aria-label="Schemă izometrică: un proiect de construcție desenat pe etape"
        >
          {/* ── layer 1: site plan, furthest back ───────────────────── */}
          <g style={depth(-40)} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
            {/* Site boundary the building sits on, and the access route. */}
            <motion.path
              d="M100 300 L340 180 L580 300 L340 410 Z"
              strokeDasharray="6 6"
              style={{ pathLength: site }}
            />
            <motion.path d="M340 410 L340 370" opacity="0.8" style={{ pathLength: site }} />
            <motion.path
              d="M180 340 L340 410 L500 340"
              strokeDasharray="4 5"
              opacity="0.6"
              style={{ pathLength: site }}
            />
          </g>

          {/* ── layer 2: structure ──────────────────────────────────── */}
          <g style={depth(0)} fill="none" stroke="currentColor" strokeWidth="1.5">
            {STRUCTURE.map((s) => (
              <motion.path key={s.d} d={s.d} opacity={s.o} style={{ pathLength: struct }} />
            ))}
          </g>

          {/* ── layer 3: roof and callouts, nearest ─────────────────── */}
          <g style={depth(46)} fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Roof structure — the cross-bracing on the top face. */}
            <motion.path
              d="M200 190 L480 190 M340 120 L340 260"
              opacity="0.45"
              style={{ pathLength: roof }}
            />
            {/* Height dimension, as on a real elevation. */}
            <motion.path
              d="M540 190 L540 300 M528 190 h24 M528 300 h24"
              opacity="0.55"
              style={{ pathLength: roof }}
            />
            {/* Ridge marker above the apex. */}
            <motion.path
              d="M340 120 L340 84 M326 84 h28"
              opacity="0.5"
              style={{ pathLength: roof }}
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
