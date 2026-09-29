import proiecte from "@/content/proiecte";
import articole from "@/content/articole";

const BASE = "https://cadarconsulting.ro";

// Demo entries are left out on purpose: they carry `noindex`, and listing an
// invented project in the sitemap would invite the very indexing that tag
// is there to prevent. A listing page joins once it has one real entry.
export default function sitemap() {
  const realProjects = proiecte.filter((p) => !p.demo);
  const realArticles = articole.filter((a) => !a.demo);

  const pages = ["", "/despre", "/servicii", "/contact", "/termeni", "/politica-de-confidentialitate"];
  if (realProjects.length) pages.push("/proiecte");
  if (realArticles.length) pages.push("/articole");

  return [
    ...pages.map((path) => ({ url: `${BASE}${path}` })),
    ...realProjects.map((p) => ({ url: `${BASE}/proiecte/${p.slug}` })),
    ...realArticles.map((a) => ({ url: `${BASE}/articole/${a.slug}`, lastModified: a.date })),
  ];
}
