"use client";

import { useEffect, useRef, useState } from "react";
import nav from "@/content/nav";
import { sectionHref } from "@/lib/nav-href";

// The sticky header is h-20 (5rem / 80px). A section isn't really "current"
// until it has cleared that header, so the observation band starts below it
// (with a little breathing room) rather than at the real viewport top. The
// bottom margin is pulled up aggressively so the band stays a thin strip
// just under the header — this keeps "nearest the top, below the header" a
// cheap comparison (smallest boundingClientRect.top among intersecting
// entries) instead of something that needs the full viewport height.
const HEADER_OFFSET_PX = 96;
const ROOT_MARGIN = `-${HEADER_OFFSET_PX}px 0px -70% 0px`;

export default function NavLinks() {
  const [activeHref, setActiveHref] = useState(null);
  const entryStateRef = useRef(new Map());

  useEffect(() => {
    const sections = nav
      .map((item) => ({ href: item.href, el: document.querySelector(item.href) }))
      .filter((entry) => entry.el);

    if (sections.length === 0) return undefined;

    const hrefById = new Map(sections.map(({ href, el }) => [el.id, href]));

    const observer = new IntersectionObserver(
      (observedEntries) => {
        observedEntries.forEach((entry) => {
          entryStateRef.current.set(entry.target.id, entry);
        });

        const intersecting = Array.from(entryStateRef.current.values()).filter(
          (entry) => entry.isIntersecting,
        );

        if (intersecting.length === 0) {
          setActiveHref(null);
          return;
        }

        // Several sections can be intersecting the band at once (e.g. during
        // a fast scroll); the "current" one is whichever sits nearest the
        // top of the viewport, below the header.
        const nearest = intersecting.reduce((closest, entry) =>
          entry.boundingClientRect.top < closest.boundingClientRect.top ? entry : closest,
        );

        setActiveHref(hrefById.get(nearest.target.id) ?? null);
      },
      {
        rootMargin: ROOT_MARGIN,
        threshold: 0,
      },
    );

    sections.forEach(({ el }) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden items-center gap-8 lg:flex">
      {nav.map((item) => {
        const isActive = activeHref === item.href;
        return (
          <a
            key={item.href}
            href={sectionHref(item.href)}
            aria-current={isActive ? "location" : undefined}
            // py-1 is not spacing — it lifts the hit area from 20px to 28px so
            // the link clears the 24px minimum target size (WCAG 2.5.8). The
            // nav is items-center, so the taller box stays visually identical.
            className={`flex items-center py-1 text-sm font-medium transition-colors ${
              isActive ? "text-accent" : "text-surface/75 hover:text-surface"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
