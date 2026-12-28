"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import FadeImage from "@/components/media/FadeImage";
import { RevealText } from "@/components/motion/Reveal";
import { rooms } from "@/content/rooms";
import { gsap, motionOK } from "@/lib/gsap";

/**
 * Step inside: six rooms OSDO has built, seen together. Choose one and its
 * doorway, arched like the one in OSDO's mark, opens until you are standing in
 * the room; the others stay one step away.
 */
export default function StepInside() {
  const grid = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const doors = useRef<(HTMLButtonElement | null)[]>([]);
  const close = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const left = useRef(-1); // the doorway to stand at again after stepping back
  const [at, setAt] = useState(-1); // the room you are in
  const [was, setWas] = useState(-1); // the one you came from, still behind it

  const n = rooms.length;
  const open = at >= 0;

  /** The doorway: the chosen room's own place in the grid, with an arched head. */
  const doorway = (i: number) => {
    const g = grid.current!.getBoundingClientRect();
    const b = doors.current[i]!.getBoundingClientRect();
    const w = Math.min(b.width, b.height * 0.72);
    const l = b.left + (b.width - w) / 2 - g.left;
    return `inset(${b.top - g.top}px ${g.width - l - w}px ${g.bottom - b.bottom}px ${l}px round ${w / 2}px ${w / 2}px 0px 0px)`;
  };
  const OPEN = "inset(0px 0px 0px 0px round 0px 0px 0px 0px)";

  const enter = (i: number) => {
    if (i === at) return;
    if (at < 0) {
      // the whole room should be in view as its doorway opens
      const r = grid.current!.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(grid.current!).scrollMarginTop) || 0;
      if (r.top < top - 4 || r.bottom > window.innerHeight + 4) {
        if (window.__lenis) window.__lenis.scrollTo(grid.current!, { duration: 0.9 });
        else grid.current!.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto", block: "start" });
      }
    }
    setWas(at);
    setAt(i);
  };

  // the room's photograph is mounted; open its doorway as soon as it can be painted
  useEffect(() => {
    if (at < 0) {
      if (left.current >= 0) doors.current[left.current]?.focus({ preventScroll: true });
      left.current = -1;
      return;
    }
    const el = layer.current?.querySelector<HTMLElement>(".step-room.is-on");
    const img = el?.querySelector("img");
    if (!el || !img) return;
    if (was < 0) close.current?.focus({ preventScroll: true });
    if (!motionOK()) return;
    const from = doorway(at);
    gsap.set(el, { clipPath: from });
    let gone = false;
    const go = () => {
      if (gone) return;
      gsap.to(el, { clipPath: OPEN, duration: 1, ease: "expo.inOut", clearProps: "clipPath" });
      gsap.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.5, ease: "expo.out", clearProps: "transform" });
    };
    // never kept waiting long for a slow connection: the grid's own picture lies underneath
    Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 350))]).then(go);
    return () => {
      gone = true;
      gsap.killTweensOf([el, img]);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);

  const leave = () => {
    const i = at;
    const el = layer.current?.querySelector<HTMLElement>(".step-room.is-on");
    const done = () => {
      left.current = i;
      setAt(-1);
      setWas(-1);
    };
    if (!el || !motionOK()) return done();
    setWas(-1);
    gsap.fromTo(el, { clipPath: OPEN }, { clipPath: doorway(i), duration: 0.62, ease: "expo.inOut", overwrite: true, onComplete: done });
  };

  const room = rooms[at];
  return (
    <section className="step" aria-labelledby="step-title" data-section="Step Inside" data-nav-tone="ivory">
      <header className="step-head">
        <RevealText as="h2" id="step-title" className="duo step-title" text="Step Inside" />
        <p className="t-m step-lead">Six rooms by OSDO. Choose a doorway.</p>
      </header>

      <div
        ref={grid}
        className={`step-grid ${open ? "is-open" : ""}`}
        onKeyDown={(e) => {
          if (!open) return;
          if (e.key === "Escape") leave();
          else if (e.key === "ArrowRight") enter((at + 1) % n);
          else if (e.key === "ArrowLeft") enter((at - 1 + n) % n);
        }}
      >
        <ul inert={open}>
          {rooms.map((r, i) => (
            <li key={r.photo.src}>
              <button ref={(b) => void (doors.current[i] = b)} type="button" onClick={() => enter(i)} aria-label={`Step inside: ${r.name}, ${r.place}`} data-cursor="Step inside">
                <span className="step-pic">
                  <FadeImage src={r.photo.src} alt="" fill sizes={i === 0 || i === n - 1 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 42vw, 72vw"} />
                </span>
                <span className="step-tag" aria-hidden="true">
                  {r.name}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {open ? (
          <div
            ref={layer}
            className="step-layer"
            onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
            onPointerUp={(e) => {
              const s = swipe.current;
              swipe.current = null;
              if (!s || e.pointerType !== "touch") return;
              const dx = e.clientX - s.x;
              if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(e.clientY - s.y)) enter((at + (dx < 0 ? 1 : -1) + n) % n);
            }}
          >
            {[was, at].map((i) =>
              i >= 0 ? (
                <div key={rooms[i].photo.src} className={`step-room ${i === at ? "is-on" : ""}`}>
                  <FadeImage src={rooms[i].photo.src} alt={i === at ? rooms[i].photo.alt : ""} fill loading="eager" sizes="(min-width: 900px) 100vw, 230vw" />
                </div>
              ) : null
            )}
            <div className="step-bar">
              <p aria-live="polite">
                <span className="step-name">{room.name}</span>
                <Link href={room.href} className="u-line u-line--on">
                  {room.place}
                </Link>
              </p>
              <div className="step-btns">
                <button type="button" onClick={() => enter((at - 1 + n) % n)} aria-label="Previous room">
                  <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                    <path d="M7 1 1 7l6 6M1 7h18" />
                  </svg>
                </button>
                <button type="button" onClick={() => enter((at + 1) % n)} aria-label="Next room">
                  <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
                    <path d="m13 1 6 6-6 6M19 7H1" />
                  </svg>
                </button>
                <button ref={close} type="button" className="step-out" onClick={leave}>
                  Step back
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
