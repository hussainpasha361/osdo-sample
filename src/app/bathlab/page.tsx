import BathLabHero from "@/components/bathlab/BathLabHero";
import WhatIs from "@/components/bathlab/WhatIs";
import Concepts from "@/components/bathlab/Concepts";
import Transformations from "@/components/bathlab/Transformations";
import MaterialLab from "@/components/bathlab/MaterialLab";
import Process from "@/components/bathlab/Process";
import Inquiry from "@/components/bathlab/Inquiry";

export default function BathLabPage() {
  return (
    <>
      <BathLabHero />
      <WhatIs />
      <Concepts />
      <Transformations />
      <MaterialLab />
      <Process />
      <Inquiry />
    </>
  );
}
