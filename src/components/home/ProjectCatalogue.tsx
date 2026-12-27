import type { CSSProperties } from "react";
import { Link } from "@/components/layout/PageTransition";
import FadeImage from "@/components/media/FadeImage";
import { RevealText } from "@/components/motion/Reveal";
import WetFloor from "@/components/water/WetFloor";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";

type Shot = {
  file: string;
  alt?: string;
  /** Width over height of the frame on laptops; on phones the two share the width. */
  ratio: number;
  /** Which part stays in the frame. Each is cut so that something real meets the water. */
  focus?: string;
};

/**
 * The two photographs that stand for each project, never the ones the hero
 * has just shown. The after-rain files are OSDO's own photographs, cut so that
 * the building's foot is the waterline.
 */
const SHOTS: Record<string, [Shot, Shot]> = {
  "kaaliyas-steakhouse": [
    { file: "street-corner.webp", ratio: 1.68, focus: "42% 0%" },
    { file: "after-rain.webp", alt: "The KAALIYAS entrance, its name lit above glass doors, potted plants along the foot.", ratio: 0.86, focus: "38% 100%" },
  ],
  "bella-pizzeria": [
    { file: "after-rain.webp", alt: "The backlit Bella Pizzeria sign on a hand-textured plaster wall above a set table.", ratio: 1.153, focus: "67% 100%" },
    { file: "terrace-counter.webp", ratio: 1.5, focus: "50% 100%" },
  ],
  "residential-transformation": [
    { file: "10-brickwork-entry.webp", ratio: 1.12, focus: "70% 100%" },
    { file: "08-lighting-detail.webp", ratio: 0.8, focus: "40% 100%" },
  ],
  "academy-of-salon-science-by-peng": [
    { file: "reception-angle.webp", ratio: 0.87, focus: "50% 100%" },
    { file: "arched-booths.webp", ratio: 1.12, focus: "30% 100%" },
  ],
  "creative-workspace": [
    { file: "studio-lounge.webp", ratio: 1.12, focus: "40% 100%" },
    { file: "entry-bench.webp", ratio: 0.86, focus: "70% 100%" },
  ],
};

function Pair({ p, shots, still }: { p: Project; shots: [Shot, Shot]; still?: boolean }) {
  return shots.map((s) => {
    const own = p.media.find((m) => m.kind === "image" && m.src.endsWith(`/${s.file}`));
    return (
      <span key={s.file} className="rain-pic" style={{ "--ar": s.ratio } as CSSProperties}>
        <FadeImage
          src={`/media/projects/${p.slug}/${s.file}`}
          alt={still ? "" : (s.alt ?? own?.alt ?? "")}
          fill
          sizes={`(min-width: 900px) ${Math.round(s.ratio * 34)}vw, 60vw`}
          style={{ objectPosition: s.focus }}
        />
      </span>
    );
  });
}

function Scene({ p, i }: { p: Project; i: number }) {
  const shots = SHOTS[p.slug];
  if (!shots) return null;
  const facts = [p.category, p.location, p.year].filter(Boolean).join(", ");
  const flags = [p.status, p.mediaNote].filter(Boolean).join(". ");
  const href = `/projects/${p.slug}`;
  const main = i < 2; // KAALIYAS and Bella lead
  return (
    <article className={`rain-scene ${main ? "rain-scene--main" : ""}`} data-wet style={{ "--sum": shots[0].ratio + shots[1].ratio } as CSSProperties}>
      <h3 className="rain-name">
        <Link href={href} aria-label={p.title}>
          <RevealText as="span" text={p.title} />
          <sup className="rain-num" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </sup>
        </Link>
      </h3>
      {/* the name above is the same link, for keyboards and screen readers */}
      <Link href={href} className="rain-front" tabIndex={-1} data-cursor="View project">
        <Pair p={p} shots={shots} />
      </Link>
      <WetFloor className="rain-water" many fade dry={0.7}>
        <div className="rain-still" aria-hidden="true">
          <Pair p={p} shots={shots} still />
        </div>
      </WetFloor>
      <div className="rain-facts t-small">
        {facts ? <p>{facts}</p> : null}
        {flags ? <p className="rain-flag">{flags}</p> : null}
        {p.summary ? <p>{p.summary}</p> : null}
      </div>
    </article>
  );
}

/**
 * The project catalogue on the homepage: every project standing at the edge of
 * one sheet of still water, after the rain. The title has a stretch of that
 * water to itself and stands on it. Titles are set in two weights of one
 * typeface: the first word firm, the rest slim. The water answers the hand; without it the reflection is still.
 */
export default function ProjectCatalogue() {
  const last = projects.length - 1;
  return (
    <section className="rain" aria-labelledby="rain-title" data-section="Projects" data-nav-tone="ivory">
      <div className="rain-head" data-wet>
        <RevealText as="h2" id="rain-title" className="rain-title" text="Project Catalogue" />
        <WetFloor className="rain-title-water" many fade dry={0.7}>
          <p className="t-small">After the rain. The water is drawn, so go ahead and touch it.</p>
        </WetFloor>
      </div>
      {projects.slice(0, last).map((p, i) => (
        <Scene key={p.slug} p={p} i={i} />
      ))}
      <div className="rain-end">
        <Scene p={projects[last]} i={last} />
        <div className="cat-cta wrap">
          <Link href="/projects" className="cat-cta-link" data-cursor="Open catalogue">
            <span className="cat-cta-label">View Full Project Catalogue</span>
            <sup className="cat-cta-count">{String(projects.length).padStart(2, "0")}</sup>
            <span className="cat-cta-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
