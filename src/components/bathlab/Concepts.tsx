import Inked from "./Inked";
import Plate from "./Plate";
import type { SketchObjectName } from "./Sketch";
import { concepts } from "@/content/bathlab";

const OBJ: SketchObjectName[] = ["tub", "basin", "shower", "mirror"];

/** Four design directions. Provisional concept labels, never presented as completed work. */
export default function Concepts() {
  return (
    <section id="concepts" className="bl-sec blc" aria-labelledby="blc-title">
      <div className="bl-wrap blc-head">
        <div>
          <p className="bl-kicker">Design concepts</p>
          <h2 id="blc-title" className="bl-display bl-h2">
            Four editions
          </h2>
        </div>
        <p className="bl-small blc-note">Design concepts exploring different directions. These are not completed BathLab projects.</p>
      </div>
      <Inked as="ol" className="bl-wrap blc-grid">
        {concepts.map((c, i) => (
          <li key={c.slug} className="blc-card">
            <Plate image={c.image} tones={c.tones} object={OBJ[i % OBJ.length]} label="Concept render to come" sizes="(min-width: 900px) 25vw, 80vw" />
            <div className="blc-cap">
              <span className="bl-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="bl-h3">{c.title}</h3>
              <p className="bl-small">{c.line}</p>
            </div>
          </li>
        ))}
      </Inked>
    </section>
  );
}
