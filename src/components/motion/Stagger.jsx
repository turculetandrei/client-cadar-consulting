"use client";

import { motion, useReducedMotion } from "motion/react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Stagger({ className = "", children }) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

// Exported BY NAME, deliberately not hung off the Stagger function as a
// static property.
//
// This file is a client component. When a SERVER component imports it, React
// hands back a client-reference proxy carrying none of the function's static
// properties, so the sub-component would arrive as `undefined` and the page
// would fail to prerender with "Element type is invalid". The static-property
// pattern works in plain React; it does not survive the RSC boundary.
// Enforced by tests/motion-boundary.test.js.
export function StaggerItem({ className = "", children }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
