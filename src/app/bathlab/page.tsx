import BathLabHero from "@/components/bathlab/BathLabHero";
import WhatIs from "@/components/bathlab/WhatIs";
import SketchToSpace from "@/components/bathlab/SketchToSpace";
import Transformation from "@/components/bathlab/Transformation";
import Concepts from "@/components/bathlab/Concepts";
import MaterialLab from "@/components/bathlab/MaterialLab";
import Process from "@/components/bathlab/Process";
import Inquiry from "@/components/bathlab/Inquiry";
import BathLabMotion from "@/components/bathlab/BathLabMotion";
import PhotoViewer from "@/components/media/PhotoViewer";
import SectionDwell from "@/components/motion/SectionDwell";

export default function BathLabPage() {
  return (
    <>
      <BathLabHero />
      <WhatIs />
      <SketchToSpace />
      <Transformation />
      <Concepts />
      <MaterialLab />
      <Process />
      <Inquiry />
      <BathLabMotion />
      <PhotoViewer tone="bathlab" />
      <SectionDwell selector=".bl-main > section:not(.bls):not(.blh):not(.blp)" />
    </>
  );
}
