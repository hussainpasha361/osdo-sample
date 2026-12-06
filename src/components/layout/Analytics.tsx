import Script from "next/script";
import { site } from "@/content/site";

/**
 * Google Analytics 4, prepared but dormant: nothing loads until
 * NEXT_PUBLIC_GA_ID is set. Loaded after the page is idle so it never
 * competes with first paint.
 */
export default function Analytics() {
  const id = site.analytics.gaId;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script>
    </>
  );
}
