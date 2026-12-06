import Inked from "./Inked";
import { SketchObject, type SketchObjectName } from "./Sketch";
import { bathlab, whatWeDo } from "@/content/bathlab";

const ICON: Record<(typeof whatWeDo)[number]["key"], SketchObjectName> = {
  renovation: "tiles",
  new: "pencil",
  space: "plan",
  materials: "swatch",
};

/** What is BathLab? One line and four small drawings, no service cards. */
export default function WhatIs() {
  return (
    <section id="what-we-do" className="bl-sec blw" aria-labelledby="blw-title">
      <div className="bl-wrap">
        <p className="bl-kicker">What is BathLab?</p>
        <h2 id="blw-title" className="bl-statement">
          {bathlab.summary}
        </h2>
        <Inked as="ol" className="blw-list">
          {whatWeDo.map((w, i) => (
            <li key={w.key} className="blw-item">
              <SketchObject name={ICON[w.key]} className="blw-icon" />
              <span className="bl-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="bl-h3">{w.title}</h3>
              <p className="bl-small">{w.line}</p>
            </li>
          ))}
        </Inked>
      </div>
    </section>
  );
}
