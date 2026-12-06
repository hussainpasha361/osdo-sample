"use client";

import { useGSAP, gsap, ScrollTrigger, motionOK } from "@/lib/gsap";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

/**
 * BathLab's scroll choreography, set once for the whole page:
 * - Sections stack: each holds still once its foot reaches the bottom of the
 *   screen, and the next rises over it, opening from a rounded inset card to
 *   the full width while the one beneath dims.
 * - Headings rise word by word from behind a mask; handwritten kickers are
 *   written on from left to right.
 * - Images drift at their own pace and settle (parallax), and the concept
 *   film's frame opens out to its full width.
 * Nothing moves under reduced motion.
 */
export default function BathLabMotion() {
  useGSAP(() => {
    if (!motionOK()) return;
    const sections = gsap.utils.toArray<HTMLElement>(".bl-main > section");
    const panels = sections.filter((s) => !s.classList.contains("blh"));
    const splits: SplitText[] = [];

    // Stacking: every section holds still once its foot reaches the bottom of
    // the screen, and the next slides up over it.
    const stack = () => {
      const vh = window.innerHeight;
      sections.forEach((s, i) => {
        s.style.position = "sticky";
        s.style.zIndex = String(i + 1);
        s.style.top = `${Math.min(0, vh - s.offsetHeight)}px`;
      });
    };
    stack();
    ScrollTrigger.addEventListener("refreshInit", stack);

    panels.forEach((sec) => {
      // panel arrival: from an inset rounded card to the full width
      gsap.fromTo(
        sec,
        { clipPath: "inset(0% 3.5% 0% 3.5% round 36px 36px 0px 0px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
          ease: "none",
          scrollTrigger: { trigger: sec, start: "top bottom", end: "top 25%", scrub: 0.4 },
        }
      );
      // the section behind dims as the next one covers it
      const prev = sec.previousElementSibling as HTMLElement | null;
      if (prev) {
        gsap.fromTo(prev, { "--shade": 0 }, { "--shade": 1, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "top top", scrub: true } });
      }
    });

    // headings rise word by word
    gsap.utils.toArray<HTMLElement>(".bl-main .bl-h2, .bl-main .bl-statement").forEach((h) => {
      const split = SplitText.create(h, { type: "lines,words", mask: "lines", linesClass: "bl-line" });
      splits.push(split);
      gsap.from(split.words, {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.035,
        ease: "expo.out",
        scrollTrigger: { trigger: h, start: "top 86%", once: true },
      });
    });

    // handwritten kickers are written on
    gsap.utils.toArray<HTMLElement>(".bl-main section:not(.blh) .bl-kicker").forEach((k) => {
      gsap.fromTo(
        k,
        { clipPath: "inset(-20% 100% -20% 0%)" },
        { clipPath: "inset(-20% 0% -20% 0%)", duration: 0.9, ease: "power2.inOut", scrollTrigger: { trigger: k, start: "top 88%", once: true } }
      );
    });

    // the hero visual drifts up and away
    gsap.to(".blh-figure", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".blh", start: "top top", end: "bottom top", scrub: true } });

    // concept renders: each image settles inside its frame, the cards at their own pace
    gsap.utils.toArray<HTMLElement>(".blc-card").forEach((c, i) => {
      gsap.fromTo(c, { y: 60 + i * 50 }, { y: -20 - i * 20, ease: "none", scrollTrigger: { trigger: ".blc-grid", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(c.querySelector("img"), { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "center center", scrub: true } });
    });

    // the film's frame opens out
    gsap.fromTo(
      ".blt-frame",
      { clipPath: "inset(6% 10% 6% 10% round 28px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".blt-frame", start: "top bottom", end: "center center", scrub: 0.4 } }
    );

    // sketches drift gently
    gsap.utils.toArray<HTMLElement>(".blw-s").forEach((s, i) => {
      gsap.fromTo(s, { y: 30 * ((i % 3) + 1) }, { y: -30 * ((i % 2) + 1), ease: "none", scrollTrigger: { trigger: ".blw-sheet", start: "top bottom", end: "bottom top", scrub: true } });
    });

    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.removeEventListener("refreshInit", stack);
      sections.forEach((s) => {
        s.style.position = "";
        s.style.top = "";
        s.style.zIndex = "";
      });
      splits.forEach((s) => s.revert());
    };
  });
  return null;
}
