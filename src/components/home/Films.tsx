"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RevealText } from "@/components/motion/Reveal";
import { films } from "@/content/films";
import { site } from "@/content/site";

const list = films.slice(0, 4);

/** How far a film stands from the one in front: 0 is the front, -1 and 1 the two beside it. */
const away = (i: number, at: number) => {
  const d = (i - at + list.length) % list.length;
  return d > list.length / 2 ? d - list.length : d;
};

/**
 * Films, as a small screening room: the chosen reel stands in front, the
 * others wait dimmed behind it, and the room takes its light from the film.
 * Its colours fall on the wall behind and lie on the floor in front, and move
 * with it once it plays. Nothing downloads until a visitor presses play; then
 * that film loads and plays with sound, and leaving the section pauses it.
 * Each links to the reel on Instagram (or the profile until its own link is
 * supplied).
 */
export default function Films() {
  const root = useRef<HTMLElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const posters = useRef<(HTMLImageElement | null)[]>([]);
  const glows = useRef<(HTMLCanvasElement | null)[]>([]);
  const floors = useRef<(HTMLCanvasElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);

  /** Throws a frame's light: a few soft pixels for the wall, a few more for the floor. */
  const light = useCallback((i: number, from: CanvasImageSource | null) => {
    if (!from) return;
    const wall = glows.current[i]?.getContext("2d");
    const floor = floors.current[i]?.getContext("2d");
    wall?.drawImage(from, 0, 0, wall.canvas.width, wall.canvas.height);
    floor?.drawImage(from, 0, 0, floor.canvas.width, floor.canvas.height);
  }, []);

  // posters already in the cache never announce themselves
  useEffect(() => posters.current.forEach((p, i) => p?.complete && p.naturalWidth && light(i, p)), [light]);

  // Pause when the section leaves the screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setPlaying(false));
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i !== at || !playing) {
        if (!v.paused) v.pause();
        return;
      }
      if (!v.getAttribute("src") && list[i].src) v.src = list[i].src!;
      v.muted = false;
      v.play().catch((e: DOMException) => {
        if (e.name === "AbortError") return; // paused again before it began
        // Sound blocked: play muted rather than not at all.
        v.muted = true;
        v.play().catch(() => setPlaying(false));
      });
    });
    if (!playing) return;
    const t = window.setInterval(() => {
      const v = vids.current[at];
      if (!v || v.readyState < 2) return;
      light(at, v);
      if (v.duration) bars.current[at]!.style.transform = `scaleX(${v.currentTime / v.duration})`;
    }, 90);
    return () => clearInterval(t);
  }, [at, playing, light]);

  const show = (i: number) => {
    if (i === at) return;
    setPlaying(false);
    setAt(i);
  };

  return (
    <section ref={root} id="films" className="films" aria-labelledby="films-title" data-nav-tone="ivory" data-section="Films">
      <div className="films-layout">
        <div className="films-head">
          <RevealText as="h2" id="films-title" className="t-xxl" text="Films" />
          <p className="t-m films-lede">Reels from the office. Choose one, then press play.</p>
        </div>

        <div
          className="films-stage"
          onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s || e.pointerType !== "touch") return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - s.y)) show((at + (dx < 0 ? 1 : -1) + list.length) % list.length);
          }}
        >
          {list.map((f, i) => {
            const o = away(i, at);
            const on = i === at && playing;
            return (
              <div key={f.id} className={`film ${o ? "" : "is-front"} ${on ? "is-playing" : ""}`} style={{ ["--o" as string]: o, ["--d" as string]: Math.abs(o), zIndex: 5 - Math.abs(o) }}>
                <canvas ref={(c) => void (glows.current[i] = c)} className="film-glow" width={7} height={11} aria-hidden="true" />
                <div className="film-frame">
                  {f.poster ? (
                    // Plain img: posters are small and already sized for the screen.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img ref={(p) => void (posters.current[i] = p)} className="film-poster" src={f.poster} alt="" loading="lazy" decoding="async" onLoad={(e) => light(i, e.currentTarget)} />
                  ) : null}
                  {f.src ? (
                    <video ref={(v) => void (vids.current[i] = v)} className="film-video" playsInline loop preload="none" aria-label={f.alt} />
                  ) : (
                    <span className="film-empty t-note">Footage to come</span>
                  )}
                  <button
                    type="button"
                    className="film-play"
                    tabIndex={o ? -1 : 0}
                    onClick={() => (o ? show(i) : f.src && setPlaying((p) => !p))}
                    aria-pressed={o ? undefined : on}
                    aria-label={o ? `Bring ${f.title} forward` : `${on ? "Pause" : "Play"} ${f.title}`}
                    data-cursor={o ? "Bring forward" : on ? "Pause" : "Play"}
                  >
                    {f.src ? (
                      <span className="film-play-icon" aria-hidden="true">
                        <svg viewBox="0 0 20 20" width="20" height="20">
                          <path d={on ? "M6 4h3v12H6zM11 4h3v12h-3z" : "M6 3.5v13l10.5-6.5z"} fill="currentColor" />
                        </svg>
                      </span>
                    ) : null}
                  </button>
                </div>
                <canvas ref={(c) => void (floors.current[i] = c)} className="film-floor" width={44} height={70} aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div className="films-list">
          <ol>
            {list.map((f, i) => (
              <li key={f.id} className={i === at ? "is-on" : ""}>
                <button type="button" className="films-pick" onClick={() => show(i)} aria-current={i === at ? "true" : undefined}>
                  {f.title}
                </button>
                <a href={f.instagram ?? site.instagram.url} target="_blank" rel="noreferrer" className="film-ig" aria-label={`${f.title} on Instagram`}>
                  <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
                  </svg>
                </a>
                <span className="films-bar" aria-hidden="true">
                  <span ref={(b) => void (bars.current[i] = b)} />
                </span>
              </li>
            ))}
          </ol>
          <a href={site.instagram.url} target="_blank" rel="noreferrer" className="btn-line btn-line--onolive films-ig-btn" data-cursor="Instagram">
            <span>Explore More on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
