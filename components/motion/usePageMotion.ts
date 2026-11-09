"use client";

import type { RefObject } from "react";
import {
  gsap,
  MOTION_OK,
  ScrollTrigger,
  SMALL_SCREEN,
  SplitText,
  useGSAP,
} from "@/lib/gsap";

/**
 * Site-wide, attribute-driven motion. Pages are server components; they opt
 * into motion with data attributes and this hook animates them:
 *
 * - `data-split`        heading lines rise out of a mask (once)
 * - `data-reveal`       supporting copy fades up, batched per row (once)
 * - `data-mask`         an image frame opens from an inset clip; its
 *                       `[data-mask-media]` child settles from a slight zoom
 * - `data-parallax`     an oversized image drifts within its frame (scrubbed,
 *                       larger screens only); value = travel in %
 * - `data-rule`         a hairline draws across (once)
 * - `data-hero-media`   the page hero image settles in and drifts as it leaves
 *
 * Everything lives inside `gsap.matchMedia`, so reduced motion gets none of
 * it, and `useGSAP` reverts it all when the route changes.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>, routeKey: string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: MOTION_OK, small: SMALL_SCREEN },
        (context) => {
          const { motion, small } = context.conditions as {
            motion: boolean;
            small: boolean;
          };
          if (!motion) return;

          splitHeadings(small);
          revealCopy(small);
          openMasks(small);
          drawRules();
          settleHeroMedia(small);
          if (!small) driftParallax();
        },
        scope,
      );

      // Web fonts change line lengths; measure again once they are in.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => mm.revert();
    },
    { scope, dependencies: [routeKey], revertOnUpdate: true },
  );
}

const q = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

function splitHeadings(small: boolean) {
  q("[data-split]").forEach((heading) => {
    gsap.set(heading, { autoAlpha: 1 });
    SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      // Returning the tween lets SplitText keep its progress when it
      // re-splits after a font load or resize.
      onSplit: (split) =>
        gsap.from(split.lines, {
          yPercent: 105,
          duration: small ? 1 : 1.25,
          ease: "expo.out",
          stagger: 0.1,
          delay: Number(heading.dataset.split) || 0,
          scrollTrigger: { trigger: heading, start: "top 90%", once: true },
        }),
    });
  });
}

function revealCopy(small: boolean) {
  const items = q("[data-reveal]");
  gsap.set(items, { autoAlpha: 0, y: small ? 14 : 24 });
  ScrollTrigger.batch(items, {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: small ? 0.9 : 1.15,
        ease: "power3.out",
        stagger: 0.09,
      }),
  });
}

function openMasks(small: boolean) {
  q("[data-mask]").forEach((frame) => {
    const media = frame.querySelector<HTMLElement>("[data-mask-media]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: frame, start: "top 88%", once: true },
      defaults: { ease: "expo.out", duration: small ? 1.2 : 1.6 },
    });
    tl.fromTo(
      frame,
      { clipPath: small ? "inset(4% 0% 4% 0%)" : "inset(9% 7% 9% 7%)" },
      { clipPath: "inset(0% 0% 0% 0%)" },
    );
    if (media) {
      tl.fromTo(media, { scale: small ? 1.06 : 1.14 }, { scale: 1 }, 0);
    }
  });
}

function drawRules() {
  q("[data-rule]").forEach((rule) => {
    gsap.fromTo(
      rule,
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: rule, start: "top 92%", once: true },
      },
    );
  });
}

function settleHeroMedia(small: boolean) {
  q("[data-hero-media]").forEach((media) => {
    gsap.fromTo(
      media,
      { scale: 1.08 },
      { scale: 1, duration: 2.4, ease: "expo.out" },
    );
    if (small) return;
    const section = media.closest("section") ?? media;
    gsap.to(media, {
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });
}

function driftParallax() {
  q("[data-parallax]").forEach((media) => {
    const travel = Number(media.dataset.parallax) || 6;
    gsap.fromTo(
      media,
      { yPercent: -travel },
      {
        yPercent: travel,
        ease: "none",
        scrollTrigger: {
          trigger: media.parentElement ?? media,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}
