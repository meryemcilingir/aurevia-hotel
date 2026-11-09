"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, MOTION_REDUCED, ScrollTrigger, SMALL_SCREEN, useGSAP } from "@/lib/gsap";
import type { ScrubVideo } from "@/lib/media";
import { selectScrubSource, VideoScrubber } from "@/lib/video-scrubber";

interface ScrollVideoProps {
  video: ScrubVideo;
  /** Accessible description of what the footage shows. */
  label: string;
  /**
   * `pin`  — the section holds the screen while the footage plays (used once
   *          per page, for a true walkthrough).
   * `pass` — no pinning: the footage plays as the section crosses the
   *          viewport, so it never lengthens the page.
   */
  mode: "pin" | "pass";
  /** Pinned scroll distance, as a ScrollTrigger end value. */
  pinLength?: { desktop: string; mobile: string };
  /** Frame classes (height / aspect). */
  className?: string;
  /** Overlay content. `[data-sv-intro]` fades as the video starts; the
   *  children of `[data-sv-outro]` appear at the end (pin mode). */
  children?: ReactNode;
  /** Labelled "skip" control for pinned sections. */
  skipLabel?: string;
  /** Loads eagerly (above the fold). */
  eager?: boolean;
  sizes?: string;
}

/**
 * A cinematic video whose playhead follows the scroll position, forwards and
 * backwards — the same seek-managed scrubbing as the home entrance.
 *
 * - The poster (a real frame of the video) is an optimised next/image, shown
 *   until the first decoded frame is ready and kept if the video fails.
 * - Off-screen videos load only when within ~1.5 viewports.
 * - Reduced motion: no video is downloaded; the still frame is the section.
 */
export function ScrollVideo({
  video,
  label,
  mode,
  pinLength = { desktop: "+=180%", mobile: "+=110%" },
  className = "h-svh",
  children,
  skipLabel,
  eager = false,
  sizes = "100vw",
}: ScrollVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const element = videoRef.current;
      if (!section || !element) return;

      const scrubber = new VideoScrubber(element);
      let observer: IntersectionObserver | undefined;

      const start = () => {
        section.dataset.video = "loading";
        scrubber.load(selectScrubSource(video)).then((shown) => {
          section.dataset.video = shown ? "ready" : "failed";
        });
      };

      const mm = gsap.matchMedia();
      // `reduced` guarantees the callback runs for every visitor: matchMedia
      // only calls back when at least one condition matches.
      mm.add({ motion: MOTION_OK, reduced: MOTION_REDUCED, small: SMALL_SCREEN }, (context) => {
        const { motion, small } = context.conditions as { motion: boolean; small: boolean };
        if (!motion) {
          // The still frame stands in for the footage.
          section.dataset.video = "static";
          return;
        }

        if (eager) start();
        else {
          observer = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                observer?.disconnect();
                start();
              }
            },
            { rootMargin: "150% 0px" },
          );
          observer.observe(section);
        }

        const playhead = { progress: 0 };
        const seek = () => scrubber.setProgress(playhead.progress);

        if (mode === "pin") {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: small ? pinLength.mobile : pinLength.desktop,
              pin: true,
              scrub: 0.5,
            },
          });
          triggerRef.current = tl.scrollTrigger ?? null;
          tl.to(playhead, { progress: 1, duration: 0.88, onUpdate: seek }, 0);
          const intro = section.querySelectorAll("[data-sv-intro]");
          const outro = section.querySelectorAll("[data-sv-outro] > *");
          if (intro.length) {
            tl.to(intro, { autoAlpha: 0, y: -30, duration: 0.14 }, 0.03);
          }
          const skipButton = section.querySelector("[data-sv-skip]");
          if (skipButton) {
            tl.fromTo(
              skipButton,
              { autoAlpha: 1 },
              { autoAlpha: 0, duration: 0.06, immediateRender: false },
              0.8,
            );
          }
          if (outro.length) {
            tl.fromTo(
              outro,
              { autoAlpha: 0, y: 20 },
              { autoAlpha: 1, y: 0, duration: 0.1, stagger: 0.03 },
              0.82,
            );
          }
        } else {
          gsap.to(playhead, {
            progress: 1,
            ease: "none",
            onUpdate: seek,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 0.4,
            },
          });
        }

        return () => {
          observer?.disconnect();
          triggerRef.current = null;
        };
      }, section);

      return () => {
        mm.revert();
        scrubber.dispose();
      };
    },
    { scope: sectionRef },
  );

  const skip = () => {
    const trigger = triggerRef.current;
    if (trigger) window.scrollTo({ top: trigger.end + 2, behavior: "auto" });
  };

  const still = video.posterEnd ?? video.poster;

  return (
    <section
      ref={sectionRef}
      data-video="idle"
      aria-label={label}
      className={`scroll-video relative overflow-hidden bg-charcoal ${className}`}
    >
      <Image
        src={video.poster}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover motion-reduce:hidden"
      />
      <Image
        src={still}
        alt=""
        fill
        sizes={sizes}
        loading="lazy"
        className="hidden object-cover motion-reduce:block"
      />
      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {children}
      {mode === "pin" && skipLabel && (
        <button
          type="button"
          data-sv-skip
          onClick={skip}
          className="eyebrow absolute right-[var(--gutter)] bottom-7 z-10 text-ivory/75 transition-colors hover:text-champagne-soft motion-reduce:hidden"
        >
          {skipLabel}
        </button>
      )}
    </section>
  );
}
