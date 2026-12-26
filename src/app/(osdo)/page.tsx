import Hero from "@/components/home/Hero";
import CatalogueCta from "@/components/home/CatalogueCta";
import EditorialProjects from "@/components/home/EditorialProjects";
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
 * the catalogue call to action, editorial project previews, a walk through the
 * mark's own doorway into the office (laptop and desktop), the office,
 * films, plan to space (the drawing becomes a room), a seat at the tables of
 * KAALIYAS and Bella (laptop and desktop), BathLab, the team,
 * Start a Project.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <CatalogueCta />
      <EditorialProjects />
      <UpClose />
      <StepInside />
      <Office />
      <Films />
      <PlanToSpace />
      <TakeSeat />
      <BathLabIntro />
      <Team />
      <ContactBand />
      <Handover selector=".office, .pts, .seat, .bli, .team" />
    </>
  );
}
