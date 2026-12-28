"use client";

import Image from "next/image";
import { useRef } from "react";
import { caveatNote } from "@/fonts/caveat";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { onEnter } from "@/lib/onEnter";
import BathLabLogo from "@/components/brand/BathLabLogo";
import Note from "@/components/bathlab/Note";
import Drawn from "@/components/bathlab/Drawn";
import { bathlab, sketchToSpace } from "@/content/bathlab";

/**
 * BathLab's invitation on the OSDO homepage, built around its middle: the logo
 * and the way in, with one bathroom drawn in ink on the left and the same room
 * as a design concept on the right. Everything enters BathLab through the gateway.
 */
export default function BathLabIntro() {
  const root = useRef<HTMLElement>(null);
  const { sketch, render } = sketchToSpace;
  useGSAP(
    () => {
      if (!motionOK()) return;
      const [l, r] = root.current!.querySelectorAll(".bli-pic");
      const tl = gsap.timeline({ paused: true, defaults: { duration: 1.2, ease: "expo.inOut" } });
      tl.fromTo(l, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0).fromTo(r, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0);
      return onEnter(root.current!, -38, () => tl.play());
    },
    { scope: root }
  );

  return (
    <section ref={root} className={`bli ${caveatNote.variable}`} aria-labelledby="bli-title" data-nav-tone="ivory" data-section="BathLab">
      <Link href="/bathlab" className="bli-side bli-side--l" tabIndex={-1} aria-hidden="true" data-cursor="Enter BathLab">
        <span className="bli-pic">
          <Image src={sketch.src} alt="" width={sketch.width} height={sketch.height} sizes="(min-width: 900px) 30vw, 46vw" />
        </span>
        <Drawn as="span" className="bli-note-wrap">
          <Note arrow="right">sketch to space</Note>
        </Drawn>
      </Link>
      <div className="bli-mid">
        <h2 id="bli-title" className="sr-only">
          BathLab by OSDO
        </h2>
        <BathLabLogo className="bli-logo" label={null} />
        <p className="t-m bli-text">{bathlab.summary}</p>
        <Link href="/bathlab" className="bli-btn">
          <span>Enter BathLab</span>
          <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </Link>
      </div>
      <Link href="/bathlab" className="bli-side bli-side--r" tabIndex={-1} aria-hidden="true" data-cursor="Enter BathLab">
        <span className="bli-pic">
          <Image src={render.src} alt="" width={render.width} height={render.height} sizes="(min-width: 900px) 30vw, 46vw" />
        </span>
        <span className="bli-cap t-note">Design concept</span>
      </Link>
    </section>
  );
}
