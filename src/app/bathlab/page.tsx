import BathLabHero from "@/components/bathlab/BathLabHero";
import WhatIs from "@/components/bathlab/WhatIs";
import Transformation from "@/components/bathlab/Transformation";
import Concepts from "@/components/bathlab/Concepts";
import MaterialLab from "@/components/bathlab/MaterialLab";
import Process from "@/components/bathlab/Process";
import Inquiry from "@/components/bathlab/Inquiry";

export default function BathLabPage() {
  return (
    <>
      <BathLabHero />
      <WhatIs />
      <Transformation />
      <Concepts />
      <MaterialLab />
      <Process />
      <Inquiry />
    </>
  );
}
