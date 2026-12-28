import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import TakeSeat from "@/components/home/TakeSeat";
import StepInside from "@/components/home/StepInside";
import Office from "@/components/home/Office";
import Architects from "@/components/home/Architects";
import Films from "@/components/home/Films";
import BathLabIntro from "@/components/home/BathLabIntro";
import ContactBand from "@/components/home/ContactBand";

/**
 * Homepage order: the work in the opening, then the selected projects, two ways
 * into the rooms themselves (a seat at a table, six doorways), OSDO's own
 * office and the two architects behind it, their films, BathLab, and the
 * enquiry. Nothing here is pinned: the page always moves with the scroll.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <TakeSeat />
      <StepInside />
      <Office />
      <Architects />
      <Films />
      <BathLabIntro />
      <ContactBand />
    </>
  );
}
