import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Preview builds disallow everything; switch NEXT_PUBLIC_SITE_LIVE=true at launch. */
export default function robots(): MetadataRoute.Robots {
  if (!site.live) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
