"use client";

import { gsap, useGSAP, motionOK, liteMotion, follow } from "@/lib/gsap";

/**
 * How one section gives way to the next: like a sheet laid over a sheet. As
 * the next section comes up, the one before holds back and leaves at about
 * two thirds of its pace, so its last view stays a little longer while the
 * next is laid over it. Always moving with the hand; nothing stops or sticks.
 *
 * Name the sections that hold back. Whatever follows must have a ground of its
 * own (.over gives it one). Laptop and desktop only; still under reduced motion.
 */
export default function Handover({ selector, amount = 0.32 }: { selector: string; amount?: number }) {
  useGSAP(() => {
    if (!motionOK() || liteMotion()) return;
    const held = gsap.utils.toArray<HTMLElement>(selector);
    held.forEach((sec) => {
      if (!sec.offsetHeight) return;
      gsap.fromTo(
        sec,
        { y: 0 },
        {
          y: () => window.innerHeight * amount,
          ease: "none",
          scrollTrigger: { trigger: sec, start: "bottom bottom", end: "bottom top", scrub: follow(), invalidateOnRefresh: true },
        }
      );
    });
    // A link to a section further up measures where it is: put it back in its
    // own place first, or the page would stop short of it.
    const settle = (e: MouseEvent) => {
      const hash = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href*='#']")?.hash;
      const to = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      const sec = to && held.find((s) => s.contains(to));
      if (sec) gsap.set(sec, { y: 0 });
    };
    document.addEventListener("click", settle, true);
    return () => document.removeEventListener("click", settle, true);
  });
  return null;
}
