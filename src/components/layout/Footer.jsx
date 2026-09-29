import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import site from "@/content/site";
import nav from "@/content/nav";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-line bg-surface-alt border-t">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/logo/logo-full.png"
              alt={site.name}
              width={470}
              height={163}
              className="h-10 w-auto"
            />
            <p className="text-muted mt-4 text-sm">{site.tagline}</p>
          </div>

          <nav aria-label="Pagini" className="text-sm">
            <h2 className="text-ink mb-3 text-sm font-semibold">Pagini</h2>
            <ul className="text-muted flex flex-col gap-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-brand inline-flex min-h-11 items-center transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm">
            <h2 className="text-ink mb-3 text-sm font-semibold">Contact</h2>
            <ul className="text-muted flex flex-col gap-2">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:text-brand inline-flex min-h-11 items-center transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li>{site.pending.email}</li>
              <li>{site.pending.address}</li>
              <li>{site.pending.cui}</li>
            </ul>
          </div>

          <div className="text-sm">
            <h2 className="text-ink mb-3 text-sm font-semibold">Informații</h2>
            <ul className="text-muted flex flex-col gap-2">
              <li>
                <Link
                  href="/politica-de-confidentialitate"
                  className="hover:text-brand inline-flex min-h-11 items-center transition-colors"
                >
                  Politica de confidențialitate
                </Link>
              </li>
              <li>
                <Link
                  href="/termeni"
                  className="hover:text-brand inline-flex min-h-11 items-center transition-colors"
                >
                  Termeni și condiții
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="border-line text-muted mt-10 border-t pt-6 text-xs">
          Copyright {year} {site.name} — Toate Drepturile Rezervate
        </p>
      </Container>
    </footer>
  );
}
