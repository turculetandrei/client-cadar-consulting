const VARIANTS = {
  primary: "bg-brand text-surface hover:bg-brand-dark",
  secondary: "bg-surface text-brand border border-brand hover:bg-surface-alt",
  ghost: "text-brand underline-offset-4 hover:underline",
};

export default function Button({
  variant = "primary",
  as: Tag = "button",
  className = "",
  children,
  ...props
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";
  return (
    <Tag className={`${base} ${VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
