import BathLabHero from "@/components/bathlab/BathLabHero";
import WhatIs from "@/components/bathlab/WhatIs";
import SketchToSpace from "@/components/bathlab/SketchToSpace";
import Transformation from "@/components/bathlab/Transformation";
import SteamMirror from "@/components/bathlab/SteamMirror";
import Concepts from "@/components/bathlab/Concepts";
import MaterialLab from "@/components/bathlab/MaterialLab";
import Water from "@/components/bathlab/Water";
import Process from "@/components/bathlab/Process";
import Inquiry from "@/components/bathlab/Inquiry";
import BathLabMotion from "@/components/bathlab/BathLabMotion";
import PhotoViewer from "@/components/media/PhotoViewer";
import Handover from "@/components/motion/Handover";

export default function BathLabPage() {
  return (
    <>
      <BathLabHero />
      <WhatIs />
      <SketchToSpace />
      <Transformation />
      <SteamMirror />
      <Concepts />
      <MaterialLab />
      <Water />
      <Process />
      <Inquiry />
      <BathLabMotion />
      <PhotoViewer tone="bathlab" />
      <Handover selector=".blt, .blc, #materials, .blwt, .blp" />
    </>
  );
}
