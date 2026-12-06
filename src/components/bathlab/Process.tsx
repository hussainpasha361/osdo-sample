import Image from "next/image";
import Drawn from "./Drawn";
import { processSteps } from "@/content/bathlab";

/**
 * The general journey, provisional until BathLab confirms its process. Beside
 * each step, a frame from the concept film is drawn on with a pen as the step
 * comes into view, so the five steps follow one bathroom from what exists to
 * the finished room. An ink rule runs down the steps as you scroll.
 */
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
            <Drawn as="li" key={s.title} className="blp-step">
              <span className="bl-hand blp-num">{i + 1}</span>
              <div className="blp-text">
                <h3 className="blp-title">{s.title}</h3>
                <p className="blp-line">{s.line}</p>
              </div>
              <figure className="blp-sketch">
                <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(min-width: 900px) 22vw, 42vw" />
                <span className="blp-pen" aria-hidden="true" />
              </figure>
            </Drawn>
          ))}
        </ol>
        <p className="blp-note">A general outline. Each bathroom is planned individually. Images from a design concept.</p>
      </div>
    </section>
  );
}
