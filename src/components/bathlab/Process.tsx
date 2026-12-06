import Reveal from "./Reveal";
import { Flourish } from "./Victorian";
import { processSteps } from "@/content/bathlab";

/** The general journey, provisional until BathLab confirms its process. */
export default function Process() {
  return (
    <section id="process" className="bl-sec blp" aria-labelledby="blp-title">
      <div className="bl-wrap">
        <p className="bl-kicker">The process</p>
        <h2 id="blp-title" className="bl-display bl-h2">
          From idea to room
        </h2>
        <Flourish className="blp-flourish" />
        <Reveal as="ol" className="blp-list">
          {processSteps.map((s, i) => (
            <li key={s.title} className="blp-step">
              <span className="blp-num">{["I", "II", "III", "IV", "V"][i]}</span>
              <h3 className="blp-title">{s.title}</h3>
              <p className="blp-line">
                <em>{s.line}</em>
              </p>
            </li>
          ))}
        </Reveal>
        <p className="blp-note">A general outline. Each bathroom is planned individually.</p>
      </div>
    </section>
  );
}
