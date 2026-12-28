"use client";

import { useEffect, useState, type ReactNode } from "react";
import { RevealText } from "@/components/motion/Reveal";
import BriefDrawing, { EMPTY_BRIEF } from "./BriefDrawing";
import InquiryForm from "./InquiryForm";

/**
 * The Start a Project page: the band's olive sheet with every field, and the
 * house that draws itself as it is filled in. On phones, where the keyboard
 * would hide that, the house is drawn as the page opens.
 */
export default function Write({ children }: { children?: ReactNode }) {
  const [brief, setBrief] = useState(EMPTY_BRIEF);
  const [built, setBuilt] = useState(false);
  useEffect(() => {
    if (window.innerWidth >= 900) return;
    const t = setTimeout(() => setBuilt(true), 500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="grid-12 cta-grid">
      <div className="cta-copy">
        <RevealText as="h1" className="t-xxl" text={["Start", "a project"]} start="top 100%" />
        <p className="cta-lead t-m">Tell us about the space you have in mind.</p>
        <div className="write-details">{children}</div>
        <BriefDrawing brief={built ? { ...brief, name: true, email: true, started: true } : brief} />
      </div>
      <div className="cta-sheet">
        <InquiryForm compact optional onProgress={setBrief} />
      </div>
    </div>
  );
}
