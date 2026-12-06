import Reveal from "./Reveal";
import Drawn from "./Drawn";
import { Tap, ClawfootTub, Basin, Corners, TileStrip, Flourish } from "./Victorian";
import { whatWeDo } from "@/content/bathlab";

const ROMAN = ["I", "II", "III", "IV", "V"];

function Art({ k }: { k: (typeof whatWeDo)[number]["key"] }) {
  if (k === "renovation") return <Tap tone="paper" />;
  if (k === "new") return <ClawfootTub tone="paper" />;
  if (k === "space") return <Basin tone="paper" />;
  return <TileStrip count={4} className="blw-tiles" />;
}

/** What is BathLab? The summary, then four plates, one per service. */
export default function WhatIs() {
  return (
    <section id="what-we-do" className="bl-sec blw" aria-labelledby="blw-title">
      <div className="bl-wrap">
        <p className="bl-kicker">What is BathLab?</p>
        <h2 id="blw-title" className="bl-statement">
          BathLab by OSDO is an initiative dedicated to <em>rethinking bathrooms</em> through design, renovation and <em>material innovation.</em>
        </h2>
        <Flourish className="blw-flourish" />
        <Reveal as="ol" className="blw-list">
          {whatWeDo.map((w, i) => (
            <li key={w.key} className={`blw-card blw-card--${w.color}`}>
              <div className="blw-plate vi-frame">
                <Corners />
                <Drawn className="blw-art">
                  <Art k={w.key} />
                </Drawn>
              </div>
              <span className="vi-fig">
                <span>Fig. {ROMAN[i]}.</span>
              </span>
              <h3 className="blw-title">{w.title}</h3>
              <p className="blw-line">{w.line}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
