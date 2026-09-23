"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);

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
        <span aria-hidden="true" className="text-2xl leading-none">
          ☰
        </span>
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
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Meniu principal"
            ref={panelRef}
            className="bg-surface fixed inset-0 z-50 flex flex-col p-5 lg:hidden"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Închide meniul"
                className="text-brand flex size-11 items-center justify-center"
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  ✕
                </span>
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2">
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-brand border-line flex min-h-11 items-center border-b py-3 text-lg"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
