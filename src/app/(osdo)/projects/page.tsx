import type { Metadata } from "next";
import Catalogue from "@/components/work/Catalogue";
import { RevealText } from "@/components/motion/Reveal";
import ContactBand from "@/components/home/ContactBand";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Project Catalogue",
  description: "Architecture and interior design projects by Ovais & Shahzad Design Office, with concepts and design studies shown separately.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="cat-page" data-section="Projects">
        <header className="cat-head wrap">
          <RevealText as="h1" className="duo cat-h1" text="Project Catalogue" start="top 100%" />
          <p className="t-small text-graphite">Completed work first, then concepts and design studies, labelled as such.</p>
        </header>
        <Catalogue projects={projects} />
      </div>
      <ContactBand />
    </>
  );
}
