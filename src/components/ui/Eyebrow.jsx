export default function Eyebrow({ className = "", children }) {
  return (
    <p className={`text-label mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${className}`}>
      {children}
    </p>
  );
}
