export default function Eyebrow({ className = "", children }) {
  return (
    <p className={`text-accent mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${className}`}>
      {children}
    </p>
  );
}
