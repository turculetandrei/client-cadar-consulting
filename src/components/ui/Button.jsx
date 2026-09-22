const VARIANTS = {
  // Gold is the call to action throughout — it is the only accent, so it
  // always means "this is the thing to press".
  primary: "bg-accent text-brand-dark hover:bg-accent/85",
  secondary: "bg-surface text-brand border border-brand hover:bg-surface-alt",
  ghost: "text-brand underline-offset-4 hover:underline",
  // For use on midnight/navy fields. A separate variant rather than a
  // className override: both are plain utilities of equal specificity, so an
  // override would depend on Tailwind's emit order rather than intent.
  ghostOnDark: "text-surface/90 underline-offset-4 hover:text-surface hover:underline",
};

export default function Button({
  variant = "primary",
  as: Tag = "button",
  className = "",
  children,
  ...props
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";
  return (
    <Tag className={`${base} ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
