"use client";

import { useGSAP, gsap, ScrollTrigger, motionOK } from "@/lib/gsap";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

/**
 * BathLab's scroll choreography. Every section arrives in its own way:
 * - What is BathLab: the hero steps back as it rises; the sketches drift.
 * - Sketch to space: BathLab ink spreads from the foot of the screen in a
 *   widening circle.
 * - Transformation: the heading slides in from the side and the film's
 *   frame grows to full size (scaled, never clipped, so it stays steady).
 * - Concepts: the three renders are dealt out from a stack into place.
 * - Material Lab: the swatches turn over one by one, like tiles laid.
 * - Process: an ink rule is drawn across the steps and each number appears
 *   as the line reaches it.
 * - Contact: the words and the form close in from either side.
 * Headings rise word by word throughout. Nothing moves under reduced motion.
 */
export default function BathLabMotion() {
  useGSAP(() => {
    if (!motionOK()) return;
    const q = (s: string) => document.querySelector<HTMLElement>(s);
    const splits: SplitText[] = [];

    // headings rise word by word
    gsap.utils.toArray<HTMLElement>(".bl-main .bl-h2, .bl-main .bl-statement").forEach((h) => {
      const split = SplitText.create(h, { type: "lines,words", mask: "lines", linesClass: "bl-line" });
      splits.push(split);
      gsap.from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.035, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 86%", once: true } });
    });
    // handwritten kickers are written on
    gsap.utils.toArray<HTMLElement>(".bl-main section:not(.blh) .bl-kicker").forEach((k) => {
      gsap.fromTo(k, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: 0.9, ease: "power2.inOut", scrollTrigger: { trigger: k, start: "top 88%", once: true } });
    });

    // 1. the hero steps back as What is BathLab rises over it
    const blw = q(".blw");
    if (blw) {
      gsap.to(".blh-grid", { scale: 0.94, opacity: 0.35, ease: "none", scrollTrigger: { trigger: blw, start: "top bottom", end: "top 20%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".blw-s").forEach((s, i) => {
        gsap.fromTo(s, { y: 40 * ((i % 3) + 1) }, { y: -30 * ((i % 2) + 1), ease: "none", scrollTrigger: { trigger: ".blw-sheet", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }

    // 2. sketch to space: ink spreads up from the foot of the screen
    const bls = q(".bls");
    if (bls) {
      // a circle of ink from the middle of its top edge, wide enough to fill the
      // screen by the time the section reaches the top; then no clipping at all,
      // so the pinned stage is never cut off
      ScrollTrigger.create({
        trigger: bls,
        start: "top bottom",
        end: "top top",
        onUpdate: (s) => {
          const full = Math.hypot(window.innerWidth / 2, window.innerHeight) * 1.05;
          const p = gsap.parseEase("power2.in")(s.progress);
          bls.style.clipPath = s.progress >= 1 ? "none" : `circle(${Math.max(1, p * full)}px at 50% 0%)`;
        },
        onLeave: () => (bls.style.clipPath = "none"),
        onLeaveBack: () => (bls.style.clipPath = "circle(1px at 50% 0%)"),
      });
      bls.style.clipPath = "circle(1px at 50% 0%)";
    }

    // 3. transformation: heading slides in, the film's frame grows (transform only)
    const blt = q(".blt");
    if (blt) {
      gsap.from(".blt-head > div", { x: -120, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: blt, start: "top 70%", once: true } });
      gsap.from(".blt-note", { x: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: blt, start: "top 70%", once: true } });
      gsap.fromTo(".blt-frame", { scale: 0.82, yPercent: 6 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: ".blt-frame", start: "top bottom", end: "center center", scrub: true } });
    }

    // 4. concepts: dealt out from a stack
    const cards = gsap.utils.toArray<HTMLElement>(".blc-card");
    if (cards.length) {
      gsap.from(cards, {
        xPercent: (i) => (1 - i) * 100,
        rotation: (i) => (i - 1) * 6,
        y: 80,
        scale: 0.86,
        opacity: 0,
        ease: "power2.out",
        stagger: 0.06,
        scrollTrigger: { trigger: ".blc-grid", start: "top 95%", end: "top 35%", scrub: 0.6 },
      });
      cards.forEach((c) => {
        gsap.fromTo(c.querySelector("img"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "center center", scrub: true } });
      });
    }

    // 5. material lab: swatches turn over like tiles being laid
    const tiles = gsap.utils.toArray<HTMLElement>(".blm-item");
    if (tiles.length) {
      gsap.from(tiles, {
        rotationX: -85,
        transformPerspective: 900,
        transformOrigin: "50% 0%",
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".blm-list", start: "top 80%", once: true },
      });
    }

    // 6. process: an ink rule is drawn across, numbers appear as it passes
    const steps = gsap.utils.toArray<HTMLElement>(".blp-step");
    if (steps.length) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".blp-list", start: "top 80%", end: "top 30%", scrub: 0.5 } });
      tl.fromTo(".blp-rule", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
      steps.forEach((s, i) => {
        tl.from(s.querySelector(".blp-num"), { scale: 0.3, opacity: 0, duration: 0.15, ease: "back.out(2)" }, (i / steps.length) * 0.9);
        tl.from(s.querySelectorAll(".blp-title, .blp-line"), { y: 16, opacity: 0, duration: 0.15 }, (i / steps.length) * 0.9 + 0.05);
      });
    }

    // 7. contact: closes in from either side
    const bli2 = q(".bli2");
    if (bli2) {
      gsap.from(".bli2-copy", { x: -90, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: bli2, start: "top 70%", once: true } });
      gsap.from(".bli2-form", { x: 90, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: bli2, start: "top 70%", once: true } });
    }

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => splits.forEach((s) => s.revert());
  });
  return null;
}
