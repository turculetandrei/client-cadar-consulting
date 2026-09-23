/**
 * Turns a section id into a link that works from anywhere on the site.
 *
 * `src/content/nav.js` stores the entries as bare ids (`"#servicii"`) because
 * the scroll-spy in NavLinks feeds them straight to `document.querySelector`,
 * where `"#servicii"` is the selector it needs.
 *
 * As a LINK, though, a bare `#servicii` only resolves on the homepage. On
 * Termeni or Politica de confidențialitate that id does not exist on the
 * page, so the browser has nothing to scroll to: the link looks enabled,
 * does nothing at all, and gives no hint why. Reported from the live site.
 *
 * `/#servicii` sends the browser home first and then to the section, and on
 * the homepage itself it is a same-document fragment — identical behaviour to
 * the bare hash, smooth scroll and `scroll-mt` included.
 *
 * So: `#servicii` is a selector, `/#servicii` is a link. Do not collapse the
 * two by storing the prefixed form in the content file — that would hand
 * `querySelector` an invalid selector and throw.
 */
export function sectionHref(id) {
  return id.startsWith("#") ? `/${id}` : id;
}
