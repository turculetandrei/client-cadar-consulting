export default function Field({ id, label, error, required, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-ink text-sm font-medium">
          {label}
          {required && <span className="text-accent ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-accent text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
