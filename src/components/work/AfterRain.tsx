"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import FadeImage from "@/components/media/FadeImage";
import { RevealText } from "@/components/motion/Reveal";
import { onEnter } from "@/lib/onEnter";

const Scene = dynamic(() => import("./RainScene"), { ssr: false });

/** Cut from OSDO's own photographs so that each building's foot is the waterline. */
const fronts = [
  { href: "/projects/kaaliyas-steakhouse", title: "KAALIYAS. Steakhouse", src: "/media/projects/kaaliyas-steakhouse/after-rain.webp" },
  { href: "/projects/bella-pizzeria", title: "Bella Pizzeria", src: "/media/projects/bella-pizzeria/after-rain.webp" },
];

/**
 * After the rain: OSDO's two restaurants side by side above one sheet of
 * water that mirrors them and answers the hand. Laptop and desktop; its code
 * is fetched only as it comes near, and without it the reflection is still.
 */
export default function AfterRain() {
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    return onEnter(root.current!, 100, () => setNear(true));
  }, []);
  return (
    <section ref={root} className="rain" aria-labelledby="rain-title" data-nav-tone="ivory">
      <div className="rain-front">
        {fronts.map((f) => (
          <Link key={f.href} href={f.href} className="rain-pic" aria-label={f.title} data-cursor="View project">
            {near ? <FadeImage src={f.src} alt="" fill loading="eager" sizes="46vw" /> : null}
          </Link>
        ))}
      </div>
      <div className="rain-water">
        <div className="rain-still" aria-hidden="true">
          {fronts.map((f) => (
            <span key={f.href} className="rain-pic">
              {near ? <FadeImage src={f.src} alt="" fill loading="eager" sizes="46vw" /> : null}
            </span>
          ))}
        </div>
        {near ? <Scene /> : null}
        <div className="rain-copy">
          <RevealText as="h2" id="rain-title" className="t-xl" text={["After the rain"]} start="top 100%" />
          <p className="t-small">The photographs are real. The water is drawn, so go ahead and touch it.</p>
        </div>
      </div>
    </section>
  );
}
