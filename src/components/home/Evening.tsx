"use client";

import Image from "next/image";
import { useRef } from "react";
import { Link } from "@/components/layout/PageTransition";
import { gsap, useGSAP, follow } from "@/lib/gsap";
import { onEnter } from "@/lib/onEnter";
import { evening } from "@/content/evening";
import type { Project } from "@/content/types";

const { shots } = evening;
const T0 = shots[0].at;
const T1 = shots[shots.length - 1].at;
const clock = (m: number) => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (k: number) => k * k * (3 - 2 * k);
/** When each next photograph comes down, as shares of the scroll; between them the view rests. */
const FALLS = [
  [0.06, 0.28],
  [0.38, 0.62],
  [0.72, 0.92],
];

/**
 * One evening at Bella, laptop and desktop. The terrace was photographed on a
 * single evening while the light went, so here scrolling is the time passing:
 * evening comes down over the terrace from the sky, photograph by photograph,
 * and a rule marked in minutes keeps the hour. Elsewhere Bella's ordinary
 * preview stands in its place (CSS, .ed-item--eve).
 */
export default function Evening({ project, n }: { project: Project; n: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const falls = gsap.utils.toArray<HTMLElement>(".eve-fall", el);
        const inners = falls.map((f) => f.firstElementChild as HTMLElement);
        const views = gsap.utils.toArray<HTMLElement>(".eve-view", el);
        const time = el.querySelector<HTMLElement>(".eve-time")!;
        const mark = el.querySelector<HTMLElement>(".eve-mark")!;
        let shown = "";
        const draw = (p: number) => {
          let now = T0;
          falls.forEach((f, i) => {
            const k = ease(clamp((p - FALLS[i][0]) / (FALLS[i][1] - FALLS[i][0])));
            now += (shots[i + 1].at - shots[i].at) * k;
            // the shade moves down and the photograph moves up within it by the
            // same amount, so the picture stands still while it is uncovered
            f.style.transform = `translate3d(0, ${(k - 1) * 100}%, 0)`;
            inners[i].style.transform = `translate3d(0, ${(1 - k) * 100}%, 0)`;
            f.style.visibility = k > 0 ? "visible" : "hidden";
            // what is wholly covered need not be drawn
            views[i].style.visibility = k >= 1 ? "hidden" : "";
          });
          const text = clock(now + 0.001);
          if (text !== shown) time.textContent = shown = text;
          mark.style.transform = `translate3d(${((now - T0) / (T1 - T0)) * 100}%, 0, 0)`;
        };
        const state = { p: 0 };
        draw(0);
        const tween = gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => draw(state.p),
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: follow() },
        });
        // every photograph is ready before the first is reached
        const forget = onEnter(el, 150, () => el.querySelectorAll("img").forEach((i) => i.setAttribute("loading", "eager")));
        return () => {
          forget();
          tween.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="eve" data-nav-tone="ivory">
      <Link href={`/projects/${project.slug}`} className="eve-stick" data-cursor="View project">
        {shots.map(({ media }, i) => {
          const view = (
            <span className="eve-view" key={media.src}>
              <Image src={media.src} alt={media.alt} fill sizes="(min-width: 900px) 100vw, 1px" />
            </span>
          );
          return i ? (
            <span className="eve-fall" key={media.src}>
              {view}
            </span>
          ) : (
            view
          );
        })}
        <div className="eve-foot">
          <div className="eve-say">
            <span className="ex-num" aria-hidden="true">
              {String(n).padStart(2, "0")}
            </span>
            <h3 className="t-xl">{project.title}</h3>
            <span className="t-small eve-line">One evening on the terrace, as the light went.</span>
            <span className="u-line u-line--on t-small eve-go">View project</span>
          </div>
          <span className="eve-time t-xxl" aria-hidden="true">
            {clock(T0)}
          </span>
          <span className="eve-rule" aria-hidden="true">
            {Array.from({ length: T1 - T0 + 1 }, (_, i) => (
              <i key={i} className={shots.some((s) => s.at === T0 + i) ? "is-shot" : undefined} />
            ))}
            <span className="eve-mark" />
          </span>
        </div>
      </Link>
    </div>
  );
}
