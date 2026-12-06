"use client";

import { useRef } from "react";
import { Link } from "@/components/layout/PageTransition";
import { RevealText } from "@/components/motion/Reveal";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { site } from "@/content/site";

/** Start a Project: one invitation. Fluted slats lift away as the band is entered. */
export default function ContactBand({ from = "ivory" }: { from?: "ivory" | "olive" }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.fromTo(
        ref.current!.querySelectorAll(".cta-slat"),
        { scaleY: 1 },
        { scaleY: 0, ease: "power2.inOut", stagger: 0.06, scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 20%", scrub: 0.6 } }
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
      <div className="grid-12 relative gap-y-12">
        <RevealText as="h2" id="cta-title" className="t-xxl col-span-6 md:col-span-9" text={["Start", "a project"]} />
        <div className="col-span-6 md:col-span-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contact" className="btn-line btn-line--charcoal" data-cursor="Write to us">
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
      </div>
    </section>
  );
}
