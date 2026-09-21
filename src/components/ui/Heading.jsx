const SIZES = {
  display: "text-display leading-[1.05]",
  h1: "text-h1 leading-tight",
  h2: "text-h2 leading-tight",
  h3: "text-h3 leading-snug",
};

export default function Heading({ level = 2, size, className = "", children }) {
  const Tag = `h${level}`;
  const key = size ?? `h${level}`;
  return <Tag className={`${SIZES[key] ?? SIZES.h2} ${className}`}>{children}</Tag>;
}
