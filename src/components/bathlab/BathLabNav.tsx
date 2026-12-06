"use client";

import { useEffect, useState } from "react";
import BathLabLogo from "@/components/brand/BathLabLogo";
import { useGateway } from "@/components/gateway/Gateway";
import { bathlabNav } from "@/content/bathlab";

/** BathLab's own navigation. "Back to OSDO" returns through the gateway. */
export default function BathLabNav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const gateway = useGateway();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const back = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setOpen(false);
    gateway.go("/", { x: e.clientX, y: e.clientY });
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className={`bl-nav ${solid ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
        <a href="#top" className="bl-nav-logo" aria-label="BathLab by OSDO, top of page" onClick={() => setOpen(false)}>
          <BathLabLogo label={null} />
        </a>
        <nav className="bl-nav-links" aria-label="BathLab">
          {bathlabNav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="/" className="bl-back" onClick={back}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          Back to OSDO
        </a>
        <button type="button" className="bl-menu-btn" aria-expanded={open} aria-controls="bl-menu" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div id="bl-menu" className="bl-menu" hidden={!open}>
        {bathlabNav.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="/" className="bl-menu-back" onClick={back}>
          Back to OSDO
        </a>
      </div>
    </>
  );
}
