/**
 * Marks a block whose content the client has not supplied yet.
 *
 * Deliberately conspicuous. The alternative — quietly styling placeholders to
 * look finished — is how invented content ends up published as fact on a real
 * company's site. Anyone viewing the page should be able to tell in a glance
 * which sections are real and which are waiting.
 */
export default function PendingTag({ children = "exemplu", className = "" }) {
  return (
    <span
      className={`border-annotation/50 text-annotation font-mono inline-flex items-center rounded-sm border border-dashed px-2 py-0.5 text-2xs uppercase tracking-[0.18em] ${className}`}
    >
      {children}
    </span>
  );
}
