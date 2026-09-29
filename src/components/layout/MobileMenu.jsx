"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Button from "@/components/ui/Button";
import TechnicalField from "@/components/ui/TechnicalField";
import site from "@/content/site";
import hero from "@/content/hero";
import { usePathname } from "next/navigation";
import { isCurrent } from "@/content/nav";

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);
  const reduced = useReducedMotion();
  const pathname = usePathname();

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector(FOCUSABLE)?.focus();

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = panelRef.current?.querySelectorAll(FOCUSABLE);
      if (!nodes || nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    // The panel is `lg:hidden`, so widening past the lg breakpoint hides it
    // with CSS while React still thinks it is open — and the scroll lock it
    // set stays on the body, leaving a desktop page that cannot be scrolled.
    // Close it for real instead of letting the media query hide the evidence.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onDesktop);

    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Deschide meniul"
        aria-expanded={open}
        className="text-surface flex size-11 items-center justify-center lg:hidden"
      >
        {/* Drawn, not typed. The ☰ and ✕ glyphs fall back to whatever face
            the device has for them, so their weight and size never match the
            rest of the page — on iOS they arrived noticeably heavier than
            the logo beside them. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        >
          <path d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      </button>

      {/* PORTALLED TO document.body ON PURPOSE.
          The header carries `backdrop-blur`, and backdrop-filter makes an
          element the containing block for its position:fixed descendants —
          the same trap as transform and filter. Rendered in place, this panel
          resolved `inset-0` against the 80px-tall HEADER rather than the
          viewport: the white background covered only the header strip, the
          links spilled out below it as navy-on-navy text over the hero, and
          the hero read straight through the "overlay".
          Measured before the portal: panel box 390x80 in a 390x844 viewport.
          Do not move this back inside the header, and do not "fix" it by
          dropping the blur. */}
      {open &&
        createPortal(
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Meniu principal"
            ref={panelRef}
            // data-tone is what makes the station numbers and the TELEFON
            // label gold rather than navy — see globals.css. The drawer is a
            // dark band like any other, it just happens to float.
            data-tone="brand"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="bg-brand-dark fixed inset-0 z-50 overflow-y-auto overscroll-contain lg:hidden"
          >
            <TechnicalField className="opacity-40" />

            {/* min-h-full, not h-full: the column has to be able to grow past
                the viewport on a short screen so the CTA stays reachable by
                scrolling instead of being clipped. */}
            <div className="relative flex min-h-full flex-col px-5 pb-10">
              {/* h-20 matches the site header exactly, so the logo does not
                  jump when the drawer opens over it. */}
              <div className="flex h-20 shrink-0 items-center justify-between">
                <Image
                  src="/logo/logo-on-dark.png"
                  alt={site.name}
                  width={470}
                  height={163}
                  className="h-10 w-auto"
                />
                <button
                  type="button"
                  onClick={() => {
                    close();
                    triggerRef.current?.focus();
                  }}
                  aria-label="Închide meniul"
                  className="text-surface -mr-2 flex size-11 items-center justify-center"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  >
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>

              {/* The closing rule lives on the nav, not on the last link:
                  each link owns its TOP border so hover can light it, which
                  leaves the bottom of the list open otherwise. */}
              <nav className="border-surface/15 mt-4 flex flex-col border-b">
                {items.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    onClick={close}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: reduced ? 0 : 0.06 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group border-surface/15 hover:border-accent/60 flex items-baseline gap-4 border-t py-5 transition-colors"
                  >
                    {/* aria-hidden: the number is ordering, not part of the
                        link's name. Without it the link announces as
                        "01 Despre noi" and every accessible-name lookup —
                        tests included — has to know about the counter. */}
                    <span
                      aria-hidden="true"
                      className="text-label font-mono text-2xs tracking-[0.2em]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`font-display text-h2 group-hover:text-accent leading-none transition-colors ${isCurrent(pathname, item.href) ? "text-accent" : "text-surface"}`}>
                      {item.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* mt-auto pins this to the bottom on a tall screen and simply
                  follows the links on a short one. */}
              <div className="mt-auto pt-12">
                <Button as="a" href="/contact" onClick={close} className="w-full">
                  {hero.cta}
                </Button>

                <p className="text-label mt-8 font-mono text-2xs uppercase tracking-[0.2em]">
                  Telefon
                </p>
                <div className="mt-1 flex flex-col">
                  {site.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-surface/85 hover:text-accent flex min-h-11 items-center text-sm transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>,
          document.body,
        )}
    </>
  );
}
