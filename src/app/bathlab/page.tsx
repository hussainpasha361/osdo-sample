import BathLabHero from "@/components/bathlab/BathLabHero";
import WhatIs from "@/components/bathlab/WhatIs";
import Directions from "@/components/bathlab/Directions";
import MaterialLab from "@/components/bathlab/MaterialLab";
import Process from "@/components/bathlab/Process";
import Inquiry from "@/components/bathlab/Inquiry";

export default function BathLabPage() {
  return (
    <>
      <BathLabHero />
      <WhatIs />
      <Directions />
      <MaterialLab />
      <Process />
      <Inquiry />
    </>
  );
}
