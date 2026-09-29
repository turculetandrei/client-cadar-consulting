"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import nav, { isCurrent } from "@/content/nav";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigare principală" className="hidden items-center gap-6 lg:flex xl:gap-8">
      {nav.map((item) => {
        const active = isCurrent(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            // py-1 is not spacing — it lifts the hit area from 20px to 28px so
            // the link clears the 24px minimum target size (WCAG 2.5.8). The
            // nav is items-center, so the taller box stays visually identical.
            className={`flex items-center py-1 text-sm font-medium transition-colors ${
              active ? "text-accent" : "text-surface/75 hover:text-surface"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
