"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Arrow } from "@/components/ui/LuxuryButton";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import type { Photo } from "@/lib/media";

interface LightboxProps {
  photos: Photo[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const SWIPE_THRESHOLD_PX = 50;

/**
 * Fullscreen viewer on a native modal <dialog>: focus is trapped, Escape
 * closes, ←/→ step through the current filter, and touch swipes work on the
 * image. Photos are shown whole (`object-contain`), never cropped.
 */
export function Lightbox({ photos, index, onIndexChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const direction = useRef(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const photo = photos[index];
  const count = photos.length;

  const go = (step: number) => {
    direction.current = step;
    onIndexChange((index + step + count) % count);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // A short slide-and-fade in the direction of travel.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !direction.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      stage,
      { autoAlpha: 0, x: direction.current * 40 },
      { autoAlpha: 1, x: 0, duration: 0.6, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [index]);

  const neighbours = count > 1 ? [photos[(index + 1) % count], photos[(index - 1 + count) % count]] : [];

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photograph viewer"
      aria-roledescription="carousel"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
      className="luxury-dialog fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-espresso-deep p-0 text-ivory"
    >
      <div className="flex h-full flex-col">
        <div className="container-site flex items-center justify-between py-5">
          <p className="eyebrow text-ivory/60" aria-live="polite">
            <span className="text-champagne">{String(index + 1).padStart(2, "0")}</span>
            {" / "}
            {String(count).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="eyebrow -mr-3 p-3 text-ivory/75 transition-colors hover:text-champagne"
          >
            Close
          </button>
        </div>

        <div
          className="relative flex-1 touch-pan-y select-none"
          onPointerDown={(event) => {
            swipeStart.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerUp={(event) => {
            const start = swipeStart.current;
            swipeStart.current = null;
            if (!start) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
              go(dx < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
        >
          <div ref={stageRef} className="absolute inset-0 mx-[var(--gutter)] md:mx-24 lg:mx-32">
            <Image
              key={photo.id}
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="100vw"
              quality={85}
              placeholder="blur"
              loading="eager"
              draggable={false}
              className="object-contain"
            />
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photograph"
                className="absolute top-1/2 left-[max(0.25rem,calc(var(--gutter)-1.5rem))] hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne md:flex"
              >
                <Arrow className="w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photograph"
                className="absolute top-1/2 right-[max(0.25rem,calc(var(--gutter)-1.5rem))] hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne md:flex"
              >
                <Arrow className="w-4" />
              </button>
            </>
          )}
        </div>

        <div className="container-site flex items-center justify-between gap-6 py-6">
          <div>
            <p className="font-serif text-xl text-ivory">{photo.caption}</p>
            <p className="eyebrow mt-1.5 text-champagne/80">{photo.category}</p>
          </div>
          {count > 1 && (
            <div className="flex gap-2 md:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25">
                <Arrow className="w-4 rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photograph" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25">
                <Arrow className="w-4" />
              </button>
            </div>
          )}
          <p className="hidden text-[0.7rem] text-ivory/45 md:block">← → to browse · Esc to close</p>
        </div>
      </div>

      {/* Warm the neighbours so stepping through feels instant. */}
      <div aria-hidden="true" className="hidden">
        {neighbours.map((neighbour) => (
          <Image key={neighbour.id} src={neighbour.image} alt="" sizes="100vw" quality={85} loading="eager" />
        ))}
      </div>
    </dialog>
  );
}
