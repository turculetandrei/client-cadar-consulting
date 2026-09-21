export default function Container({ className = "", children, ...props }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`} {...props}>
      {children}
    </div>
  );
}
