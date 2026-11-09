"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { RefObject } from "react";
import {
  VideoScrubber,
  selectScrubSource,
} from "@/components/home/video-scrubber";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";
const HERO_TRIGGER_ID = "hero-scrub";
/** The intro never waits longer than this for the first video frame. */
const VIDEO_WAIT_MS = 3500;

/** Scrolls to the end of the pinned entrance, scrubbing through the video. */
export function scrollPastIntro() {
  const trigger = ScrollTrigger.getById(HERO_TRIGGER_ID);
  scrollToSection(trigger ? trigger.end : "#arrival");
}

/** Scrolls to a section through ScrollSmoother when it is active. */
export function scrollToSection(target: string | number) {
  const smoother = ScrollSmoother.get();
  if (smoother) {
    smoother.scrollTo(target, true, "top top");
    return;
  }
  const smooth = window.matchMedia(MOTION_OK).matches ? "smooth" : "auto";
  if (typeof target === "number") window.scrollTo({ top: target, behavior: smooth });
  else document.querySelector(target)?.scrollIntoView({ behavior: smooth });
}

/**
 * Every homepage animation, in creation order: smooth scrolling first, then
 * the triggers that depend on it. `useGSAP` reverts all of it on unmount.
 */
export function useHomeAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      trackNavigation();

      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const video = document.querySelector<HTMLVideoElement>("[data-hero-video]");
      if (!hero || !video) return;

      const scrubber = new VideoScrubber(video, selectScrubSource());
      scrubber.ready.then((shown) => {
        hero.dataset.video = shown ? "ready" : "failed";
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, (context) => {
        const smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.1,
        });
        scrubHeroVideo(scrubber, Boolean(smoother));
        animateArrival();

        // The intro waits for the first video frame (or a timeout), and
        // `context.add` keeps those later animations inside the cleanup.
        let reverted = false;
        const timeout = new Promise((resolve) => setTimeout(resolve, VIDEO_WAIT_MS));
        Promise.race([scrubber.ready, timeout]).then(() => {
          if (!reverted) context.add(playIntro);
        });
        return () => {
          reverted = true;
          smoother.kill();
        };
      });
      // Without motion, the entrance simply rests on its final frame.
      mm.add(MOTION_REDUCED, () => scrubber.setProgress(1));

      return () => {
        mm.revert();
        scrubber.dispose();
      };
    },
    { scope },
  );
}

/** Solid background once scrolled; hides while scrolling down, returns on up. */
function trackNavigation() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  if (!nav) return;

  const update = (self: ScrollTrigger) => {
    const y = self.scroll();
    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle(
      "is-hidden",
      self.direction === 1 && y > window.innerHeight * 0.7,
    );
  };
  update(ScrollTrigger.create({ start: 0, end: "max", onUpdate: update }));
}

function playIntro() {
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .fromTo(
      "[data-nav-item]",
      { autoAlpha: 0, y: -12 },
      { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08 },
      0.3,
    )
    .fromTo(
      "[data-intro-tagline]",
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 1.3 },
      0.9,
    )
    .fromTo(
      "[data-intro-cue]",
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 1.2 },
      1.5,
    );

  // Returning the tween from onSplit lets SplitText keep its progress when it
  // re-splits after the web font loads or the viewport resizes.
  gsap.set("[data-hero-wordmark]", { autoAlpha: 1 });
  SplitText.create("[data-hero-wordmark]", {
    type: "chars",
    mask: "chars",
    autoSplit: true,
    onSplit: (split) =>
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.06,
        delay: 0.1,
      }),
  });
}

/**
 * Pins the entrance for 250vh. The video occupies the first 85% of that
 * distance, frame for frame; the homepage hero then settles over the last
 * frame before the section scrolls away.
 */
function scrubHeroVideo(scrubber: VideoScrubber, smoothScrolling: boolean) {
  const playhead = { progress: 0 };

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        id: HERO_TRIGGER_ID,
        trigger: "[data-hero]",
        start: "top top",
        end: "+=250%",
        pin: true,
        // ScrollSmoother already eases the scroll; native touch scrolling
        // gets a short catch-up instead.
        scrub: smoothScrolling ? true : 0.4,
      },
    })
    .to(
      playhead,
      {
        progress: 1,
        duration: 0.85,
        onUpdate: () => scrubber.setProgress(playhead.progress),
      },
      0,
    )
    .to("[data-hero-cue]", { autoAlpha: 0, duration: 0.05 }, 0)
    .to("[data-hero-opening]", { autoAlpha: 0, y: -40, duration: 0.18 }, 0.02)
    .fromTo("[data-hero-end-shade]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.75)
    .fromTo(
      "[data-hero-end] > *",
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.04 },
      0.8,
    );

  // Once unpinned, the entrance deepens into espresso as the next section rises.
  gsap.to("[data-hero-dim]", {
    opacity: 0.6,
    ease: "none",
    scrollTrigger: { trigger: "#arrival", start: "top bottom", end: "top top", scrub: true },
  });
}

function animateArrival() {
  SplitText.create("[data-arrival-title]", {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit: (split) =>
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-arrival-title]", start: "top 82%" },
      }),
  });

  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      autoAlpha: 0,
      y: 24,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 88%" },
    });
  });

  gsap.from("[data-arrival-rule]", {
    scaleX: 0,
    ease: "none",
    scrollTrigger: { trigger: "[data-arrival-rule]", start: "top 90%", end: "top 55%", scrub: true },
  });

  gsap.fromTo(
    "[data-arrival-frame]",
    { clipPath: "inset(14% 8% 14% 8%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none",
      scrollTrigger: { trigger: "[data-arrival-frame]", start: "top 92%", end: "top 30%", scrub: true },
    },
  );

  gsap.fromTo(
    "[data-arrival-media]",
    { yPercent: -6 },
    {
      yPercent: 6,
      ease: "none",
      scrollTrigger: { trigger: "[data-arrival-frame]", start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}
