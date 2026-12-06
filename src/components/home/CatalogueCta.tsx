import { Link } from "@/components/layout/PageTransition";
import { projects } from "@/content/projects";

/** The way into the full catalogue, straight after the flagship panels. */
export default function CatalogueCta() {
  const count = String(projects.length).padStart(2, "0");
  return (
    <div className="cat-cta wrap">
      <Link href="/projects" className="cat-cta-link" data-cursor="Open catalogue">
        <span className="ex-flute cat-cta-flute" aria-hidden="true" />
        <span className="cat-cta-label">View Full Project Catalogue</span>
        <sup className="cat-cta-count">{count}</sup>
        <span className="cat-cta-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </Link>
    </div>
  );
}
