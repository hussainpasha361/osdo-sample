"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { gsap, useGSAP, follow } from "@/lib/gsap";
import { onEnter } from "@/lib/onEnter";
import { markBuilding } from "@/components/brand/Wordmark";
import { officeGallery } from "@/content/office";

const photo = officeGallery.find((p) => p.src.endsWith("office-glass-partition.webp"))!;
const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/**
 * The scene itself, loaded by StepInside. OSDO's mark is an arch with a round window over it, so here it
 * is one: it stands on a ground line in an olive wall with the real office
 * visible through its openings. Scrolling walks you through the doorway until
 * the photograph fills the screen, and the office section follows.
 *
 * Decorative: the office section below says and shows the same.
 */
export default function StepInsideScene() {
  const root = useRef<HTMLDivElement>(null);
  const mark = useMemo(markBuilding, []);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const stick = el;
        const track = el.parentElement!;
        const svg = el.querySelector<SVGSVGElement>(".si-wall")!;
        const world = el.querySelector<SVGGElement>(".si-world")!;
        const guides = el.querySelector<SVGGElement>(".si-guides")!;
        const pic = el.querySelector<HTMLElement>(".si-photo img")!;
        const grain = el.querySelector<HTMLElement>(".si-grain")!;
        const copy = el.querySelector<HTMLElement>(".si-copy")!;
        const { box, door } = mark;
        // the point walked towards: the middle of the doorway, a little above its foot
        const fx = door.x + door.w / 2;
        const fy = door.y + door.h * 0.62;
        let vw = 0;
        let vh = 0;
        let k0 = 1;
        let k1 = 1;
        const from = { x: 0, y: 0 };
        const measure = () => {
          vw = stick.clientWidth;
          vh = stick.clientHeight;
          svg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
          k0 = (vh * 0.6) / box.h;
          // wide enough that the doorway's own edges have passed the screen's
          k1 = Math.max((vw / door.w) * 2.2, (vh / door.h) * 2.6);
          // the building stands to the right of centre, on the ground line
          from.x = vw * 0.6 + (fx - (box.x + box.w / 2)) * k0;
          from.y = vh * 0.86 + (fy - (box.y + box.h)) * k0;
        };
        const draw = (p: number) => {
          const walk = smooth(0.06, 0.86, p);
          // constant walking pace: the scale grows by the same factor each step
          const k = k0 * Math.pow(k1 / k0, walk);
          const c = smooth(0, 0.55, walk);
          const x = from.x + (vw / 2 - from.x) * c;
          const y = from.y + (vh / 2 - from.y) * c;
          world.setAttribute("transform", `translate(${x} ${y}) scale(${k}) translate(${-fx} ${-fy})`);
          guides.style.opacity = String(1 - smooth(0.02, 0.3, walk));
          grain.style.opacity = String(1 - smooth(0.3, 0.75, walk));
          copy.style.opacity = String(1 - smooth(0.04, 0.2, walk));
          copy.style.transform = `translate3d(${-60 * smooth(0, 0.3, walk)}px, 0, 0)`;
          pic.style.transform = `scale(${1.22 - 0.22 * smooth(0, 1, p)})`;
          svg.style.visibility = walk >= 1 ? "hidden" : "visible";
        };
        measure();
        const state = { p: 0 };
        draw(0);
        const tween = gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => draw(state.p),
          scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: follow(), onRefresh: () => (measure(), draw(state.p)) },
        });
        // the photograph is worth having ready just before it is needed
        const forget = onEnter(track, 150, () => pic.setAttribute("loading", "eager"));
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
    <div ref={root} className="si-stick">
      <div className="si-photo">
        <Image src={photo.src} alt="" fill sizes="(min-width: 900px) 100vw, 1px" />
      </div>
      <svg className="si-wall" preserveAspectRatio="none">
        <g className="si-world">
          <path className="si-plaster" fillRule="evenodd" d={`M-6000 -6000H6000V6000H-6000Z${mark.openings}`} />
          <path className="si-mark" fillRule="evenodd" d={mark.shape} />
          <g className="si-guides">
            <path d={`M-3000 ${mark.box.y + mark.box.h}H4000`} />
            <path d={`M${mark.box.x + mark.box.w / 2} -400V900`} />
            <path d={`M${mark.box.x} -400V900M${mark.box.x + mark.box.w} -400V900`} className="is-faint" />
          </g>
        </g>
      </svg>
      <div className="si-grain" />
      <p className="si-copy">
        <span className="t-xl">Step inside</span>
      </p>
    </div>
  );
}
