import { site } from "@/content/site";

/**
 * Structured data with verified facts only: name, what the office does and
 * its Instagram. Address, phone and geo are added once OSDO confirms them.
 */
export default function OrgJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.fullName,
    alternateName: site.name,
    description: site.summary,
    url: site.url,
    logo: `${site.url}/brand/osdo-wordmark.svg`,
    sameAs: [site.instagram.url, site.contact.businessProfile].filter(Boolean),
    knowsAbout: ["Architecture", "Interior design", "Renovation"],
  };
  if (site.contact.email) data.email = site.contact.email;
  if (site.contact.phone) data.telephone = site.contact.phone;
  if (site.contact.address) data.address = { "@type": "PostalAddress", streetAddress: site.contact.address.join(", ") };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
