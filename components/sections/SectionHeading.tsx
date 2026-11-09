import type { ReactNode } from "react";

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  /** Light grounds use bronze accents for contrast. */
  tone?: "dark" | "light";
  size?: "lg" | "md";
  className?: string;
}

/** Numbered eyebrow + serif heading used to open every editorial section. */
export function SectionHeading({
  number,
  eyebrow,
  title,
  id,
  as: Tag = "h2",
  tone = "dark",
  size = "lg",
  className = "",
}: SectionHeadingProps) {
  const accent = tone === "light" ? "text-bronze" : "text-champagne";
  const rule = tone === "light" ? "bg-bronze/50" : "bg-champagne/60";
  return (
    <div className={className}>
      <p data-reveal className={`eyebrow flex items-center gap-4 ${accent}`}>
        {number && <span className="tracking-[0.2em]">{number}</span>}
        <span aria-hidden="true" className={`block h-px w-8 ${rule}`} />
        {eyebrow}
      </p>
      <Tag
        id={id}
        data-split
        className={`${size === "lg" ? "display-lg" : "display-md"} mt-7 text-balance`}
      >
        {title}
      </Tag>
    </div>
  );
}
