import Hero from "@/components/home/Hero";
import ProjectCatalogue from "@/components/home/ProjectCatalogue";
import Office from "@/components/home/Office";
import UpClose from "@/components/home/UpClose";
import StepInside from "@/components/home/StepInside";
import Films from "@/components/home/Films";
import PlanToSpace from "@/components/home/PlanToSpace";
import TakeSeat from "@/components/home/TakeSeat";
import BathLabIntro from "@/components/home/BathLabIntro";
import Team from "@/components/home/Team";
import ContactBand from "@/components/home/ContactBand";
import Handover from "@/components/motion/Handover";

/**
 * Homepage order: the hero (which opens into the four flagship projects),
 * the project catalogue after the rain, a seat at KAALIYAS' and Bella's tables, the
 * surfaces up close, a walk through the mark's own doorway into the office,
 * films, plan to space (the drawing becomes a room), BathLab, the team,
 * Start a Project.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ProjectCatalogue />
      <TakeSeat />
      <UpClose />
      <StepInside />
      <Office />
      <Films />
      <PlanToSpace />
      <BathLabIntro />
      <Team />
      <ContactBand />
      <Handover selector=".rain-end, .office, .pts, .bli, .team" />
    </>
  );
}
