import type { Metadata } from "next";
import InquiryForm from "@/components/contact/InquiryForm";
import MapSlot from "@/components/contact/MapSlot";
import { RevealText } from "@/components/motion/Reveal";
import { Mark } from "@/components/brand/Logo";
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
    <div className="pt-[calc(var(--nav-h)+clamp(48px,9vw,140px))] pb-[var(--section)] relative overflow-clip" data-section="Start a Project">
      <Mark className="pointer-events-none absolute -right-[6vw] top-[8vh] h-[86vh] w-auto text-ivory-2" />
      <div className="grid-12 relative gap-y-16">
        <RevealText as="h1" className="t-xxl col-span-6 md:col-span-10" text={["Start", "a project"]} start="top 100%" />

        <div className="col-span-6 md:col-span-4 grid content-start gap-10 md:mt-10">
          <dl className="grid content-start gap-6">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[96px_1fr] items-baseline gap-4 border-t border-[var(--line)] pt-4">
                <dt className="t-note text-graphite">{r.k}</dt>
                <dd className="t-small">{r.v}</dd>
              </div>
            ))}
          </dl>
          <MapSlot embed={c.mapEmbed} link={c.mapUrl} label={site.fullName} />
        </div>

        <div className="col-span-6 md:col-start-6 md:col-span-7 md:mt-10">
          <InquiryForm />
        </div>
      </div>
    </div>
  );
}
