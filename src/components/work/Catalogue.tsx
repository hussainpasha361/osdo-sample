"use client";

import { useEffect, useMemo, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import Media from "@/components/media/Media";
import { ClipReveal } from "@/components/motion/Reveal";
import { ScrollTrigger } from "@/lib/gsap";
import ProjectIndex from "./ProjectIndex";
import { factsOf, flagsOf, KINDS, orientationOf } from "@/content/projects";
import type { Project } from "@/content/types";

const STUDIES = "Concepts & Studies";
/** The filter a project belongs to: its kind, or the studies group. Only filters with projects in them exist. */
const kindOf = (p: Project) => (p.group === "study" ? STUDIES : KINDS[p.kind]);

/**
 * The full catalogue: every project, filterable by type, as a grid of
 * photographs (wide ones two to a row, squarer ones three, never cropped to
 * match) or as an index. Concepts and design
 * studies stay labelled and apart from completed work.
 */
export default function Catalogue({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<"grid" | "index">("grid");
  const [filter, setFilter] = useState("All");
  const kinds = useMemo(() => {
    const k = Array.from(new Set(projects.map(kindOf)));
    return ["All", ...k.filter((x) => x !== STUDIES), ...(k.includes(STUDIES) ? [STUDIES] : [])];
  }, [projects]);
  const list = filter === "All" ? projects : projects.filter((p) => kindOf(p) === filter);

  // Coming back from a project keeps the filter and view you were browsing with.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("osdo-catalogue") ?? "null");
      if (saved?.view === "index" || saved?.view === "grid") setView(saved.view);
      if (typeof saved?.filter === "string" && kinds.includes(saved.filter)) setFilter(saved.filter);
    } catch {}
  }, [kinds]);
  useEffect(() => {
    try {
      sessionStorage.setItem("osdo-catalogue", JSON.stringify({ view, filter }));
    } catch {}
  }, [view, filter]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [view, filter]);

  return (
    <div className="cat">
      <div className="cat-tools wrap">
        <div className="cat-filters" role="group" aria-label="Filter by type">
          {kinds.map((k) => (
            <button key={k} type="button" className="mode-btn" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {k}
              <span className="num t-note ml-1.5">{k === "All" ? projects.length : projects.filter((p) => kindOf(p) === k).length}</span>
            </button>
          ))}
        </div>
        <div className="modes" role="group" aria-label="View">
          <button type="button" className="mode-btn" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            Grid
          </button>
          <button type="button" className="mode-btn" aria-pressed={view === "index"} onClick={() => setView("index")}>
            Index
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} {list.length === 1 ? "project" : "projects"} shown
      </p>

      {view === "grid" ? (
        <ol className="cat-grid">
          {list.map((p, i) => {
            const facts = factsOf(p);
            const flags = flagsOf(p);
            const wide = orientationOf(p.cover) === "landscape";
            const first = i < 2; // on screen as the page opens: shown at once, never held back by a reveal
            const Frame = first ? "div" : ClipReveal;
            return (
              <li key={p.slug} className={`cat-card ${wide ? "cat-card--wide" : ""}`}>
                <Link href={`/projects/${p.slug}`} className="cat-link" data-cursor="View project">
                  <Frame className={first ? "cat-frame clip" : "cat-frame"}>
                    <Media media={p.cover} ratio={wide ? "3 / 2" : "1 / 1"} sizes={wide ? "(min-width: 768px) 48vw, 100vw" : "(min-width: 1100px) 31vw, (min-width: 768px) 48vw, 100vw"} priority={first} />
                  </Frame>
                  <span className="cat-cap">
                    <span className="num cat-num">{p.number}</span>
                    <span className="cat-title">{p.title}</span>
                    {facts || flags ? (
                      <span className="cat-facts t-small">
                        {facts}
                        {flags ? <span className="block text-orange-ink">{flags}</span> : null}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      ) : (
        <ProjectIndex projects={list} />
      )}
    </div>
  );
}
