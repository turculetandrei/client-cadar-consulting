// Header, drawer and footer navigation. Each entry is a page, and the link is
// marked current on that page and on anything below it (/proiecte/… keeps
// "Proiecte" lit).
const nav = [
  { href: "/despre", label: "Despre noi" },
  { href: "/servicii", label: "Servicii" },
  { href: "/proiecte", label: "Proiecte" },
  { href: "/articole", label: "Articole" },
  { href: "/contact", label: "Contact" },
];

export function isCurrent(pathname, href) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default nav;
