import Image from "next/image";
import Reveal from "./Reveal";
import { materials } from "@/content/bathlab";

/** Material Lab: the surfaces BathLab works with, drawn in ink. */
export default function MaterialLab() {
  return (
    <section id="materials" className="bl-sec blm" aria-labelledby="blm-title">
      <div className="bl-wrap blm-grid">
        <div className="blm-copy">
          <p className="bl-hand bl-kicker">material lab</p>
          <h2 id="blm-title" className="bl-display bl-h2">
            Surfaces, chosen by hand
          </h2>
          <p className="blm-lead">Every bathroom starts with what you touch: tile, stone, timber and terrazzo, sampled and drawn before anything is ordered.</p>
        </div>
        <Reveal as="ul" className="blm-list">
          {materials.map((m) => (
            <li key={m.key} className="blm-item">
              <div className="blm-swatch">
                <Image src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} sizes="(min-width: 900px) 22vw, 45vw" />
              </div>
              <h3 className="blm-title">{m.label}</h3>
              <p className="blm-line">{m.line}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
