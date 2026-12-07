import Hero from "@/components/home/Hero";
import CatalogueCta from "@/components/home/CatalogueCta";
import EditorialProjects from "@/components/home/EditorialProjects";
import Office from "@/components/home/Office";
import Films from "@/components/home/Films";
import PlanToSpace from "@/components/home/PlanToSpace";
import BathLabIntro from "@/components/home/BathLabIntro";
import Team from "@/components/home/Team";
import ContactBand from "@/components/home/ContactBand";

/**
 * Homepage order: the hero (which opens into the four flagship projects),
 * the catalogue call to action, editorial project previews, the office,
 * films, plan to space (the drawing becomes a room), BathLab, the team,
 * Start a Project.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <CatalogueCta />
      <EditorialProjects />
      <Office />
      <Films />
      <PlanToSpace />
      <BathLabIntro />
      <Team />
      <ContactBand />
    </>
  );
}
