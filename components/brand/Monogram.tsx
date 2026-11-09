interface MonogramProps {
  className?: string;
}

/** The AUREVIA "A": a high-contrast serif letter crossed by a single swash. */
export function Monogram({ className = "" }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 48 52"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 4 L9.5 46" strokeWidth="1" />
      <path d="M24 4 L38.5 46" strokeWidth="2.4" />
      <path d="M5.5 46 H13.5 M34.5 46 H43" strokeWidth="1" />
      <path d="M2.5 36 C 11 25.5, 25 23.5, 37 30.5" strokeWidth="1" />
    </svg>
  );
}
