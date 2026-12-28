/**
 * Office information. Anything not yet confirmed by OSDO is `null` and the
 * interface hides it; nothing here is invented.
 */
export const site = {
  name: "OSDO",
  fullName: "Ovais & Shahzad Design Office",
  /** How the name breaks in the hero. */
  nameLines: ["Ovais & Shahzad", "Design Office"],
  descriptor: "Architecture & Interior Design",
  /** Short line used in metadata and structured data. */
  summary: "Ovais & Shahzad Design Office is an architecture and interior design office.",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL once the real domain is confirmed. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://osdo-sample.vercel.app",
  /**
   * Launch switch. While false the site is a preview: search engines are told
   * not to index it, and sections still waiting for OSDO content show clearly
   * marked placeholders. Once true, those sections hide until filled.
   */
  live: process.env.NEXT_PUBLIC_SITE_LIVE === "true",
  instagram: {
    handle: "ovaisandshahzaddesignoffice",
    url: "https://www.instagram.com/ovaisandshahzaddesignoffice/",
  },
  contact: {
    email: null as string | null, // TODO: confirmed office email
    phone: null as string | null, // TODO: confirmed phone, display format
    whatsapp: null as string | null, // TODO: international format, digits only
    address: null as string[] | null, // TODO: confirmed office address lines
    /** Google Maps place link (opens in Maps). */
    mapUrl: null as string | null, // TODO
    /** Google Maps embed URL, loaded only when a visitor asks for the map. */
    mapEmbed: null as string | null, // TODO
    /** Google Business Profile link, once the profile is verified. */
    businessProfile: null as string | null, // TODO
  },
  /** City and time zone power a small office clock; hidden until confirmed. */
  location: null as { city: string; timeZone: string } | null,
  /** What a visitor can ask for in OSDO's own enquiry form (BathLab has its own list). */
  services: ["Architecture", "Interior Design", "Design & Build", "Architecture & Interior Design", "Not sure yet"],
  credit: { name: "AXERO Design", url: null as string | null },
  analytics: {
    /** Google Analytics 4 measurement ID (G-XXXX). Nothing loads until set. */
    gaId: process.env.NEXT_PUBLIC_GA_ID || null,
    /** Google Search Console HTML-tag verification token. */
    searchConsole: process.env.NEXT_PUBLIC_GSC_VERIFICATION || null,
  },
};

export type NavItem = { href: string; label: string; kind?: "bathlab" | "cta" };

/** Primary navigation. BathLab opens the BathLab experience through the gateway. */
export const nav: NavItem[] = [
  { href: "/projects", label: "Projects" },
  { href: "/office", label: "Office" },
  { href: "/#films", label: "Films" },
  { href: "/contact", label: "Start a Project", kind: "cta" },
];

/** Secondary pages, listed in the menu overlay only. */
export const navMore: NavItem[] = [
  { href: "/#architects", label: "Architects" },
  { href: "/bathlab", label: "BathLab", kind: "bathlab" },
  { href: "/approach", label: "Design Approach" },
];
