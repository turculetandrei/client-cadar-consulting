import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import Button from "@/components/ui/Button";
import nav from "@/content/nav";
import { sectionHref } from "@/lib/nav-href";
import hero from "@/content/hero";
import site from "@/content/site";

export default function Header() {
  return (
    <header className="border-brand/60 bg-brand-dark/90 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${site.name} — pagina principală`}
          className="flex min-h-11 items-center"
        >
          <Image
            src="/logo/logo-on-dark.png"
            alt={site.name}
            width={470}
            height={163}
            priority
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <NavLinks />

        <div className="flex items-center gap-2">
          {/* Hiding must happen on a WRAPPER, not via Button's className.
              Button's base string already sets `inline-flex`, and Tailwind
              emits `.inline-flex` after `.hidden`; at equal specificity the
              later rule wins, so `className="hidden"` on a Button silently
              does nothing. Same trap applies to Card/Container/Section. */}
          <span className="hidden lg:block">
            <Button as="a" href={sectionHref("#contact")}>
              {hero.cta}
            </Button>
          </span>
          <MobileMenu items={nav} />
        </div>
      </Container>
    </header>
  );
}
