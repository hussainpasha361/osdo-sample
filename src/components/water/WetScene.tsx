"use client";

import { useEffect, useRef } from "react";
import { OSDO_WORDMARK } from "@/components/brand/logos";
import { motionOK } from "@/lib/gsap";
import { liveCanvas } from "@/lib/liveCanvas";
import { createWetGround } from "./wetGround";

export type WetLook = {
  /** Fades into the section's own ground instead of ending in the dark. */
  fade?: boolean;
  /** How much dry ground shows between the puddles, 0 to 1. */
  dry?: number;
};

/**
 * The live water, loaded by WetFloor. It mirrors what really stands above it
 * in its section: the photographs (and the footer's OSDO letters), wherever
 * they are on the screen, against the section's own colour.
 */
export default function WetScene({ fade = false, dry = 1 }: WetLook) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const box = c.parentElement!;
    const section = box.closest<HTMLElement>("section, footer")!;
    const photos = [...section.querySelectorAll("img")].filter((p) => !box.contains(p));
    const word = section.querySelector<SVGSVGElement>(".footer-word");
    const still = !motionOK();
    const ground = createWetGround(c);
    if (!ground) return;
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

    // where everything stands, measured from the waterline
    const survey = () => {
      const foot = box.getBoundingClientRect();
      return { foot, at: photos.map((p) => ({ p, f: frameOf(p).getBoundingClientRect() })) };
    };
    const keyOf = ({ foot, at }: ReturnType<typeof survey>) =>
      at.map(({ p, f }) => (p.naturalWidth ? `${Math.round((f.left - foot.left) / 2)},${Math.round((f.bottom - foot.top) / 2)},${Math.round(f.height / 3)}` : "")).join();
    let key: string | null = null; // null until the first picture is painted
    let sharp = false;
    let since = 0;
    const paint = (s: ReturnType<typeof survey>, wide: number) => {
      const { foot, at } = s;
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
        if (!p.naturalWidth || f.bottom < foot.top - tall || f.top > foot.top) continue;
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
        const cover = Math.max(iw / p.naturalWidth, ih / p.naturalHeight);
        const [px, py] = getComputedStyle(p).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
        const dw = p.naturalWidth * cover;
        const dh = p.naturalHeight * cover;
        const ox = turn ? 0 : i.left + i.width / 2 - f.left - f.width / 2;
        const oy = turn ? 0 : i.top + i.height / 2 - f.top - f.height / 2;
        x.drawImage(p, ox - iw / 2 + (iw - dw) * px, oy - ih / 2 + (ih - dh) * py, dw, dh);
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
      ground.mirror(scene, foot.height / tall);
    };
    // repaint only when something above has moved: small while it moves, sharp once it rests
    const keep = (dt: number) => {
      since += dt;
      if (key !== null && since < 90) return;
      const s = survey();
      const now = keyOf(s);
      if (now !== key) {
        sharp = key === null;
        key = now;
        since = 0;
        paint(s, sharp ? 1536 : 768);
      } else if (!sharp && since > 260) {
        sharp = true;
        paint(s, 1536);
      }
    };

    let at: [number, number] | null = null;
    let next = 500;
    const live = liveCanvas(c, box, {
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
    return () => {
      photos.forEach((p) => p.removeEventListener("load", again));
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointerleave", leave);
      live.destroy();
      ground.destroy();
    };
  }, [fade, dry]);
  return <canvas ref={ref} aria-hidden="true" />;
}
