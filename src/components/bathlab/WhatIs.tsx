import Tile from "./Tile";
import Reveal from "./Reveal";
import { bathlab, whatWeDo } from "@/content/bathlab";

/** What is BathLab? The summary, then four colour cards, one per service. */
export default function WhatIs() {
  return (
    <section id="what-we-do" className="bl-sec blw" aria-labelledby="blw-title">
      <div className="bl-wrap">
        <p className="bl-kicker">What is BathLab?</p>
        <h2 id="blw-title" className="bl-statement">
          {bathlab.summary}
        </h2>
        <Reveal as="ol" className="blw-list">
          {whatWeDo.map((w, i) => (
            <li key={w.key} className={`blw-card blw-card--${w.color}`}>
              <Tile bg={w.color} fg={w.color === "sun" ? "coral" : w.color === "coral" ? "sun" : w.color === "mint" ? "blue" : "coral"} motif={w.motif} className="blw-tile" />
              <span className="blw-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="blw-title">{w.title}</h3>
              <p className="blw-line">{w.line}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
