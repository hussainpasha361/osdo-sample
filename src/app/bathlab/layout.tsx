import type { Metadata } from "next";
import { Anton, Manrope, Cormorant_Garamond } from "next/font/google";
import BrandScope from "@/components/layout/BrandScope";
import BathLabNav from "@/components/bathlab/BathLabNav";
import BathLabFooter from "@/components/bathlab/BathLabFooter";
import { VictorianDefs } from "@/components/bathlab/Victorian";
import { bathlab } from "@/content/bathlab";
import "./bathlab.css";

/*
 * BathLab's own type: Anton is the licensed (SIL OFL) condensed stand-in for
 * Impact, which has no web licence here; Manrope for text and navigation;
 * Cormorant Garamond italics for the catalogue's captions and emphasis.
 * All load only on BathLab routes.
 */
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--bl-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--bl-sans", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--bl-serif", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "BathLab by OSDO | Bathroom Design & Renovation" },
  description: `${bathlab.summary} Bathroom renovation, new bathroom design, better layouts and material ideas.`,
  alternates: { canonical: "/bathlab" },
  openGraph: { title: "BathLab by OSDO", description: bathlab.summary, siteName: "BathLab by OSDO", images: [] },
};

/** BathLab: an independent experience with its own navigation, type, colour and footer. */
export default function BathLabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`bl ${anton.variable} ${manrope.variable} ${cormorant.variable}`} data-gateway-shell>
      <BrandScope brand="bathlab" />
      <VictorianDefs />
      <BathLabNav />
      <main id="main" tabIndex={-1} className="bl-main">
        {children}
      </main>
      <BathLabFooter />
    </div>
  );
}
