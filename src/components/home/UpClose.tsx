"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import FadeImage from "@/components/media/FadeImage";
import { RevealText } from "@/components/motion/Reveal";
import { surfaces } from "@/content/surfaces";
import { onEnter } from "@/lib/onEnter";
import { prepare } from "@/lib/quiet";

/**
 * Up close: five surfaces from OSDO's own rooms, side by side like samples on a
 * rack. Hover, focus or tap one and it draws back until the whole room is in
 * view; it leads on to that project. One opens by itself to show how.
 */
export default function UpClose() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(-1);
  const [set, setSet] = useState(false);
  const [near, setNear] = useState(false);
  const tapped = useRef(false);

  useEffect(() => {
    let t = 0;
    const early = prepare(root.current!, () => {
      setNear(true);
      // on phones one stands open from the start: opening it in view would push the page down
      if (window.innerWidth < 900) setOpen(1);
    }, 100);
    const off = onEnter(root.current!.querySelector(".uc-rack")!, window.innerWidth < 900 ? -6 : -30, () => {
      setSet(true);
      t = window.setTimeout(() => setOpen((o) => (o < 0 ? 1 : o)), 1500);
    });
    return () => {
      early();
      off();
      clearTimeout(t);
    };
  }, []);

  return (
    <section ref={root} className="uc" aria-labelledby="uc-title" data-section="Projects">
      <div className="uc-head">
        <RevealText as="h2" id="uc-title" className="t-xxl" text={["Up close"]} />
        <p className="t-m">Surfaces from OSDO&apos;s projects and its own office. Each one draws back to its room.</p>
      </div>
      <ul className={`uc-rack ${set ? "is-set" : ""} ${open < 0 ? "uc-rack--rest" : ""}`}>
        {surfaces.map((s, i) => {
          const ar = s.photo.width / s.photo.height;
          return (
            <li key={s.name} className={open === i ? "is-open" : ""} style={{ ["--i" as string]: i }}>
              <Link
                href={s.href}
                aria-label={`${s.name}, ${s.place}`}
                data-cursor={s.href === "/office" ? "Visit the office" : "View project"}
                onPointerEnter={(e: React.PointerEvent) => e.pointerType !== "touch" && setOpen(i)}
                onPointerDown={(e: React.PointerEvent) => (tapped.current = e.pointerType === "touch" && open !== i)}
                onFocus={() => !tapped.current && setOpen(i)}
                onClickCapture={(e: React.MouseEvent) => {
                  // the first tap opens it, the next one follows the link
                  if (!tapped.current) return;
                  e.preventDefault();
                  e.stopPropagation();
                  tapped.current = false;
                  setOpen(i);
                }}
              >
                <span className="uc-window">
                  <span
                    className="uc-photo"
                    style={{
                      ["--ar" as string]: ar.toFixed(4),
                      ["--x" as string]: 0.5 - s.at[0],
                      ["--y" as string]: 0.5 - s.at[1],
                      ["--z" as string]: s.close,
                      ["--fy" as string]: 0.5 - (s.focus ?? 0.5),
                    }}
                  >
                    {near ? <FadeImage src={s.photo.src} alt="" fill loading="eager" sizes={ar > 1 ? "(min-width: 900px) 110vw, 120vw" : "(min-width: 900px) 80vw, 100vw"} /> : null}
                  </span>
                </span>
                <span className="uc-cap">
                  <span className="uc-name">{s.name}</span>
                  <span className="uc-place t-note">{s.place}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
