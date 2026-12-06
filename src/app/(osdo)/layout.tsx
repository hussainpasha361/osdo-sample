import { TransitionProvider } from "@/components/layout/PageTransition";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/layout/Cursor";
import GridOverlay from "@/components/layout/GridOverlay";
import Loader from "@/components/layout/Loader";
import BrandScope from "@/components/layout/BrandScope";
import OrgJsonLd from "@/components/layout/OrgJsonLd";

/** OSDO: the architecture office's own chrome. BathLab has a separate layout. */
export default function OsdoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BrandScope brand="osdo" />
      <OrgJsonLd />
      <Loader />
      <TransitionProvider>
        <div className="osdo-shell" data-gateway-shell>
          <SmoothScroll />
          <Nav />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </div>
        <Cursor />
        <GridOverlay />
      </TransitionProvider>
    </>
  );
}
