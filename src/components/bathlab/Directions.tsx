import Image from "next/image";
import Reveal from "./Reveal";
import { Flourish, Corners } from "./Victorian";
import { directions } from "@/content/bathlab";

/** Four directions a bathroom can start from, each shown as its palette. Ideas, not past projects. */
export default function Directions() {
  return (
    <section id="directions" className="bl-sec bld" aria-labelledby="bld-title">
      <div className="bl-wrap bld-head">
        <div>
          <p className="bl-kicker">Directions</p>
          <h2 id="bld-title" className="bl-display bl-h2">
            Four places to start
          </h2>
          <Flourish className="bld-flourish" />
        </div>
        <p className="bld-note">Four design directions to shape a bathroom around. Pick one, mix them, or start from nothing.</p>
      </div>
      <Reveal as="ol" className="bl-wrap bld-grid">
        {directions.map((d, i) => (
          <li key={d.slug} className="bld-card">
            <Corners />
            {d.image ? (
              <div className="bld-img">
                <Image src={d.image.src} alt={d.image.alt} fill sizes="(min-width: 900px) 25vw, 80vw" className="object-cover" />
              </div>
            ) : (
              <div className="bld-swatches" aria-hidden="true">
                {d.swatches.map((s, k) => (
                  <span key={k} style={{ background: s }} />
                ))}
              </div>
            )}
            <div className="bld-cap">
              <span className="vi-fig">
                <span>Plate {["I", "II", "III", "IV"][i]}.</span>
              </span>
              <h3 className="bld-title">{d.title}</h3>
              <p className="bld-line">
                <em>{d.line}</em>
              </p>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
