import Image from "next/image";
import Reveal from "./Reveal";
import Drawn from "./Drawn";
import { bathlab, sketches, whatWeDo } from "@/content/bathlab";

/** What is BathLab? The summary over a sketchbook spread of BathLab's ink drawings, then the four services. */
export default function WhatIs() {
  const s = sketches;
  return (
    <section id="what-we-do" className="bl-sec blw" aria-labelledby="blw-title">
      <Drawn className="bl-wrap blw-sheet">
        <div className="blw-say">
          <p className="bl-hand bl-kicker">what is BathLab?</p>
          <h2 id="blw-title" className="bl-statement">
            {bathlab.summary}
          </h2>
        </div>
        <Image className="blw-s blw-s--basin" src={s.basin.src} alt={s.basin.alt} width={s.basin.width} height={s.basin.height} sizes="30vw" />
        <Image className="blw-s blw-s--bath" src={s.bath.src} alt={s.bath.alt} width={s.bath.width} height={s.bath.height} sizes="45vw" />
        <Image className="blw-s blw-s--shower" src={s.shower.src} alt={s.shower.alt} width={s.shower.width} height={s.shower.height} sizes="30vw" />
        <Image className="blw-s blw-s--mirror" src={s.mirror.src} alt={s.mirror.alt} width={s.mirror.width} height={s.mirror.height} sizes="22vw" />
        <Image className="blw-s blw-s--light" src={s.light.src} alt={s.light.alt} width={s.light.width} height={s.light.height} sizes="12vw" />
      </Drawn>
      <div className="bl-wrap">
        <Reveal as="ol" className="blw-list">
          {whatWeDo.map((w, i) => (
            <li key={w.key} className="blw-item">
              <span className="bl-hand blw-num">{i + 1}.</span>
              <h3 className="blw-title">{w.title}</h3>
              <p className="blw-line">{w.line}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
