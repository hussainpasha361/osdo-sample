"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { RevealText } from "@/components/motion/Reveal";
import { filmLink, films } from "@/content/films";
import { site } from "@/content/site";

/** How far a film stands from the one in front: 0 is the front, -1 and 1 the two beside it. */
const away = (i: number, at: number) => {
  const d = (i - at + films.length) % films.length;
  return d > films.length / 2 ? d - films.length : d;
};

const Glyph = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
  </svg>
);

/**
 * Films: the chosen reel stands in front, the others wait behind it. The one in
 * front opens on Instagram in a new tab: its own reel once OSDO supplies the
 * address (content/films.ts), OSDO's profile until then, and it says which.
 */
export default function Films() {
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [at, setAt] = useState(0);
  const { href, direct } = filmLink(films[at]);
  const where = direct ? "Watch this reel" : "View on Instagram";

  return (
    <section id="films" className="films" aria-labelledby="films-title" data-nav-tone="ivory" data-section="Films">
      <div className="films-layout">
        <div className="films-head">
          <RevealText as="h2" id="films-title" className="t-xxl" text="Films" />
          <p className="t-m films-lede">Reels from the office. Choose one, then see it on Instagram.</p>
        </div>

        <div
          className="films-stage"
          onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s || e.pointerType !== "touch") return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - s.y)) setAt((at + (dx < 0 ? 1 : -1) + films.length) % films.length);
          }}
        >
          {films.map((f, i) => {
            const o = away(i, at);
            const pic = <Image src={f.poster} alt={f.alt} fill sizes="(min-width: 900px) 26vw, 60vw" quality={80} draggable={false} />;
            const place = { ["--o" as string]: o, ["--d" as string]: Math.abs(o), zIndex: 5 - Math.abs(o) };
            return o ? (
              <button key={f.id} type="button" className="film" style={place} onClick={() => setAt(i)} aria-label={`Show ${f.title}`} data-cursor="Bring forward">
                {pic}
              </button>
            ) : (
              <a key={f.id} href={href} target="_blank" rel="noreferrer" className="film is-front" style={place} aria-label={`${f.title}: ${direct ? "watch the reel" : "opens OSDO's profile"} on Instagram, in a new tab`} data-cursor="Instagram">
                {pic}
                <span className="film-go">
                  <Glyph />
                  {where}
                </span>
              </a>
            );
          })}
        </div>

        <div className="films-list">
          <ol>
            {films.map((f, i) => (
              <li key={f.id} className={i === at ? "is-on" : ""}>
                <button type="button" className="films-pick" onClick={() => setAt(i)} aria-current={i === at ? "true" : undefined}>
                  {f.title}
                </button>
              </li>
            ))}
          </ol>
          <a href={site.instagram.url} target="_blank" rel="noreferrer" className="btn-line btn-line--onolive films-ig-btn" data-cursor="Instagram">
            <span>Explore More on Instagram</span>
          </a>
          {direct ? null : <p className="t-small films-note">For now every film opens OSDO&rsquo;s Instagram profile, in a new tab.</p>}
        </div>
      </div>
    </section>
  );
}
