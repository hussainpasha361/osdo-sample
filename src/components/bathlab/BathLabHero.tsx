"use client";

import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/gsap";
import Drawn from "./Drawn";
import { ClawfootTub, Mirror, Corners, TileStrip } from "./Victorian";
import { bathlab } from "@/content/bathlab";

/**
 * BathLab's opening: the headline on BathLab blue beside a framed plate, in
 * the manner of a Victorian trade catalogue. The roll-top bath draws itself,
 * is hand-tinted, and bubbles over; the tap drips. No project images:
 * BathLab has none yet, so the plate is an illustration.
 */
export default function BathLabHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !motionOK()) return;
    gsap.set(el.querySelectorAll(".blh-line"), { yPercent: 105 });
    gsap.set(el.querySelectorAll(".blh-fade"), { opacity: 0, y: 14 });
    gsap.set(el.querySelector(".blh-plate"), { opacity: 0, y: 30, rotation: 1.5 });
    const play = () => {
      gsap
        .timeline()
        .to(el.querySelector(".blh-plate"), { opacity: 1, y: 0, rotation: 0, duration: 0.9, ease: "power3.out" }, 0)
        .to(el.querySelectorAll(".blh-line"), { yPercent: 0, duration: 0.9, stagger: 0.09, ease: "expo.out" }, 0.1)
        .to(el.querySelectorAll(".blh-fade"), { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.4);
    };
    if (document.querySelector(".gw.is-active")) {
      window.addEventListener("gateway:arrived", play, { once: true });
      return () => window.removeEventListener("gateway:arrived", play);
    }
    play();
  }, []);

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
          <p className="blh-fade blh-lead">
            Bathroom design, renovation and creation, <em>from the first idea to the finished room.</em>
          </p>
          <div className="blh-fade blh-actions">
            <a href="#contact" className="bl-btn bl-btn--sun">
              Start a bathroom project
            </a>
            <a href="#what-we-do" className="blh-more">
              What we do
            </a>
          </div>
        </div>
        <figure className="blh-plate vi-frame">
          <Corners />
          <Drawn className="blh-art">
            <Mirror className="blh-mirror" tone="blue" />
            <ClawfootTub className="blh-tub" tone="blush" />
          </Drawn>
          <TileStrip count={8} className="blh-floor" />
          <figcaption className="vi-fig">
            <span>Fig. I.</span> <em>The roll-top bath</em>
          </figcaption>
        </figure>
      </div>
      <div className="blh-band" aria-hidden="true">
        <div className="blh-band-track">
          {[0, 1].map((k) => (
            <span key={k}>
              Renovation <i>❦</i> New bathrooms <i>❦</i> Better layouts <i>❦</i> Materials <i>❦</i> Tile <i>❦</i> Stone <i>❦</i> Light <i>❦</i>{" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
