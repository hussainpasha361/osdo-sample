"use client";

import { useEffect, useRef, useState } from "react";
import { RevealText } from "@/components/motion/Reveal";
import { films } from "@/content/films";
import { site } from "@/content/site";

/**
 * Films: OSDO's reels as posters. Nothing downloads until a visitor presses
 * play; then that film loads and plays with sound, and any other stops.
 * Leaving the section pauses it. Each card links to the reel on Instagram
 * (or the profile until the reel's own link is supplied).
 */
export default function Films() {
  const root = useRef<HTMLElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);
  const list = films.slice(0, 4);

  // Pause when the section leaves the screen.
  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setPlaying(null);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === playing) {
        if (!v.getAttribute("src") && list[i].src) v.src = list[i].src!;
        v.muted = false;
        v.play().catch(() => {
          // Sound blocked: play muted rather than not at all.
          v.muted = true;
          v.play().catch(() => setPlaying(null));
        });
      } else if (!v.paused) v.pause();
    });
  }, [playing, list]);

  return (
    <section ref={root} id="films" className="films" aria-labelledby="films-title" data-nav-tone="ivory" data-section="Films">
      <div className="films-layout">
      <div className="films-head">
        <p className="films-kicker t-note">On film</p>
        <RevealText as="h2" id="films-title" className="t-xxl" text="Films" />
        <p className="t-small films-lede">Reels from OSDO&apos;s Instagram. Press play to watch here, or open them on Instagram.</p>
        <a href={site.instagram.url} target="_blank" rel="noreferrer" className="btn-line btn-line--onolive films-ig-btn" data-cursor="Instagram">
          <span>Explore More on Instagram</span>
        </a>
      </div>

      <ul className={`films-row films-row--${list.length}`} aria-label="Films">
        {list.map((f, i) => {
          const on = playing === i;
          return (
            <li key={f.id} className={`film ${on ? "is-playing" : ""}`}>
              <div className="film-frame" style={{ aspectRatio: "9 / 14" }}>
                {f.poster ? (
                  // Plain img: posters are small and already sized for the card.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="film-poster" src={f.poster} alt="" loading="lazy" decoding="async" />
                ) : null}
                {f.src ? (
                  <video
                    ref={(v) => {
                      vids.current[i] = v;
                    }}
                    className="film-video"
                    poster={f.poster}
                    playsInline
                    loop
                    preload="none"
                    aria-label={f.alt}
                    onEnded={() => setPlaying(null)}
                  />
                ) : (
                  <span className="film-empty t-note">Footage to come</span>
                )}
                {f.src ? (
                  <button
                    type="button"
                    className="film-play"
                    onClick={() => setPlaying(on ? null : i)}
                    aria-pressed={on}
                    aria-label={`${on ? "Pause" : "Play"} ${f.title}`}
                    data-cursor={on ? "Pause" : "Play"}
                  >
                    <span className="film-play-icon" aria-hidden="true">
                      {on ? (
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 20 20" width="18" height="18">
                          <path d="M6 3.5v13l10.5-6.5z" fill="currentColor" />
                        </svg>
                      )}
                    </span>
                  </button>
                ) : null}
              </div>
              <div className="film-cap">
                <span className="film-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-small">{f.title}</span>
                <a href={f.instagram ?? site.instagram.url} target="_blank" rel="noreferrer" className="film-ig" aria-label={`${f.title} on Instagram`}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      </div>
    </section>
  );
}
