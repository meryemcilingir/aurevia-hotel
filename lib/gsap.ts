"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip);
// Mobile address-bar show/hide resizes the viewport constantly; re-measuring
// on each of those would make pinned sections jump.
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";
/** Phones and small tablets get shorter, gentler motion and no parallax. */
export const SMALL_SCREEN = "(max-width: 767px)";

export function prefersReducedMotion() {
  return window.matchMedia(MOTION_REDUCED).matches;
}

export { Flip, gsap, ScrollTrigger, SplitText, useGSAP };
