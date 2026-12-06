import Hero from "@/components/home/Hero";
import FlagshipShowcase from "@/components/home/FlagshipShowcase";
import CatalogueCta from "@/components/home/CatalogueCta";
import EditorialProjects from "@/components/home/EditorialProjects";
import Office from "@/components/home/Office";
import Films from "@/components/home/Films";
import BathLabIntro from "@/components/home/BathLabIntro";
import Team from "@/components/home/Team";
import ContactBand from "@/components/home/ContactBand";

/**
 * Homepage order (brief): hero, four flagship panels, catalogue call to
 * action, editorial project previews, the office, films, BathLab, the team,
 * Start a Project. The Design Approach lives on its own page.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <FlagshipShowcase />
      <CatalogueCta />
      <EditorialProjects />
      <Office />
      <Films />
      <BathLabIntro />
      <Team />
      <ContactBand />
    </>
  );
}
