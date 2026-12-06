"use client";

import { useRef } from "react";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import BathLabLogo from "@/components/brand/BathLabLogo";
import Drawn from "@/components/bathlab/Drawn";
import { VictorianDefs, ClawfootTub, Corners, TileStrip } from "@/components/bathlab/Victorian";
import { bathlab } from "@/content/bathlab";

/**
 * BathLab's invitation on the OSDO homepage: a framed plate, as in a
 * Victorian trade catalogue, where the roll-top bath draws itself over a
 * floor of encaustic tiles that are laid as the section scrolls in. The
 * plate and the button both enter BathLab through the gateway.
 */
export default function BathLabIntro() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      if (!motionOK()) return;
      gsap.fromTo(
        el.querySelectorAll(".bli-plate .vi-tiles > span"),
        { yPercent: -160, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)", stagger: 0.06, scrollTrigger: { trigger: el.querySelector(".bli-plate"), start: "top 70%", once: true } }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bli" aria-labelledby="bli-title" data-nav-tone="ivory" data-section="BathLab">
      <VictorianDefs />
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
        <Link href="/bathlab" className="bli-plate vi-frame" aria-label="Enter BathLab" tabIndex={-1}>
          <Corners />
          <Drawn className="bli-art">
            <ClawfootTub tone="blush" />
          </Drawn>
          <TileStrip count={8} className="bli-floor" />
          <span className="vi-fig" aria-hidden="true">
            <span>Fig. I.</span> <em>The roll-top bath</em>
          </span>
        </Link>
      </div>
    </section>
  );
}
