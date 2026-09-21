import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import Button from "@/components/ui/Button";
import nav from "@/content/nav";
import site from "@/content/site";

export default function Header() {
  return (
    <header className="border-line bg-surface/90 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${site.name} — pagina principală`}
          className="flex min-h-11 items-center"
        >
          <Image
            src="/logo/logo-full.png"
            alt={site.name}
            width={470}
            height={163}
            priority
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink hover:text-brand text-sm font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button as="a" href="#contact" className="hidden lg:inline-flex">
            Doresc Consultanță
          </Button>
          <MobileMenu items={nav} />
        </div>
      </Container>
    </header>
  );
}
