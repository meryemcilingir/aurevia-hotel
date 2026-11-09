import type { ComponentProps } from "react";

interface LuxuryButtonProps extends ComponentProps<"button"> {
  variant?: "outline" | "solid";
  size?: "default" | "small";
  arrow?: boolean;
}

export function LuxuryButton({
  variant = "outline",
  size = "default",
  arrow = false,
  className = "",
  children,
  ...props
}: LuxuryButtonProps) {
  return (
    <button
      type="button"
      data-variant={variant}
      data-size={size}
      className={`luxury-button ${className}`}
      {...props}
    >
      {children}
      {arrow && (
        <svg
          viewBox="0 0 18 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
          className="luxury-button-arrow"
        >
          <path d="M0 5 H17 M12.5 0.5 L17 5 L12.5 9.5" />
        </svg>
      )}
    </button>
  );
}
