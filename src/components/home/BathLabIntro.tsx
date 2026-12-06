"use client";

import { useRef } from "react";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import BathLabLogo from "@/components/brand/BathLabLogo";
import Tile from "@/components/bathlab/Tile";
import { bathlab, heroTiles } from "@/content/bathlab";

/**
 * BathLab's invitation on the OSDO homepage: a wall of BathLab's glazed
 * tiles lays itself as the section scrolls in, row by row from the bottom.
 * The wall and the button both enter BathLab through the gateway.
 */
export default function BathLabIntro() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      if (!motionOK()) return;
      const tiles = gsap.utils.toArray<HTMLElement>(".bli-wall .bl-tile", el);
      gsap.fromTo(
        tiles,
        { yPercent: -220, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          ease: "back.out(1.3)",
          stagger: (i) => (2 - Math.floor(i / 4)) * 0.12 + (i % 4) * 0.04,
          scrollTrigger: { trigger: el.querySelector(".bli-wall"), start: "top 75%", once: true },
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bli" aria-labelledby="bli-title" data-nav-tone="ivory" data-section="BathLab">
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
        <Link href="/bathlab" className="bli-wall" aria-label="Enter BathLab" tabIndex={-1}>
          {heroTiles.slice(0, 12).map((t, i) => (
            <Tile key={i} {...t} />
          ))}
        </Link>
      </div>
    </section>
  );
}
