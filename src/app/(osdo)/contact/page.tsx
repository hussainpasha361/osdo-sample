import type { Metadata } from "next";
import MapSlot from "@/components/contact/MapSlot";
import Write from "@/components/contact/Write";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Tell Ovais & Shahzad Design Office about your project.",
  alternates: { canonical: "/contact" },
};

/** Only confirmed details are listed; anything still unconfirmed is left out. */
export default function ContactPage() {
  const c = site.contact;
  const rows: { k: string; v: React.ReactNode }[] = [];
  if (c.email) rows.push({ k: "Email", v: <a className="u-line" href={`mailto:${c.email}`}>{c.email}</a> });
  if (c.phone) rows.push({ k: "Phone", v: <a className="u-line" href={`tel:${c.phone}`}>{c.phone}</a> });
  if (c.whatsapp) rows.push({ k: "WhatsApp", v: <a className="u-line" href={`https://wa.me/${c.whatsapp}`}>Message the office</a> });
  if (c.address) rows.push({ k: "Office", v: c.address.map((l) => <span key={l} className="block">{l}</span>) });
  rows.push({
    k: "Instagram",
    v: (
      <a className="u-line contact-dd-link" href={site.instagram.url} target="_blank" rel="noreferrer">
        @{site.instagram.handle}
      </a>
    ),
  });
  if (c.businessProfile) rows.push({ k: "Google", v: <a className="u-line" href={c.businessProfile} target="_blank" rel="noreferrer">Business Profile</a> });

  return (
    <div className="write" data-section="Start a Project">
      <Write>
        <dl className="grid content-start gap-3">
          {rows.map((r) => (
            <div key={r.k} className="grid grid-cols-[96px_1fr] items-baseline gap-4 border-t border-[var(--line)] pt-3">
              <dt className="t-note text-graphite">{r.k}</dt>
              <dd className="t-small">{r.v}</dd>
            </div>
          ))}
        </dl>
        <MapSlot embed={c.mapEmbed} link={c.mapUrl} label={site.fullName} />
      </Write>
    </div>
  );
}
