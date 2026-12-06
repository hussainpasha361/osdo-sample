import Inked from "./Inked";
import { SketchObject, type SketchObjectName } from "./Sketch";
import { processSteps } from "@/content/bathlab";

const ICONS: SketchObjectName[] = ["key", "pencil", "plan", "swatch", "tap"];

/** The general journey, provisional until BathLab confirms its process. */
export default function Process() {
  return (
    <section id="process" className="bl-sec blp" aria-labelledby="blp-title">
      <div className="bl-wrap">
        <p className="bl-kicker">The process</p>
        <h2 id="blp-title" className="bl-display bl-h2">
          From sketch to space
        </h2>
        <Inked as="ol" className="blp-list">
          <svg className="blp-thread" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 20 C120 4 220 36 340 20 S560 4 680 20 S880 36 1000 18" pathLength={1} data-ink fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {processSteps.map((s, i) => (
            <li key={s.title} className="blp-step">
              <SketchObject name={ICONS[i]} className="blp-icon" />
              <span className="bl-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="bl-h3">{s.title}</h3>
              <p className="bl-small">{s.line}</p>
            </li>
          ))}
        </Inked>
        <p className="bl-small blp-note">A general outline. Each project is planned individually.</p>
      </div>
    </section>
  );
}
