"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionOK, liteMotion, follow } from "@/lib/gsap";
import { onEnter } from "@/lib/onEnter";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/**
 * Words rise out of masks once, when the text first enters view. Used only on
 * a few key headings, not on every element.
 */
export function RevealText({
  as: T = "h2",
  text,
  className = "",
  delay = 0,
  start = "top 88%",
  id,
}: {
  as?: Tag;
  text: string | string[];
  className?: string;
  delay?: number;
  start?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const lines = Array.isArray(text) ? text : [text];

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      if (!motionOK()) {
        el.classList.add("rv--done");
        return;
      }
      // phones: nothing is set up until the words are about to be seen (CSS hides
      // them), and the same rise is a CSS transition, which costs no script per frame
      const edge = Number(start.match(/(\d+)%/)?.[1] ?? 88) - 100;
      if (liteMotion()) {
        let done = 0;
        const stop = onEnter(el, edge, () => {
          const words = el.querySelectorAll<HTMLElement>(".rv-i");
          words.forEach((w, i) => (w.style.transitionDelay = `${delay + i * 0.045}s`));
          el.classList.add("rv--up");
          done = window.setTimeout(() => el.classList.add("rv--done"), (delay + words.length * 0.045 + 1.1) * 1000);
        });
        return () => {
          stop();
          clearTimeout(done);
        };
      }
      // seen by an observer, not a one-time ScrollTrigger: those remove themselves
      // while the next page is still being set up, and a heading could be lost
      return onEnter(
        el,
        edge,
        contextSafe!(() => {
          gsap.fromTo(
            el.querySelectorAll(".rv-i"),
            { y: 0, yPercent: 105 },
            { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.045, delay, onComplete: () => el.classList.add("rv--done") }
          );
        })
      );
    },
    { scope: ref }
  );

  const Comp = T as React.ElementType;
  return (
    <Comp ref={ref} id={id} className={`rv ${className}`} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((w, wi) => (
            <span key={wi} className="rv-w">
              <span className="rv-i">{w}</span>
              {wi < line.split(" ").length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </Comp>
  );
}

/**
 * Media opens from a soft aperture while fading in, the image settling from a
 * slight zoom. With `drift`, the image then glides inside its frame as you scroll.
 */
export function ClipReveal({ children, className = "", delay = 0, drift = 0 }: { children: React.ReactNode; className?: string; delay?: number; drift?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      // Nothing to reveal without motion, or when a photograph has just been
      // carried over from the previous page into this very frame.
      if (!motionOK() || (document.documentElement.dataset.carry && el.closest("[data-carry-cover]"))) {
        el.classList.remove("clip--pending");
        return;
      }
      const inner = el.querySelector<HTMLElement>(".media > img, .media > video, .media > .plate");
      if (liteMotion()) {
        // phones: a simple rise and fade at full size (no cropped aperture), set up
        // only as each picture arrives
        return onEnter(
          el,
          -8,
          contextSafe!(() => {
            gsap.set(el, { clipPath: "none" });
            gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay, ease: "power3.out", onComplete: () => el.classList.remove("clip--pending") });
          })
        );
      }
      const open = contextSafe!(() => {
        const tl = gsap.timeline({ delay, onComplete: () => el.classList.remove("clip--pending") });
        tl.fromTo(
          el,
          { clipPath: "inset(12% 9% 12% 9%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power3.out" }
        ).fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power1.out" }, 0);
        if (inner) tl.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "power2.out", ...(drift ? {} : { clearProps: "transform" }) }, 0);
      });
      if (drift && inner) {
        gsap.fromTo(
          el.querySelector(".media"),
          { yPercent: -drift, scale: 1 + drift / 50 },
          { yPercent: drift, scale: 1 + drift / 50, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: follow() } }
        );
      }
      return onEnter(el, -8, open);
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={`clip clip--pending ${className}`}>
      {children}
    </div>
  );
}

/** Gentle vertical drift tied to scroll. `speed` is the travel in percent. */
export function Parallax({ children, speed = 8, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !motionOK() || liteMotion()) return;
      gsap.fromTo(
        el,
        { yPercent: speed },
        { yPercent: -speed, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: follow() } }
      );
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
