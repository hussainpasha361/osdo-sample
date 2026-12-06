import { processSteps } from "@/content/bathlab";

/** The general journey, provisional until BathLab confirms its process. */
export default function Process() {
  return (
    <section id="process" className="bl-sec blp" aria-labelledby="blp-title">
      <div className="bl-wrap">
        <p className="bl-hand bl-kicker">the process</p>
        <h2 id="blp-title" className="bl-display bl-h2">
          From sketch to space
        </h2>
        <ol className="blp-list">
          <span className="blp-rule" aria-hidden="true" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="blp-step">
              <span className="bl-hand blp-num">{i + 1}</span>
              <h3 className="blp-title">{s.title}</h3>
              <p className="blp-line">{s.line}</p>
            </li>
          ))}
        </ol>
        <p className="blp-note">A general outline. Each bathroom is planned individually.</p>
      </div>
    </section>
  );
}
