"use client";

import { useGSAP, gsap, ScrollTrigger, motionOK, liteMotion, follow } from "@/lib/gsap";
import { SplitText } from "gsap/SplitText";
import { onEnter } from "@/lib/onEnter";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

/**
 * BathLab's scroll choreography. Every section arrives in its own way:
 * - What is BathLab: the hero steps back as it rises; the sketches drift.
 * - Sketch to space: BathLab ink spreads from the foot of the screen in a
 *   widening circle.
 * - Transformation: the heading slides in from the side and the film's
 *   frame grows to full size (scaled, never clipped, so it stays steady).
 * - Concepts: the three renders are dealt out from a stack into place.
 * - Material Lab: the wall tiles itself to half height (TileWall.tsx).
 * - Process: an ink rule is drawn down the steps while the sheet beside them
 *   is redrawn for each one (Process.tsx).
 * - Contact: the words and the form close in from either side.
 * Headings rise word by word throughout. Phones get the same story with
 * light effects only (vertical movement and fades, nothing clipped on every
 * scroll step, nothing moving sideways). Nothing moves under reduced motion.
 */
export default function BathLabMotion() {
  useGSAP((_, contextSafe) => {
    if (!motionOK()) return;
    const q = (s: string) => document.querySelector<HTMLElement>(s);
    const lite = liteMotion();
    const splits: SplitText[] = [];
    const watching: (() => void)[] = [];
    /**
     * Phones: prepares an entrance a little before `el` is seen and plays it at
     * `at` percent down the screen, so opening the page measures none of it.
     */
    const arrive = (el: Element | null, at: number, make: () => gsap.core.Tween) => {
      if (!el) return;
      watching.push(
        onEnter(
          el,
          25,
          contextSafe!(() => {
            const tween = make().pause(0);
            watching.push(onEnter(el, at - 100, () => tween.play()));
          })
        )
      );
    };

    // headings rise word by word
    gsap.utils.toArray<HTMLElement>(".bl-main .bl-h2, .bl-main .bl-statement").forEach((h) => {
      if (lite) {
        arrive(h, 86, () => {
          const split = SplitText.create(h, { type: "lines,words", mask: "lines", linesClass: "bl-line" });
          splits.push(split);
          return gsap.from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.035, ease: "expo.out" });
        });
        return;
      }
      const split = SplitText.create(h, { type: "lines,words", mask: "lines", linesClass: "bl-line" });
      splits.push(split);
      gsap.from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.035, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 86%", once: true } });
    });
    // handwritten kickers are written on
    gsap.utils.toArray<HTMLElement>(".bl-main section:not(.blh) .bl-kicker").forEach((k) => {
      if (lite) return arrive(k, 88, () => gsap.fromTo(k, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: 0.9, ease: "power2.inOut" }));
      gsap.fromTo(k, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: 0.9, ease: "power2.inOut", scrollTrigger: { trigger: k, start: "top 88%", once: true } });
    });

    // 1. the hero steps back as What is BathLab rises over it
    const blw = q(".blw");
    if (blw) {
      if (!lite) gsap.to(".blh-grid", { scale: 0.94, opacity: 0.35, ease: "none", scrollTrigger: { trigger: blw, start: "top bottom", end: "top 20%", scrub: follow() } });
      if (!lite) gsap.utils.toArray<HTMLElement>(".blw-s").forEach((s, i) => {
        gsap.fromTo(s, { y: 40 * ((i % 3) + 1) }, { y: -30 * ((i % 2) + 1), ease: "none", scrollTrigger: { trigger: ".blw-sheet", start: "top bottom", end: "bottom top", scrub: follow() } });
      });
    }

    // 2. sketch to space: ink spreads up from the foot of the screen
    const bls = q(".bls");
    if (bls && !lite) {
      // a circle of ink from the middle of its top edge, wide enough to fill the
      // screen by the time the section reaches the top; then no clipping at all,
      // so the pinned stage is never cut off
      ScrollTrigger.create({
        trigger: bls,
        start: "top bottom",
        end: "top top",
        onUpdate: (s) => {
          const full = Math.hypot(window.innerWidth / 2, window.innerHeight) * 1.05;
          const p = gsap.parseEase("power1.in")(s.progress);
          bls.style.clipPath = s.progress >= 1 ? "none" : `circle(${Math.max(1, p * full)}px at 50% 0%)`;
        },
        onLeave: () => (bls.style.clipPath = "none"),
        onLeaveBack: () => (bls.style.clipPath = "circle(1px at 50% 0%)"),
      });
      bls.style.clipPath = "circle(1px at 50% 0%)";
    }

    // 3. transformation: heading slides in, the film's frame grows (transform only)
    const blt = q(".blt");
    if (blt && lite) {
      arrive(blt, 75, () => gsap.from(".blt-head > div, .blt-note", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out" }));
    } else if (blt) {
      gsap.from(".blt-head > div", { x: -120, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: blt, start: "top 75%", once: true } });
      gsap.from(".blt-note", { x: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: blt, start: "top 75%", once: true } });
      gsap.fromTo(".blt-frame", { scale: 0.82, yPercent: 6 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: ".blt-frame", start: "top bottom", end: "center center", scrub: follow() } });
    }

    // 4. concepts: dealt out from a stack (phones: each rises as it comes into view)
    const cards = gsap.utils.toArray<HTMLElement>(".blc-card");
    if (cards.length && lite) {
      cards.forEach((c) => arrive(c, 90, () => gsap.from(c, { y: 50, opacity: 0, duration: 1, ease: "power3.out" })));
    } else if (cards.length) {
      gsap.from(cards, {
        xPercent: (i) => (1 - i) * 100,
        rotation: (i) => (i - 1) * 6,
        y: 80,
        scale: 0.86,
        opacity: 0,
        ease: "power2.out",
        stagger: 0.06,
        scrollTrigger: { trigger: ".blc-grid", start: "top 95%", end: "top 18%", scrub: follow() },
      });
      cards.forEach((c) => {
        gsap.fromTo(c.querySelector("img"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "center center", scrub: follow() } });
      });
    }

    // 6. process: an ink rule is drawn down the steps (each step's sketch is
    // drawn on as it comes into view; CSS, see .blp-step)
    if (q(".blp-list") && !lite) {
      gsap.fromTo(".blp-rule", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".blp-list", start: "top 70%", end: "bottom 60%", scrub: follow() } });
    }

    // 7. contact: closes in from either side
    const bli2 = q(".bli2");
    if (bli2 && lite) {
      arrive(q(".bli2-copy"), 75, () => gsap.from(".bli2-copy", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out" }));
      arrive(q(".bli2-form"), 90, () => gsap.from(".bli2-form", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out" }));
    } else if (bli2) {
      gsap.from(".bli2-copy", { x: -90, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: bli2, start: "top 75%", once: true } });
      gsap.from(".bli2-form", { x: 90, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".bli2-form", start: "top 90%", once: true } });
    }

    if (!lite) {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }
    return () => {
      watching.forEach((stop) => stop());
      splits.forEach((s) => s.revert());
    };
  });
  return null;
}
