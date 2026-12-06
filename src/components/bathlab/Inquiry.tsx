import Image from "next/image";
import InquiryForm from "@/components/contact/InquiryForm";
import Drawn from "./Drawn";
import { inquiryTypes, sketches } from "@/content/bathlab";

/** Start a bathroom project: a short enquiry with BathLab categories. */
export default function Inquiry() {
  const s = sketches.shower;
  return (
    <section id="contact" className="bl-sec bli2" aria-labelledby="bli2-title">
      <div className="bl-wrap bli2-grid">
        <div className="bli2-copy">
          <p className="bl-hand bl-kicker">contact</p>
          <h2 id="bli2-title" className="bl-display bl-h2">
            Start a bathroom project
          </h2>
          <p className="bli2-lead">Tell us about the bathroom you have, or the one you are planning.</p>
          <Drawn className="bli2-art">
            <Image src={s.src} alt="" width={s.width} height={s.height} sizes="(min-width: 900px) 26vw, 60vw" />
          </Drawn>
        </div>
        <div className="bli2-form">
          <InquiryForm scopes={inquiryTypes} legend="What are you planning?" messageLabel="About the bathroom" defaultScope={0} />
        </div>
      </div>
    </section>
  );
}
