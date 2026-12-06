"use client";

import { gsap, ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";

/**
 * A short pause between sections: as you reach the end of each one, it
 * holds still for a moment before the next comes in. A section taller than
 * the screen holds once its foot reaches the bottom of the screen; a shorter
 * one holds with its top at the top. Nothing is pinned under reduced motion.
 */
export default function SectionDwell({ selector, amount = 0.3 }: { selector: string; amount?: number }) {
  useGSAP(() => {
    if (!motionOK()) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const hold = () => window.innerHeight * (touch ? amount * 0.6 : amount);
    gsap.utils.toArray<HTMLElement>(selector).forEach((sec) => {
      if (!sec.offsetHeight) return;
      ScrollTrigger.create({
        trigger: sec,
        start: () => (sec.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
        end: () => `+=${hold()}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    });
    // Pins add space; let every trigger re-measure in page order.
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });
  return null;
}
