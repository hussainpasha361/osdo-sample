import type { Metadata } from "next";
import AfterRain from "@/components/work/AfterRain";
import Catalogue from "@/components/work/Catalogue";
import { RevealText } from "@/components/motion/Reveal";
import ContactBand from "@/components/home/ContactBand";
import { completedProjects, studies } from "@/content/projects";

export const metadata: Metadata = {
  title: "Project Catalogue",
  description: "Architecture and interior design projects by Ovais & Shahzad Design Office, with concepts and design studies shown separately.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const all = [...completedProjects, ...studies];
  return (
    <>
      <div className="pt-[calc(var(--nav-h)+clamp(40px,7vw,110px))] pb-[var(--section)]" data-section="Projects">
        <div className="grid-12 mb-[clamp(28px,4vw,56px)] gap-y-6">
          <div className="col-span-6 md:col-span-8">
            <p className="t-kicker text-graphite mb-4">Projects</p>
            <RevealText as="h1" className="t-xxl" text={["Project", "Catalogue"]} start="top 100%" />
          </div>
          <p className="col-span-6 md:col-span-4 self-end t-small text-graphite max-w-[40ch]">
            Completed work, followed by concepts and design studies, which are labelled as such.
          </p>
        </div>
        <AfterRain />
        <Catalogue projects={all} />
      </div>
      <ContactBand />
    </>
  );
}
