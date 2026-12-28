import Image from "next/image";
import { RevealText } from "@/components/motion/Reveal";
import { architects } from "@/content/team";

/** Meet the Architects: the two people behind OSDO, standing on one line against the page itself. */
export default function Architects() {
  return (
    <section id="architects" className="arch" aria-labelledby="arch-title" data-section="Architects">
      <RevealText as="h2" id="arch-title" className="duo arch-title" text="Meet the Architects" />
      <ul className="arch-pair">
        {architects.map((a) => (
          <li key={a.name}>
            <Image src={a.portrait.src} alt={a.portrait.alt} width={a.portrait.width} height={a.portrait.height} sizes="(min-width: 900px) 32vw, 46vw" />
            <p className="arch-name">{a.name}</p>
            <p className="arch-role">{a.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
