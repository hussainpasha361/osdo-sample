"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Custom curves shared across the site (strong ease-out for entrances,
  // symmetric for transitions). Defined once so motion feels consistent.
  gsap.defaults({ ease: "power3.out", duration: 0.8 });
  // Phones show and hide their toolbars while scrolling; re-measuring every
  // trigger on each of those resizes is what makes sections jump. Ignore them.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const EASE = {
  out: "expo.out",
  inOut: "expo.inOut",
  soft: "power2.out",
};

/** True when the visitor allows motion. Read at call time (it can change). */
export function motionOK() {
  return typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Phones and touch screens get a lighter set of effects: transforms and
 * opacity only (no animated clipping, no pinned pauses), which keeps native
 * touch scrolling smooth.
 */
export function liteMotion() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 899px), (pointer: coarse)").matches;
}

export function finePointer() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * How closely scroll-driven motion follows the hand; every such effect on the
 * site uses this. With a mouse the scroll itself is already smoothed (Lenis),
 * so effects sit exactly on it: a second delay on top is what made sections
 * trail behind. Touch scrolls natively, so a short catch-up softens its steps.
 */
export function follow(): true | number {
  return finePointer() ? true : 0.25;
}

export { gsap, ScrollTrigger, useGSAP };
