import Image from "next/image";
import type { Photo } from "@/lib/media";

interface FramedImageProps {
  photo: Photo;
  /** Responsive `sizes` hint — keeps phones from downloading desktop widths. */
  sizes: string;
  /** Classes for the frame: its aspect ratio or height. */
  className?: string;
  /** Opens from an inset clip as it scrolls into view. */
  mask?: boolean;
  /** Vertical drift in % (larger screens only). */
  parallax?: number;
  /** CSS object-position for editorial cropping. */
  position?: string;
  /** The page's main visual: loaded eagerly at high priority. */
  priority?: boolean;
  quality?: 75 | 85;
  /** Adds the slow push-in on hover. */
  hover?: boolean;
  /** Marks the image as the page hero for the load-in settle. */
  hero?: boolean;
}

/**
 * The site's standard photograph: a fixed frame (no layout shift) holding a
 * next/image that never stretches — `object-cover` crops, it never distorts.
 */
export function FramedImage({
  photo,
  sizes,
  className = "",
  mask = false,
  parallax,
  position = "50% 50%",
  priority = false,
  quality = 75,
  hover = false,
  hero = false,
}: FramedImageProps) {
  // The oversize gives the drift room so frame edges never show.
  const overscan = parallax ? parallax * 1.2 : 0;

  return (
    <div
      data-mask={mask || undefined}
      className={`relative overflow-hidden bg-charcoal ${hover ? "hover-zoom" : ""} ${className}`}
    >
      <div data-mask-media className="absolute inset-0">
        <div
          data-parallax={parallax || undefined}
          data-hero-media={hero || undefined}
          className="absolute inset-x-0"
          style={{ top: `-${overscan}%`, height: `${100 + overscan * 2}%` }}
        >
          <Image
            src={photo.image}
            alt={photo.alt}
            fill
            sizes={sizes}
            quality={quality}
            placeholder="blur"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </div>
      </div>
    </div>
  );
}
