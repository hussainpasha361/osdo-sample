"use client";

import { useRef } from "react";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import BathLabLogo from "@/components/brand/BathLabLogo";
import { BathroomScene, SketchDefs } from "@/components/bathlab/Sketch";
import { bathlab } from "@/content/bathlab";

/**
 * BathLab's invitation on the OSDO homepage. An OSDO drawing frame (charcoal
 * hairlines on ivory) opens as it is scrolled into, and inside it a blue
 * sketchbook bathroom draws itself. The panel and the button both enter
 * BathLab through the gateway, exactly like the navigation entry.
 */
export default function BathLabIntro() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      if (!motionOK()) return;
      gsap.fromTo(
        el.querySelector(".bli-sheet"),
        { clipPath: "inset(14% 22% 14% 22%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 85%", end: "top 20%", scrub: 0.6 } }
      );
      gsap.fromTo(
        el.querySelectorAll(".bli-sheet [data-ink]"),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: { amount: 1.1 }, scrollTrigger: { trigger: el.querySelector(".bli-sheet"), start: "top 55%", once: true } }
      );
      gsap.fromTo(el.querySelectorAll(".bli-sheet .bl-note"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.12, scrollTrigger: { trigger: el.querySelector(".bli-sheet"), start: "top 30%", once: true } });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bli" aria-labelledby="bli-title" data-section="BathLab">
      <SketchDefs />
      <div className="grid-12 bli-grid">
        <div className="bli-copy">
          <h2 id="bli-title" className="sr-only">
            BathLab by OSDO
          </h2>
          <BathLabLogo className="bli-logo" label={null} />
          <p className="t-m bli-text">{bathlab.summary}</p>
          <Link href="/bathlab" className="bli-btn" data-cursor="Enter BathLab">
            <span>Enter BathLab</span>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </Link>
        </div>
        <Link href="/bathlab" className="bli-sheet" aria-label="Enter BathLab" tabIndex={-1}>
          <span className="bli-frame" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <BathroomScene className="bli-scene" />
          <span className="bli-tag">Concept sketch</span>
        </Link>
      </div>
    </section>
  );
}
