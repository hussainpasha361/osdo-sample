import Image from "next/image";
import Zoom from "@/components/media/Zoom";
import { concepts } from "@/content/bathlab";

/** Three design concepts, each a calm render drawn over in BathLab ink. Concepts, not completed projects. */
export default function Concepts() {
  return (
    <section id="concepts" className="bl-sec blc" aria-labelledby="blc-title">
      <div className="bl-wrap blc-head">
        <div>
          <p className="bl-hand bl-kicker">design concepts</p>
          <h2 id="blc-title" className="bl-display bl-h2">
            Three rooms, sketched over in ink
          </h2>
        </div>
        <p className="blc-note">Design concepts, not completed BathLab projects.</p>
      </div>
      <ol className="bl-wrap blc-grid">
        {concepts.map((c, i) => (
          <li key={c.slug} className="blc-card">
            <div className="blc-img">
              <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(min-width: 900px) 31vw, 90vw" />
              <Zoom src={c.image.src} width={c.image.width} height={c.image.height} alt={c.image.alt} caption={`${c.title}. ${c.line} Design concept, not a completed project.`} />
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
      </ol>
    </section>
  );
}
