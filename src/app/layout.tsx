import type { Metadata, Viewport } from "next";
import { OSDO } from "@/lib/palette";
import { League_Spartan, Geist_Mono } from "next/font/google";
import { site } from "@/content/site";
import { GatewayProvider } from "@/components/gateway/Gateway";
import Analytics from "@/components/layout/Analytics";
import "./globals.css";

const spartan = League_Spartan({ subsets: ["latin"], variable: "--f-spartan", display: "swap" });
// Drawing annotations only; not preloaded so it never competes with the hero.
const mono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap", weight: ["400"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} | Architecture & Interior Design`, template: `%s | ${site.name}` },
  description: `${site.summary} Selected architectural and interior projects, the office and its films.`,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.fullName, type: "website", locale: "en", images: [{ url: "/media/projects/kaaliyas-steakhouse/dining-planter.webp", width: 2400, height: 1600 }] },
  twitter: { card: "summary_large_image" },
  // Preview builds stay out of search results until launch is approved.
  robots: site.live ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  verification: site.analytics.searchConsole ? { google: site.analytics.searchConsole } : undefined,
};

export const viewport: Viewport = { themeColor: OSDO.ivory, width: "device-width", initialScale: 1 };

// Before paint: opt into motion unless reduced motion is requested. Hidden
// pre-animation states only apply under html.motion; a fail-safe removes it
// if scripts never start, so content is never stranded.
// The OSDO loading screen shows once per session (is-loading), never on BathLab
// and never under reduced motion.
const boot = `(function(d){try{d.dataset.brand=location.pathname.indexOf('/bathlab')===0?'bathlab':'osdo';if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');var seen=false;try{seen=sessionStorage.getItem('osdo-intro')==='1'}catch(e){}if(!seen&&d.dataset.brand==='osdo')d.classList.add('is-loading');setTimeout(function(){if(!d.classList.contains('motion-ready')){d.classList.remove('motion');d.classList.remove('is-loading')}},4000)}}catch(e){}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spartan.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <GatewayProvider>{children}</GatewayProvider>
        <Analytics />
      </body>
    </html>
  );
}
