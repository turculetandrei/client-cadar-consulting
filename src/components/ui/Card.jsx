export default function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`border-line bg-surface rounded-lg border p-6 md:p-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
