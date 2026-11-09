import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "outline" | "solid";
type Size = "default" | "small";

interface SharedProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function Arrow({ className = "luxury-button-arrow" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <path d="M0 5 H17 M12.5 0.5 L17 5 L12.5 9.5" />
    </svg>
  );
}

export function LuxuryButton({
  variant = "outline",
  size = "default",
  arrow = false,
  className = "",
  children,
  type = "button",
  ...props
}: SharedProps & Omit<ComponentProps<"button">, keyof SharedProps>) {
  return (
    <button
      type={type}
      data-variant={variant}
      data-size={size}
      className={`luxury-button ${className}`}
      {...props}
    >
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** The same button styling on a real navigation link. */
export function LuxuryLink({
  variant = "outline",
  size = "default",
  arrow = false,
  className = "",
  children,
  ...props
}: SharedProps & Omit<ComponentProps<typeof Link>, keyof SharedProps>) {
  return (
    <Link
      data-variant={variant}
      data-size={size}
      className={`luxury-button ${className}`}
      {...props}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

/** A quiet underlined text link with an arrow. */
export function TextLink({
  className = "",
  children,
  ...props
}: { className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "className" | "children"
>) {
  return (
    <Link className={`text-link ${className}`} {...props}>
      {children}
      <Arrow />
    </Link>
  );
}
