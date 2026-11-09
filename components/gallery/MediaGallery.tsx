"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Flip, gsap, prefersReducedMotion } from "@/lib/gsap";
import type { GalleryCategory, Photo } from "@/lib/media";

type Filter = GalleryCategory | "all";

interface MediaGalleryProps {
  photos: Photo[];
  categories: { id: GalleryCategory; label: string }[];
}

/** Column spans repeat in a 7-beat rhythm so every filter reads as composed. */
const LANDSCAPE_SPANS = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-6",
];

function isPortrait(photo: Photo) {
  return photo.image.height > photo.image.width;
}

/**
 * Asymmetric, filterable photo grid. Filtering keeps every tile mounted and
 * toggles `hidden`, so GSAP Flip can animate tiles to their new places and
 * fade the ones entering or leaving. The active filter is mirrored to
 * `?category=` so it can be linked to.
 */
export function MediaGallery({ photos, categories }: MediaGalleryProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const tileRefs = useRef(new Map<string, HTMLButtonElement>());

  const visible = photos.filter((photo) => filter === "all" || photo.category === filter);

  // Apply a linked category (e.g. /gallery?category=dining) after hydration.
  useEffect(() => {
    const linked = new URLSearchParams(window.location.search).get("category");
    if (linked && categories.some((category) => category.id === linked)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
      setFilter(linked as GalleryCategory);
    }
  }, [categories]);

  function selectFilter(next: Filter) {
    if (next === filter) return;
    const grid = gridRef.current;
    if (grid && !prefersReducedMotion()) {
      flipState.current = Flip.getState(grid.querySelectorAll("[data-tile]"));
    }
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", url);
  }

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    const flip = Flip.from(state, {
      duration: 0.8,
      ease: "power3.inOut",
      absolute: true,
      nested: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.7, delay: 0.25, ease: "power2.out" },
        ),
      onLeave: (elements) =>
        gsap.to(elements, { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.in" }),
    });
    return () => {
      flip.progress(1).kill();
    };
  }, [filter]);

  const counts = Object.fromEntries(
    categories.map((category) => [
      category.id,
      photos.filter((photo) => photo.category === category.id).length,
    ]),
  );

  return (
    <>
      <div role="group" aria-label="Filter photographs" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-ivory/10 pb-6">
        {[{ id: "all" as const, label: "All" }, ...categories].map((category) => {
          const active = filter === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={active}
              onClick={() => selectFilter(category.id)}
              className="nav-item flex items-baseline gap-2"
            >
              {category.label}
              <span className="text-[0.65rem] text-ivory/45">
                {category.id === "all" ? photos.length : counts[category.id]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photographs
      </p>

      <ul
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-flow-dense md:auto-rows-[clamp(11rem,20vw,22rem)] md:grid-cols-12 md:gap-5"
      >
        {photos.map((photo) => {
          const order = visible.indexOf(photo);
          const shown = order !== -1;
          const portrait = isPortrait(photo);
          const span = portrait
            ? "md:col-span-4 md:row-span-2"
            : LANDSCAPE_SPANS[order % LANDSCAPE_SPANS.length];
          return (
            <li
              key={photo.id}
              data-tile
              data-flip-id={photo.id}
              className={`${shown ? "" : "hidden"} ${span}`}
            >
              <button
                ref={(node) => {
                  if (node) tileRefs.current.set(photo.id, node);
                  else tileRefs.current.delete(photo.id);
                }}
                type="button"
                onClick={() => setOpenIndex(order)}
                aria-label={`Open photograph: ${photo.caption}`}
                className="hover-zoom group relative block w-full overflow-hidden bg-charcoal md:h-full"
                style={{ aspectRatio: `${photo.image.width} / ${photo.image.height}` }}
              >
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between bg-gradient-to-t from-espresso/75 to-transparent px-5 pt-10 pb-4 text-left text-[0.72rem] tracking-[0.18em] text-ivory uppercase opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  {photo.caption}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {openIndex !== null && visible[openIndex] && (
        <Lightbox
          photos={visible}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => {
            const photo = visible[openIndex];
            setOpenIndex(null);
            // Return focus to the photograph the visitor was last viewing.
            requestAnimationFrame(() => tileRefs.current.get(photo.id)?.focus());
          }}
        />
      )}
    </>
  );
}
