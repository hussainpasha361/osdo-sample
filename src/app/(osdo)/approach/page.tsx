import type { Metadata } from "next";
import PlanToSpace from "@/components/home/PlanToSpace";
import ContactBand from "@/components/home/ContactBand";

export const metadata: Metadata = {
  title: "Design Approach",
  description: "How Ovais & Shahzad Design Office moves from plan to space.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return (
    <>
      <PlanToSpace headingLevel="h1" />
      <ContactBand />
    </>
  );
}
