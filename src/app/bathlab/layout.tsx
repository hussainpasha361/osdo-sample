import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import { caveat } from "@/fonts/caveat";
import BrandScope from "@/components/layout/BrandScope";
import SmoothScroll from "@/components/layout/SmoothScroll";
import BathLabNav from "@/components/bathlab/BathLabNav";
import BathLabFooter from "@/components/bathlab/BathLabFooter";
import { bathlab } from "@/content/bathlab";
import "./bathlab.css";

/*
 * BathLab's own type: Anton is the licensed (SIL OFL) condensed stand-in for
 * Impact, which has no web licence here; Manrope for text and navigation;
 * Caveat for handwritten notes, like the labels on BathLab's sketches.
 * All load only on BathLab routes.
 */
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--bl-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--bl-sans", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "BathLab by OSDO | Bathroom Design & Renovation" },
  description: `${bathlab.summary} Bathroom renovation, new bathroom design, better layouts and material ideas.`,
  alternates: { canonical: "/bathlab" },
  openGraph: { title: "BathLab by OSDO", description: bathlab.summary, siteName: "BathLab by OSDO", images: [] },
};

/** BathLab: an independent experience with its own navigation, type, colour and footer. */
export default function BathLabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`bl ${anton.variable} ${manrope.variable} ${caveat.variable}`} data-gateway-shell>
      <BrandScope brand="bathlab" />
      <SmoothScroll />
      <BathLabNav />
      <main id="main" tabIndex={-1} className="bl-main">
        {children}
      </main>
      <BathLabFooter />
    </div>
  );
}
