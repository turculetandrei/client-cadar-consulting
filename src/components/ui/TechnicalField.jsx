/**
 * The ambient technical-drawing layer: a faint gold grid with dimension
 * marks, sitting behind dark sections.
 *
 * This is the stand-in for the photography the client does not yet have.
 * It is drawn, not imported — so it costs nothing, scales to any size, and
 * cannot be mistaken for generic stock imagery.
 *
 * `src` accepts a real photograph once one exists; the grid then sits over
 * it at lower opacity instead of standing in for it.
 */
export default function TechnicalField({ src, alt = "", className = "" }) {
  return (
    <div aria-hidden={src ? undefined : "true"} className={`absolute inset-0 overflow-hidden ${className}`}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-cover opacity-40"
        />
      )}

      <svg
        className="absolute inset-0 size-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="tf-grid" width="88" height="88" patternUnits="userSpaceOnUse">
            <path
              d="M88 0H0V88"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-accent"
              opacity="0.2"
            />
          </pattern>
          <pattern id="tf-ticks" width="88" height="88" patternUnits="userSpaceOnUse">
            <path
              d="M0 0V8M44 0V5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-accent"
              opacity="0.4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tf-grid)" />
        <rect width="100%" height="100%" fill="url(#tf-ticks)" />
      </svg>
    </div>
  );
}
