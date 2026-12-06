import Image from "next/image";
import Reveal from "./Reveal";
import { concepts } from "@/content/bathlab";

/** Three design concepts, each a calm render drawn over in BathLab ink. Concepts, not completed projects. */
export default function Concepts() {
  return (
    <section id="concepts" className="bl-sec blc" aria-labelledby="blc-title">
      <div className="bl-wrap blc-head">
        <div>
          <p className="bl-hand bl-kicker">design concepts</p>
          <h2 id="blc-title" className="bl-display bl-h2">
            Three rooms, drawn and imagined
          </h2>
        </div>
        <p className="blc-note">Design concepts exploring different directions. These are not completed BathLab projects.</p>
      </div>
      <Reveal as="ol" className="bl-wrap blc-grid">
        {concepts.map((c, i) => (
          <li key={c.slug} className="blc-card">
            <div className="blc-img">
              <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(min-width: 900px) 31vw, 90vw" />
            </div>
            <div className="blc-cap">
              <span className="bl-hand blc-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="blc-title">{c.title}</h3>
                <p className="blc-line">{c.line}</p>
              </div>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
