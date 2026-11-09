import type { ReactNode } from "react";
import { FramedImage } from "@/components/media/FramedImage";
import type { Photo } from "@/lib/media";

interface PageHeroProps {
  photo: Photo;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  position?: string;
}

/** Full-bleed photographic opening for inner pages. */
export function PageHero({ photo, eyebrow, title, intro, position }: PageHeroProps) {
  return (
    <section className="relative flex h-[88svh] min-h-[34rem] items-end overflow-hidden bg-charcoal">
      <FramedImage
        photo={photo}
        sizes="100vw"
        className="absolute! inset-0"
        position={position}
        priority
        quality={85}
        hero
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(26_18_14/0.88),rgb(26_18_14/0.5)_38%,rgb(26_18_14/0)_72%),linear-gradient(to_bottom,rgb(26_18_14/0.45),rgb(26_18_14/0)_25%)]"
      />
      <div className="container-site relative pb-[max(3.5rem,9svh)]">
        <p data-reveal className="eyebrow flex items-center gap-4 text-champagne-soft">
          <span aria-hidden="true" className="block h-px w-10 bg-champagne/70" />
          {eyebrow}
        </p>
        <h1 data-split="0.15" className="display-xl mt-6 max-w-[14ch] text-ivory">
          {title}
        </h1>
        {intro && (
          <p data-reveal className="lede mt-7 max-w-xl text-ivory/80">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
