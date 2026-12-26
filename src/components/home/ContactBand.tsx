"use client";

import { useRef, useState } from "react";
import { Link } from "@/components/layout/PageTransition";
import BriefDrawing, { EMPTY_BRIEF } from "@/components/contact/BriefDrawing";
import InquiryForm from "@/components/contact/InquiryForm";
import { RevealText } from "@/components/motion/Reveal";
import { gsap, useGSAP, motionOK, follow } from "@/lib/gsap";
import { site } from "@/content/site";

/**
 * Start a Project: one invitation. Fluted slats lift away as the band is entered.
 * On laptops and desktops the enquiry form is right here, ruled into cells like
 * the navigation, and a house draws itself beside it as the form is filled in;
 * phones keep the short band with its button to the full page.
 */
export default function ContactBand({ from = "ivory" }: { from?: "ivory" | "olive" }) {
  const ref = useRef<HTMLElement>(null);
  const [brief, setBrief] = useState(EMPTY_BRIEF);
  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.fromTo(
        ref.current!.querySelectorAll(".cta-slat"),
        { scaleY: 1 },
        { scaleY: 0, ease: "power2.inOut", stagger: 0.06, scrollTrigger: { trigger: ref.current, start: "top bottom", end: () => (window.innerWidth >= 900 ? "top 28%" : "top 20%"), scrub: follow() } }
      );
    },
    { scope: ref }
  );

  const c = site.contact;
  return (
    <section ref={ref} id="start" className="cta" aria-labelledby="cta-title" data-section="Start a Project">
      <div className={`cta-slats cta-slats--${from}`} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="cta-slat" />
        ))}
      </div>
      <div className="grid-12 cta-grid relative">
        <div className="cta-copy col-span-6 md:col-span-9 grid gap-y-12">
          <RevealText as="h2" id="cta-title" className="t-xxl" text={["Start", "a project"]} />
          <p className="cta-lead t-m">Tell us about the space you have in mind.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/contact" className="cta-write btn-line btn-line--charcoal" data-cursor="Write to us">
              <span>Write to the office</span>
            </Link>
            {c.email ? (
              <a href={`mailto:${c.email}`} className="u-line t-m">
                {c.email}
              </a>
            ) : null}
            {c.phone ? (
              <a href={`tel:${c.phone}`} className="u-line t-m">
                {c.phone}
              </a>
            ) : null}
            <a href={site.instagram.url} target="_blank" rel="noreferrer" className="u-line t-small">
              Instagram
            </a>
          </div>
          <BriefDrawing brief={brief} />
        </div>
        <div className="cta-sheet">
          <InquiryForm compact onProgress={setBrief} />
        </div>
      </div>
    </section>
  );
}
