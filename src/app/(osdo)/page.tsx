import Hero from "@/components/home/Hero";
import CatalogueCta from "@/components/home/CatalogueCta";
import EditorialProjects from "@/components/home/EditorialProjects";
import Office from "@/components/home/Office";
import UpClose from "@/components/home/UpClose";
import StepInside from "@/components/home/StepInside";
import Films from "@/components/home/Films";
import PlanToSpace from "@/components/home/PlanToSpace";
import TakeSeat from "@/components/home/TakeSeat";
import AfterRain from "@/components/work/AfterRain";
import BathLabIntro from "@/components/home/BathLabIntro";
import Team from "@/components/home/Team";
import ContactBand from "@/components/home/ContactBand";
import Handover from "@/components/motion/Handover";

/**
 * Homepage order: the hero (which opens into the four flagship projects),
 * the catalogue call to action, editorial project previews, KAALIYAS and Bella
 * after the rain, then a seat at their tables (both laptop and desktop), the
 * surfaces up close, a walk through the mark's own doorway into the office,
 * films, plan to space (the drawing becomes a room), BathLab, the team,
 * Start a Project.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <CatalogueCta />
      <EditorialProjects />
      <AfterRain />
      <TakeSeat />
      <UpClose />
      <StepInside />
      <Office />
      <Films />
      <PlanToSpace />
      <BathLabIntro />
      <Team />
      <ContactBand />
      <Handover selector=".rain, .office, .pts, .bli, .team" />
    </>
  );
}
