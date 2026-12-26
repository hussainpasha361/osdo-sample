"use client";

import BathLabLogo from "@/components/brand/BathLabLogo";
import { OsdoMark } from "@/components/brand/Wordmark";
import { useGateway } from "@/components/gateway/Gateway";
import Image from "next/image";
import { bathlab, bathlabNav, sketches } from "@/content/bathlab";
import { site } from "@/content/site";

/** BathLab's footer, under a row of ink sketches, with the way back to OSDO and the parent brand. */
export default function BathLabFooter() {
  const gateway = useGateway();
  const year = new Date().getFullYear();
  return (
    <footer className="bl-footer">
      <div className="bl-footer-sketches" aria-hidden="true">
        {[sketches.light, sketches.basin, sketches.mirror, sketches.shower].map((s) => (
          <Image key={s.src} src={s.src} alt="" width={s.width} height={s.height} sizes="20vw" />
        ))}
      </div>
      {/* the waterline: the footer is the bath, filled */}
      <div className="bl-water" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="bl-wrap bl-footer-grid">
        <div className="bl-footer-brand">
          <BathLabLogo className="bl-footer-logo" />
          <p className="bl-small">{bathlab.summary}</p>
          {/* The way back to the parent brand, set as an OSDO cell (charcoal, the mark) like the OSDO navigation. */}
          <a
            href="/"
            className="bl-footer-back"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              gateway.go("/", { x: e.clientX, y: e.clientY });
            }}
          >
            <svg className="bl-footer-back-arrow" width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
              <path d="M7 1L1 7l6 6M1 7h16" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <OsdoMark className="bl-footer-back-mark" />
            <span>Back to OSDO</span>
          </a>
        </div>
        <nav aria-label="BathLab footer" className="bl-footer-nav">
          {bathlabNav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="bl-footer-contact">
          {bathlab.email ?? site.contact.email ? (
            <a href={`mailto:${bathlab.email ?? site.contact.email}`}>{bathlab.email ?? site.contact.email}</a>
          ) : null}
          <a href={site.instagram.url} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
      <div className="bl-wrap bl-footer-base bl-small">
        <span>
          © {year} BathLab by OSDO, an initiative of {site.fullName}
        </span>
      </div>
    </footer>
  );
}
