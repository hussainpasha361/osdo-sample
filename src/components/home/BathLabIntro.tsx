"use client";

import Image from "next/image";
import { Caveat } from "next/font/google";
import { useRef } from "react";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import BathLabLogo from "@/components/brand/BathLabLogo";
import Note from "@/components/bathlab/Note";
import Drawn from "@/components/bathlab/Drawn";
import { bathlab, concepts, sketches } from "@/content/bathlab";

// BathLab's handwriting, for the note on the collage.
const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--bl-hand", display: "swap" });

/**
 * BathLab's invitation on the OSDO homepage: an ink sketch of a bath laid
 * over one of BathLab's concept renders, sketch to space. As the section
 * scrolls in, the render opens and the sketch settles onto it. The images
 * and the button both enter BathLab through the gateway.
 */
export default function BathLabIntro() {
  const root = useRef<HTMLElement>(null);
  const render = concepts[1].image;
  const sketch = sketches.bath;
  useGSAP(
    () => {
      const el = root.current!;
      if (!motionOK()) return;
      const st = { trigger: el.querySelector(".bli-collage"), start: "top 75%", once: true };
      gsap.fromTo(el.querySelector(".bli-render"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", scrollTrigger: st });
      gsap.fromTo(el.querySelector(".bli-sketch"), { y: 60, rotation: -6, opacity: 0 }, { y: 0, rotation: -3, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.5, scrollTrigger: st });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={`bli ${caveat.variable}`} aria-labelledby="bli-title" data-nav-tone="ivory" data-section="BathLab">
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
        <Link href="/bathlab" className="bli-collage" aria-label="Enter BathLab" tabIndex={-1}>
          <span className="bli-render">
            <Image src={render.src} alt="" width={render.width} height={render.height} sizes="(min-width: 900px) 40vw, 90vw" />
          </span>
          <span className="bli-sketch">
            <Image src={sketch.src} alt="" width={sketch.width} height={sketch.height} sizes="(min-width: 900px) 26vw, 60vw" />
          </span>
          <Drawn as="span" className="bli-note-wrap">
            <Note arrow="down-left">sketch to space</Note>
          </Drawn>
          <span className="bli-cap t-note" aria-hidden="true">Design concept</span>
        </Link>
      </div>
    </section>
  );
}
