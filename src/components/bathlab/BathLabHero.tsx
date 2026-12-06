"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, motionOK } from "@/lib/gsap";
import { BathroomScene } from "./Sketch";
import { bathlab, bathlabHero } from "@/content/bathlab";

/**
 * The sketchbook bathroom. "Sketch" shows the hand-drawn room; "Space" wipes
 * across to the matching render of the same room. Until the render is
 * supplied, Space shows a labelled placeholder rather than a stand-in image.
 */
export default function BathLabHero() {
  const root = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"sketch" | "space">("sketch");

  useEffect(() => {
    const el = root.current;
    if (!el || !motionOK()) {
      el?.classList.add("is-inked");
      return;
    }
    const play = () => {
      gsap
        .timeline()
        .fromTo(el.querySelectorAll(".blh-line"), { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 0.9, stagger: 0.08, ease: "expo.out" }, 0)
        .fromTo(el.querySelectorAll(".blh-fade"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.3)
        .fromTo(el.querySelectorAll(".blh-stage [data-ink]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", stagger: { amount: 1.2 } }, 0.1)
        .fromTo(el.querySelectorAll(".blh-stage .bl-note"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.12 }, 1.8)
        .add(() => el.classList.add("is-inked"));
    };
    // Arriving through the gateway, wait for the cells to clear.
    const gw = document.querySelector(".gw.is-active");
    if (gw) {
      window.addEventListener("gateway:arrived", play, { once: true });
      return () => window.removeEventListener("gateway:arrived", play);
    }
    play();
  }, []);

  const space = bathlabHero.space;
  return (
    <section ref={root} id="top" className="blh" aria-labelledby="blh-title">
      <div className="bl-wrap blh-grid">
        <div className="blh-copy">
          <h1 id="blh-title" className="bl-display blh-title">
            {bathlab.headline.map((l) => (
              <span key={l} className="blh-mask">
                <span className="blh-line">{l}</span>
              </span>
            ))}
          </h1>
          <p className="blh-fade bl-lead">Bathroom design, renovation and creation, from the first sketch to the finished room.</p>
          <div className="blh-fade blh-actions">
            <a href="#contact" className="bl-btn">
              Start a bathroom project
            </a>
            <a href="#concepts" className="bl-link">
              See the concepts
            </a>
          </div>
        </div>

        <figure className={`blh-stage is-${mode}`}>
          <div className="blh-sketch">
            {bathlabHero.sketch ? (
              <Image src={bathlabHero.sketch.src} alt={bathlabHero.sketch.alt} fill sizes="(min-width: 900px) 60vw, 100vw" priority />
            ) : (
              <BathroomScene />
            )}
          </div>
          <div className="blh-space" aria-hidden={mode !== "space"}>
            {space ? (
              <Image src={space.src} alt={space.alt} fill sizes="(min-width: 900px) 60vw, 100vw" />
            ) : (
              <div className="blh-space-ph">
                <BathroomScene annotate={false} title="" />
                <span className="bl-tag">Matching render to come</span>
              </div>
            )}
          </div>
          <div className="blh-toggle" role="group" aria-label="View the bathroom as">
            <button type="button" aria-pressed={mode === "sketch"} onClick={() => setMode("sketch")}>
              Sketch
            </button>
            <button type="button" aria-pressed={mode === "space"} onClick={() => setMode("space")}>
              Space
            </button>
          </div>
          <figcaption className="bl-tag blh-cap">Concept illustration</figcaption>
        </figure>
      </div>
    </section>
  );
}
