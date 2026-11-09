"use client";

import Image from "next/image";
import { useRef } from "react";
import { LuxuryLink } from "@/components/ui/LuxuryButton";
import {
  gsap,
  MOTION_OK,
  MOTION_REDUCED,
  ScrollTrigger,
  SMALL_SCREEN,
  SplitText,
  useGSAP,
} from "@/lib/gsap";
import { videos } from "@/lib/media";
import { selectScrubSource, VideoScrubber } from "@/lib/video-scrubber";

const HERO_TRIGGER_ID = "home-entrance";
const entrance = videos.entrance;

/** Jumps to the end of the pinned entrance (used by the skip control). */
function skipEntrance(smooth: boolean) {
  const trigger = ScrollTrigger.getById(HERO_TRIGGER_ID);
  const top = trigger
    ? trigger.end + 2
    : (document.getElementById("introduction")?.offsetTop ?? 0);
  window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
}

/**
 * The pinned cinematic entrance. The playhead of the new entrance video
 * (forecourt → walnut doors → lobby) follows the scroll position in both
 * directions; the opening wordmark lifts away as the doors approach and the
 * hero statement settles over the final lobby frame.
 */
export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      const video = videoRef.current;
      if (!hero || !video) return;

      const scrubber = new VideoScrubber(video);
      const mm = gsap.matchMedia();

      // `reduced` guarantees the callback runs for every visitor: matchMedia
      // only calls back when at least one condition matches.
      mm.add({ motion: MOTION_OK, reduced: MOTION_REDUCED, small: SMALL_SCREEN }, (context) => {
        const { motion, small } = context.conditions as { motion: boolean; small: boolean };
        if (!motion) {
          // Reduced motion: no download, the final lobby frame is the hero.
          hero.dataset.video = "static";
          return;
        }

        hero.dataset.video = "loading";
        scrubber.load(selectScrubSource(entrance)).then((shown) => {
          hero.dataset.video = shown ? "ready" : "failed";
        });

        playIntro(small);
        scrubEntrance(hero, scrubber, small);
      }, hero);

      return () => {
        mm.revert();
        scrubber.dispose();
      };
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      data-video="idle"
      aria-label="Arriving at Aurevia"
      className="scroll-video relative h-svh min-h-[32rem] overflow-hidden bg-espresso"
    >
      {/* First frame while loading; final frame for reduced motion. */}
      <Image
        src={entrance.poster}
        alt=""
        fill
        sizes="100vw"
        quality={85}
        placeholder="blur"
        loading="eager"
        fetchPriority="high"
        className="object-cover motion-reduce:hidden"
      />
      {entrance.posterEnd && (
        <Image
          src={entrance.posterEnd}
          alt=""
          fill
          sizes="100vw"
          quality={85}
          className="hidden object-cover motion-reduce:block"
        />
      )}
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
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />
      <div aria-hidden="true" data-hero-end-shade className="hero-end-shade absolute inset-0" />
      <div aria-hidden="true" data-hero-dim className="absolute inset-0 bg-espresso opacity-0" />

      <div
        data-hero-opening
        className="hero-opening absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p data-intro data-hero-wordmark className="hero-wordmark font-serif text-ivory">
          AUREVIA
        </p>
        <p
          data-intro
          data-intro-tagline
          className="mt-5 font-serif text-[clamp(1.2rem,2.2vw,1.75rem)] text-ivory italic sm:mt-7"
        >
          A Mediterranean sanctuary in stone and light
        </p>
      </div>

      <div data-hero-cue className="absolute inset-x-0 bottom-7 flex justify-center">
        <button
          type="button"
          data-intro
          data-intro-cue
          onClick={() => skipEntrance(true)}
          className="scroll-cue"
          aria-label="Scroll to enter the resort"
        >
          Scroll to enter
          <span aria-hidden="true" className="scroll-cue-line" />
        </button>
      </div>

      <button
        type="button"
        data-hero-skip
        data-intro
        onClick={() => skipEntrance(false)}
        className="eyebrow absolute right-[var(--gutter)] bottom-8 z-10 hidden text-ivory/70 transition-colors hover:text-champagne-soft sm:block"
      >
        Skip intro
      </button>

      {/* The page heading is always in the accessibility tree, even while the
          cinematic headline waits for the end of the scrub. */}
      <h1 className="sr-only">AUREVIA — Mediterranean Hotel &amp; Resort</h1>

      <div
        data-hero-end
        className="container-site pointer-events-none relative flex h-full flex-col justify-end pb-[max(4rem,12svh)] *:pointer-events-auto md:justify-center md:pt-16 md:pb-0"
      >
        <p className="eyebrow flex items-center gap-4 text-champagne-soft">
          <span aria-hidden="true" className="block h-px w-10 bg-champagne/70" />
          Mediterranean Hotel &amp; Resort
        </p>
        <h2 className="display-xl mt-7 max-w-[12ch] text-ivory">
          A sanctuary beyond the ordinary
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4">
          <LuxuryLink href="#introduction" variant="solid" arrow>
            Discover Aurevia
          </LuxuryLink>
          <LuxuryLink href="/rooms">Rooms &amp; Suites</LuxuryLink>
        </div>
      </div>
    </section>
  );
}

function playIntro(small: boolean) {
  gsap
    .timeline({ defaults: { ease: "power3.out" }, delay: 0.2 })
    .fromTo(
      "[data-intro-tagline]",
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 1.3 },
      0.7,
    )
    .fromTo(
      "[data-intro-cue], [data-hero-skip]",
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 },
      1.2,
    );

  gsap.set("[data-hero-wordmark]", { autoAlpha: 1 });
  SplitText.create("[data-hero-wordmark]", {
    type: "chars",
    mask: "chars",
    autoSplit: true,
    onSplit: (split) =>
      gsap.from(split.chars, {
        yPercent: 110,
        duration: small ? 1.2 : 1.5,
        ease: "expo.out",
        stagger: 0.06,
        delay: 0.2,
      }),
  });
}

/**
 * Pins the entrance. The video occupies the first 85% of the pinned
 * distance, frame for frame; the hero statement then settles over the final
 * lobby frame before the section scrolls away. Phones get a shorter pin.
 */
function scrubEntrance(hero: HTMLElement, scrubber: VideoScrubber, small: boolean) {
  const playhead = { progress: 0 };

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        id: HERO_TRIGGER_ID,
        trigger: hero,
        start: "top top",
        end: small ? "+=140%" : "+=210%",
        pin: true,
        // A short catch-up smooths wheel steps without feeling detached.
        scrub: 0.5,
      },
    })
    .to(playhead, { progress: 1, duration: 0.85, onUpdate: () => scrubber.setProgress(playhead.progress) }, 0)
    // fromTo, not to: a plain `to` would record the pre-intro hidden state as
    // its start and leave the controls hidden after scrolling back up.
    .fromTo(
      "[data-hero-cue], [data-hero-skip]",
      { autoAlpha: 1 },
      { autoAlpha: 0, duration: 0.05, immediateRender: false },
      0,
    )
    .to("[data-hero-opening]", { autoAlpha: 0, y: -40, duration: 0.18 }, 0.02)
    .fromTo("[data-hero-end-shade]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.75)
    .fromTo(
      "[data-hero-end] > *",
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.04 },
      0.8,
    );

  // Once released, the entrance deepens into espresso as the next section rises.
  const next = document.getElementById("introduction");
  if (!next) return;
  gsap.to("[data-hero-dim]", {
    opacity: 0.6,
    ease: "none",
    scrollTrigger: {
      trigger: next,
      start: "top bottom",
      end: "top top",
      scrub: true,
    },
  });
}
