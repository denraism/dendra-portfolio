/** Geometric "D" mark: a stem and two chevrons meeting at a point. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M5 3h4v18H5z" fill="currentColor" />
      <path d="M11 3h2.5L20 9.5 16.8 12.7 11 6.9z" fill="currentColor" />
      <path d="M11 21h2.5L20 14.5l-3.2-3.2L11 17.1z" fill="currentColor" />
    </svg>
  );
}
