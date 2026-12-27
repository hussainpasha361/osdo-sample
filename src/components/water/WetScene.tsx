"use client";

import { useEffect, useRef } from "react";
import { OSDO_WORDMARK } from "@/components/brand/logos";
import { motionOK } from "@/lib/gsap";
import { liveCanvas, unpacked, type Live } from "@/lib/liveCanvas";
import { createWetGround, type WetGround } from "./wetGround";

export type WetLook = {
  /** Fades into the section's own ground instead of ending in the dark. */
  fade?: boolean;
  /** How much dry ground shows between the puddles, 0 to 1. */
  dry?: number;
};

/**
 * The live water, loaded by WetFloor. It mirrors what really stands above it
 * in its section: the photographs, a title (and the footer's OSDO letters), wherever
 * they are on the screen, against the section's own colour.
 */
export default function WetScene({ fade = false, dry = 1 }: WetLook) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const box = c.parentElement!;
    const section = box.closest<HTMLElement>("[data-wet], section, footer")!;
    const all = [...section.querySelectorAll("img")].filter((p) => !box.contains(p));
    const word = section.querySelector<SVGSVGElement>(".footer-word");
    // a title standing on the water, word by word as RevealText sets it
    const title = section.querySelector<HTMLElement>(".rain-title");
    const words = title ? [...title.querySelectorAll<HTMLElement>(".rv-i")] : [];
    const still = !motionOK();
    const small = window.innerWidth < 900;
    let gone = false;
    let stop = () => {};
    const start = (ground: WetGround) => {
      // the section's colour as the eye sees it: --wet where a grain lies over the flat colour
      const wall = getComputedStyle(section).getPropertyValue("--wet").trim() || getComputedStyle(section).backgroundColor;
      const letters = word ? OSDO_WORDMARK.letters.map((l) => new Path2D(l.d)) : [];
      const scene = document.createElement("canvas");
      // a canvas reads any CSS colour and hands it back as #rrggbb
      const pen = scene.getContext("2d")!;
      pen.fillStyle = wall;
      const hex = parseInt(String(pen.fillStyle).slice(1), 16);
      ground.look([hex >> 16, (hex >> 8) & 255, hex & 255], fade, dry);
      const frameOf = (p: HTMLElement) => p.closest<HTMLElement>("[data-tilt], .rain-pic, .bli-render, .clip, .media") ?? p;

      // only what stands near the water can be seen in it
      const line = box.getBoundingClientRect();
      const photos = all.filter((p) => {
        const f = frameOf(p).getBoundingClientRect();
        return f.width && f.bottom > line.top - line.height * 1.6;
      });
      // each photograph, unpacked once away from the page (see unpacked())
      const pics = new Map<HTMLImageElement, { src: string; pic: ImageBitmap | null; spot: number[] }>();
      const fetchPics = () =>
        photos.forEach((p) => {
          if (!p.naturalWidth || pics.get(p)?.src === p.currentSrc) return;
          const mine = {
            src: p.currentSrc,
            pic: pics.get(p)?.pic ?? null,
            spot: getComputedStyle(p)
              .objectPosition.split(" ")
              .map((v) => parseFloat(v) / 100),
          };
          pics.set(p, mine);
          unpacked(mine.src, Math.min(Math.round(p.offsetWidth * 1.5) || 480, small ? 480 : 800)).then((b) => {
            if (gone || !b) return;
            mine.pic = b;
            key = still ? null : ""; // still water is painted once, at once
            live.wake();
          });
        });

      // where everything stands, measured from the waterline
      const survey = () => {
        const foot = box.getBoundingClientRect();
        return { foot, at: photos.map((p) => ({ p, f: frameOf(p).getBoundingClientRect() })), said: words.map((e) => e.getBoundingClientRect()) };
      };
      const keyOf = ({ foot, at, said }: ReturnType<typeof survey>) =>
        said.map((r) => `${Math.round(r.left - foot.left)},${Math.round(r.top - foot.top)};`).join("") +
        at.map(({ p, f }) => (pics.get(p)?.pic ? `${Math.round((f.left - foot.left) / 2)},${Math.round((f.bottom - foot.top) / 2)},${Math.round(f.height / 3)}` : "")).join();
      let key: string | null = null; // null until the first picture is painted
      let sharp = false;
      let since = 0;
      const paint = (s: ReturnType<typeof survey>, wide: number) => {
        const { foot, at, said } = s;
        const tall = foot.height * 1.3;
        const k = wide / foot.width;
        scene.width = wide;
        scene.height = Math.round(tall * k);
        const x = scene.getContext("2d")!;
        x.fillStyle = wall;
        x.fillRect(0, 0, scene.width, scene.height);
        x.scale(k, k);
        x.translate(-foot.left, tall - foot.top);
        for (const { p, f } of at) {
          const { pic, spot = [] } = pics.get(p) ?? {};
          if (!pic || f.bottom < foot.top - tall || f.top > foot.top) continue;
          const tilted = frameOf(p);
          const turn = parseFloat(tilted.dataset.tilt ?? "0");
          const w = turn ? tilted.offsetWidth : f.width;
          const h = turn ? tilted.offsetHeight : f.height;
          x.save();
          x.translate(f.left + f.width / 2, f.top + f.height / 2);
          x.rotate((turn * Math.PI) / 180);
          x.beginPath();
          x.rect(-w / 2, -h / 2, w, h);
          x.clip();
          if (turn) {
            x.fillStyle = getComputedStyle(tilted).backgroundColor;
            x.fill();
          }
          const i = p.getBoundingClientRect();
          const iw = turn ? p.offsetWidth : i.width;
          const ih = turn ? p.offsetHeight : i.height;
          const cover = Math.max(iw / pic.width, ih / pic.height);
          const [px, py] = spot;
          const dw = pic.width * cover;
          const dh = pic.height * cover;
          const ox = turn ? 0 : i.left + i.width / 2 - f.left - f.width / 2;
          const oy = turn ? 0 : i.top + i.height / 2 - f.top - f.height / 2;
          x.drawImage(pic, ox - iw / 2 + (iw - dw) * px, oy - ih / 2 + (ih - dh) * py, dw, dh);
          x.restore();
        }
        if (word) {
          const r = word.getBoundingClientRect();
          const z = r.width / OSDO_WORDMARK.width;
          x.save();
          x.translate(r.left, r.top);
          x.scale(z, z);
          x.translate(-OSDO_WORDMARK.x, -OSDO_WORDMARK.y);
          x.fillStyle = getComputedStyle(word).color;
          letters.forEach((l) => x.fill(l));
          x.restore();
        }
        if (title) {
          const type = getComputedStyle(title);
          if ("letterSpacing" in x) x.letterSpacing = type.letterSpacing;
          x.fillStyle = type.color;
          x.globalAlpha = 0.5; // quieter than the letters, whose tails cross it
          words.forEach((e, i) => {
            const r = said[i];
            if (r.bottom < foot.top - r.height * 0.6) return; // only the line that meets the water
            x.font = `${getComputedStyle(e).fontWeight} ${type.fontSize} ${type.fontFamily}`;
            const m = x.measureText(e.textContent!);
            const mask = e.parentElement!.getBoundingClientRect();
            x.save();
            x.beginPath();
            x.rect(mask.left, mask.top, mask.width, mask.height);
            x.clip();
            // its line box holds the letters in the middle; the width is the page's own
            x.translate(r.left, r.top + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
            x.scale(r.width / m.width, 1);
            x.fillText(e.textContent!, 0, 0);
            x.restore();
          });
          x.globalAlpha = 1;
        }
        ground.mirror(scene, foot.height / tall);
      };
      // repaint only when something above has moved: small while it moves, sharp once
      // it rests. Looking costs a measurement of the page, so not on every frame.
      const [rough, fine] = small ? [420, 840] : [768, 1400];
      let looked = 0;
      const keep = (dt: number) => {
        since += dt;
        looked += dt;
        if (key !== null && looked < (title && !title.classList.contains("rv--done") ? 50 : sharp ? 200 : 110)) return;
        looked = 0;
        fetchPics();
        const s = survey();
        const now = keyOf(s);
        if (now !== key) {
          sharp = key === null;
          key = now;
          since = 0;
          paint(s, sharp ? fine : rough);
        } else if (!sharp && since > 260) {
          sharp = true;
          paint(s, fine);
        }
      };

      let at: [number, number] | null = null;
      let next = 500;
      const live: Live = liveCanvas(c, box, {
        resize(w, h) {
          ground.resize(w, h);
          key = null;
        },
        max: 1500,
        scale: 0.85,
        draw(dt, now) {
          keep(dt);
          next -= dt;
          // the last drops of the rain
          if (!still && next < 0) {
            next = 500 + Math.random() * 900;
            const x = 0.06 + Math.random() * 0.88;
            const y = 0.05 + Math.random() * 0.85;
            ground.touch(x, y, x, y, 0.5, 3.4);
          }
          ground.draw(dt, still ? 4000 : now);
          return !still;
        },
      });
      const again = () => ((key = null), live.wake());
      if (still) photos.forEach((p) => p.addEventListener("load", again));
      const where = (e: PointerEvent): [number, number] => {
        const r = c.getBoundingClientRect();
        return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
      };
      const move = (e: PointerEvent) => {
        const p = where(e);
        if (at && !still) ground.touch(at[0], at[1], p[0], p[1], Math.min(0.26, 0.04 + Math.hypot(p[0] - at[0], (p[1] - at[1]) * 0.4) * 5), 4.5);
        at = p;
      };
      const down = (e: PointerEvent) => {
        const p = where(e);
        if (!still) ground.touch(p[0], p[1], p[0], p[1], 0.9, 6);
      };
      const leave = () => (at = null);
      box.addEventListener("pointermove", move, { passive: true });
      box.addEventListener("pointerdown", down);
      box.addEventListener("pointerleave", leave);
      stop = () => {
        photos.forEach((p) => p.removeEventListener("load", again));
        box.removeEventListener("pointermove", move);
        box.removeEventListener("pointerdown", down);
        box.removeEventListener("pointerleave", leave);
        live.destroy();
        ground.destroy();
        pics.forEach(({ pic }) => pic?.close());
      };
    };
    createWetGround(c).then((g) => {
      if (g && gone) g.destroy();
      else if (g) start(g);
    });
    return () => {
      gone = true;
      stop();
    };
  }, [fade, dry]);
  return <canvas ref={ref} aria-hidden="true" />;
}
