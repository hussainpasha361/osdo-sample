import InquiryForm from "@/components/contact/InquiryForm";
import Tile from "./Tile";
import { inquiryTypes } from "@/content/bathlab";

/** Start a bathroom project: a short enquiry with BathLab categories. */
export default function Inquiry() {
  return (
    <section id="contact" className="bl-sec bli2" aria-labelledby="bli2-title">
      <div className="bl-wrap bli2-grid">
        <div className="bli2-copy">
          <p className="bl-kicker">Contact</p>
          <h2 id="bli2-title" className="bl-display bl-h2">
            Start a bathroom project
          </h2>
          <p className="bli2-lead">Tell us about the bathroom you have, or the one you are planning.</p>
          <div className="bli2-tiles" aria-hidden="true">
            <Tile bg="sun" fg="navy" motif="arch" />
            <Tile bg="navy" fg="blush" motif="circle" />
            <Tile bg="blush" fg="blue" motif="quarter" turn={90} />
          </div>
        </div>
        <div className="bli2-form">
          <InquiryForm scopes={inquiryTypes} legend="What are you planning?" messageLabel="About the bathroom" defaultScope={0} />
        </div>
      </div>
    </section>
  );
}
