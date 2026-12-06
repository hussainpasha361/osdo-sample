"use client";

import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/gsap";
import Tile from "./Tile";
import { bathlab, heroTiles } from "@/content/bathlab";

/**
 * BathLab's opening: the headline on BathLab blue beside a wall of glazed
 * tiles that lays itself, row by row from the floor up. Hover a tile and it
 * turns, as if being set in place. No drawings or project images: BathLab
 * has none yet.
 */
export default function BathLabHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !motionOK()) return;
    const tiles = gsap.utils.toArray<HTMLElement>(".blh-wall .bl-tile", el);
    gsap.set(tiles, { yPercent: -260, opacity: 0 });
    gsap.set(el.querySelectorAll(".blh-line"), { yPercent: 105 });
    gsap.set(el.querySelectorAll(".blh-fade"), { opacity: 0, y: 14 });

    const play = () => {
      const tl = gsap.timeline();
      // the wall is laid from the bottom row up
      tl.to(
        tiles,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          ease: "back.out(1.3)",
          stagger: (i) => (3 - Math.floor(i / 4)) * 0.13 + (i % 4) * 0.045,
        },
        0
      )
        .to(el.querySelectorAll(".blh-line"), { yPercent: 0, duration: 0.9, stagger: 0.09, ease: "expo.out" }, 0.15)
        .to(el.querySelectorAll(".blh-fade"), { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.45);
    };
    // Arriving through the gateway, wait for it to clear.
    if (document.querySelector(".gw.is-active")) {
      window.addEventListener("gateway:arrived", play, { once: true });
      return () => window.removeEventListener("gateway:arrived", play);
    }
    play();
  }, []);

  // A tile turns a quarter when the pointer passes over it.
  const turn = (e: React.PointerEvent<HTMLLIElement>) => {
    if (!motionOK() || e.pointerType !== "mouse") return;
    const t = e.currentTarget.querySelector(".bl-tile");
    if (t) gsap.to(t, { rotation: "+=90", duration: 0.6, ease: "back.out(1.6)", overwrite: "auto" });
  };

  return (
    <section ref={root} id="top" className="blh" aria-labelledby="blh-title">
      <div className="bl-wrap blh-grid">
        <div className="blh-copy">
          <p className="blh-fade blh-kicker">Bathroom design &amp; renovation</p>
          <h1 id="blh-title" className="bl-display blh-title">
            {bathlab.headline.map((l) => (
              <span key={l} className="blh-mask">
                <span className="blh-line">{l}</span>
              </span>
            ))}
          </h1>
          <p className="blh-fade blh-lead">Bathroom design, renovation and creation, from the first idea to the finished room.</p>
          <div className="blh-fade blh-actions">
            <a href="#contact" className="bl-btn bl-btn--sun">
              Start a bathroom project
            </a>
            <a href="#what-we-do" className="blh-more">
              What we do
            </a>
          </div>
        </div>
        <ul className="blh-wall" aria-hidden="true">
          {heroTiles.map((t, i) => (
            <li key={i} onPointerEnter={turn}>
              <Tile {...t} />
            </li>
          ))}
        </ul>
      </div>
      <div className="blh-band" aria-hidden="true">
        <div className="blh-band-track">
          {[0, 1].map((k) => (
            <span key={k}>
              Renovation <i>✦</i> New bathrooms <i>✦</i> Better layouts <i>✦</i> Materials <i>✦</i> Tile <i>✦</i> Stone <i>✦</i> Light <i>✦</i>{" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
