"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import FadeImage from "@/components/media/FadeImage";
import { RevealText } from "@/components/motion/Reveal";
import { gsap, motionOK } from "@/lib/gsap";
import { prepare } from "@/lib/quiet";
import { seatPlaces } from "@/content/seats";
import SeatPlan from "./SeatPlan";

const seats = seatPlaces.flatMap((p) => p.seats.map((s) => ({ ...s, place: p.title })));

/**
 * Take a seat: a restaurant is judged from its tables. Six of them, three at
 * KAALIYAS and three at Bella, drawn as plan symbols; choose one and the room
 * is seen from that chair. Moving the pointer over the view, or a finger
 * sideways across it, looks around.
 */
export default function TakeSeat() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const views = useRef<(HTMLDivElement | null)[]>([]);
  const picks = useRef<(HTMLButtonElement | null)[]>([]);
  const [near, setNear] = useState(0); // 1: the first view, 2: all of them
  const [at, setAt] = useState(0);
  const look = useRef(seats[0].look);
  const top = useRef(1);
  const shown = useRef(0);

  // each view covers the stage with room to spare; `look` slides it along
  const place = (i: number, x: number, seconds: number) => {
    const v = views.current[i];
    const s = stage.current;
    if (!v || !s) return;
    const spare = v.offsetWidth - s.clientWidth;
    gsap.to(v, { x: -spare * Math.min(1, Math.max(0, x)), duration: motionOK() ? seconds : 0, ease: "power3.out", overwrite: "auto" });
  };

  useEffect(() => {
    const a = prepare(root.current!, () => setNear((n) => Math.max(n, 1)), 100);
    // the other five views, once the first is in and nobody is moving
    const b = prepare(root.current!, () => setNear(2), -60, 60);
    const ro = new ResizeObserver(() => seats.forEach((s, i) => place(i, i === shown.current ? look.current : s.look, 0)));
    ro.observe(stage.current!);
    return () => {
      a();
      b();
      ro.disconnect();
    };
  }, []);

  const sit = (i: number) => {
    if (i === shown.current) return;
    shown.current = i;
    setAt(i);
    setNear(2);
    const v = views.current[i]!;
    look.current = seats[i].look;
    const open = () => {
      if (shown.current !== i) return;
      gsap.set(v, { zIndex: ++top.current });
      if (!motionOK()) {
        place(i, look.current, 0);
        gsap.set(v.parentElement, { zIndex: top.current });
        return;
      }
      // the view opens from the table you chose, as the head turns to it
      const s = stage.current!.getBoundingClientRect();
      const b = picks.current[i]!.getBoundingClientRect();
      const y = Math.min(88, Math.max(12, ((b.top + b.height / 2 - s.top) / s.height) * 100));
      const w = v.parentElement!;
      gsap.set(w, { zIndex: top.current });
      gsap.fromTo(
        w,
        { clipPath: `inset(${y - 9}% 0% ${91 - y}% 100%)` },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "expo.out", overwrite: true }
      );
      gsap.set(v, { x: -(v.offsetWidth - s.width) * Math.min(1, look.current + 0.28) });
      place(i, look.current, 1.5);
    };
    const img = v.querySelector("img");
    if (img) img.decode().then(open, open);
    else requestAnimationFrame(() => (v.querySelector("img")?.decode() ?? Promise.resolve()).then(open, open));
  };

  return (
    <section ref={root} className="seat" aria-labelledby="seat-title" data-section="Projects">
      <div
        ref={stage}
        className="seat-stage"
        data-cursor="Look around"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          // a finger drags the room along; a pointer looks where it points
          if (e.pointerType === "touch") look.current = Math.min(1, Math.max(0, look.current - e.movementX / r.width));
          else look.current = ((e.clientX - r.left) / r.width - 0.5) * 1.15 + 0.5;
          place(shown.current, look.current, e.pointerType === "touch" ? 0.35 : 1.1);
        }}
      >
        {seats.map((s, i) => (
          <div key={s.name} className="seat-view" style={{ zIndex: i ? 0 : 1 }} aria-hidden={at !== i}>
            <div ref={(el) => void (views.current[i] = el)} style={{ ["--ar" as string]: (s.photo.width / s.photo.height).toFixed(4) }}>
              {near > (i ? 1 : 0) ? <FadeImage src={s.photo.src} alt={at === i ? s.photo.alt : ""} fill loading="eager" sizes="(min-width: 900px) 95vw, 110vw" /> : null}
            </div>
          </div>
        ))}
      </div>
      <div className="seat-side">
        <RevealText as="h2" id="seat-title" className="t-xxl seat-head" text={["Take", "a seat"]} />
        <p className="t-m seat-lead">Two restaurants by OSDO, seen from their tables. Choose yours.</p>
        {seatPlaces.map((p, g) => (
          <div key={p.href} className="seat-place" role="group" aria-label={p.title}>
            <Link href={p.href} className="seat-title u-line" data-cursor="View project">
              {p.title}
            </Link>
            <div className="seat-row">
              {p.seats.map((s, k) => {
                const i = g * 3 + k;
                return (
                  <button
                    key={s.name}
                    ref={(el) => void (picks.current[i] = el)}
                    type="button"
                    className={`seat-pick ${at === i ? "is-on" : ""}`}
                    aria-pressed={at === i}
                    onPointerEnter={(e) => e.pointerType !== "touch" && sit(i)}
                    onFocus={() => sit(i)}
                    onClick={() => sit(i)}
                  >
                    <SeatPlan plan={s.plan} />
                    <span className="t-note">{s.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
