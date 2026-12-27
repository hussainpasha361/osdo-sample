"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BathLabLogo from "@/components/brand/BathLabLogo";
import Wordmark, { OsdoMark } from "@/components/brand/Wordmark";
import { useGateway } from "@/components/gateway/Gateway";
import { bathlabNav } from "@/content/bathlab";

const links = bathlabNav.filter((l) => l.href !== "#contact");

/** BathLab's own sketches, one beside each line of the phone menu. */
const sketches: Record<string, [name: string, w: number, h: number]> = {
  "#what-we-do": ["basin", 64, 48],
  "#sketch-to-space": ["bath", 64, 48],
  "#transformation": ["mirror", 64, 60],
  "#concepts": ["light", 50, 56],
  "#materials": ["swatch-tile", 76, 56],
  "#process": ["shower", 58, 58],
};

/** The same sections in the pen's own words, short enough for a phone's bar. */
const notes: Record<string, string> = {
  "#what-we-do": "what we do",
  "#sketch-to-space": "sketches",
  "#transformation": "redesign",
  "#concepts": "concepts",
  "#materials": "materials",
  "#process": "process",
  "#contact": "contact",
};

/** One swell of water, repeated along a strip twice as long as the bar. */
const swell = (lift: number) => `M0 ${lift}${"q25 -7 50 0t50 0".repeat(8)}V90H0Z`;

function Drop() {
  return (
    <svg className="bl-cta-drop" viewBox="0 0 12 16" aria-hidden="true">
      <path d="M6 .8C8.6 4.6 11 7.4 11 10.2A5 5 0 0 1 1 10.2C1 7.4 3.4 4.6 6 .8Z" />
    </svg>
  );
}

/**
 * BathLab's own navigation, drawn as a bath in its ink: it fills with water as
 * you go down the page, and a pen circles the section you are in. "OSDO"
 * returns through the gateway. Phones name the section in the bar and open the
 * rest as a sheet.
 */
export default function BathLabNav() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const gateway = useGateway();
  const water = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  // the water: how far down the page you are
  useEffect(() => {
    const root = document.documentElement;
    let room = 1;
    let raf = 0;
    let y = window.scrollY;
    const level = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, y / room));
      water.current?.style.setProperty("transform", `translate3d(${-22 * p}%, ${92 - 86 * p}%, 0)`);
    };
    // read first, before anything else on the page has moved: reading later makes
    // the browser lay the page out twice
    const on = () => {
      y = window.scrollY;
      raf ||= requestAnimationFrame(level);
    };
    // the page is measured only when it changes, never while it scrolls
    const ro = new ResizeObserver(() => {
      room = Math.max(1, root.scrollHeight - window.innerHeight);
      on();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", on, { passive: true, capture: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", on, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, []);

  // the section across the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(`#${e.target.id}`)), { rootMargin: "-45% 0px -54% 0px" });
    ["#top", ...bathlabNav.map((l) => l.href)].forEach((h) => {
      const el = document.querySelector(h);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // the phone's sheet: the page behind holds still, Tab stays inside, Escape closes
  useEffect(() => {
    document.documentElement.classList.toggle("bl-menu-open", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
      if (e.key !== "Tab") return;
      const f = [btn.current!, ...menu.current!.querySelectorAll<HTMLElement>("a")];
      const i = f.indexOf(document.activeElement as HTMLElement);
      const to = e.shiftKey ? (i <= 0 ? f.length - 1 : -1) : i === f.length - 1 || i < 0 ? 0 : -1;
      if (to < 0) return;
      e.preventDefault();
      f[to].focus();
    };
    const wide = window.matchMedia("(min-width: 900px)");
    const shut = () => wide.matches && setOpen(false);
    wide.addEventListener("change", shut);
    window.addEventListener("keydown", key);
    return () => {
      wide.removeEventListener("change", shut);
      window.removeEventListener("keydown", key);
      document.documentElement.classList.remove("bl-menu-open");
    };
  }, [open]);

  const close = () => setOpen(false);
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
      <header className="bl-nav">
        <div className="bl-tub">
          <span className="bl-fill" aria-hidden="true">
            <span ref={water}>
              <svg viewBox="0 0 800 90" preserveAspectRatio="none">
                <path className="bl-fill-far" d={swell(8)} transform="translate(-30 -3)" />
                <path className="bl-fill-near" d={swell(10)} />
              </svg>
            </span>
          </span>
          <div className="bl-brands">
            <a href="/" className="bl-brand bl-brand--osdo" aria-label="Back to OSDO, Ovais & Shahzad Design Office" onClick={back}>
              <svg className="bl-brand-arrow" viewBox="0 0 18 14" aria-hidden="true">
                <path d="M7 1L1 7l6 6M1 7h16" />
              </svg>
              <OsdoMark className="bl-brand-mark" />
              <Wordmark className="bl-brand-word" label={null} />
            </a>
            <a href="#top" className="bl-brand bl-brand--bathlab bl-nav-logo" aria-label="BathLab by OSDO, top of page" aria-current="page" onClick={close}>
              <BathLabLogo label={null} />
            </a>
          </div>
          <nav className="bl-nav-links" aria-label="BathLab">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={here === l.href ? "is-here" : ""} aria-current={here === l.href ? "location" : undefined}>
                {l.label}
                <svg viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength={1} d="M88 5C58 -1 14 3 6 17C-2 33 34 42 66 41C98 40 119 31 116 19C113 6 70 1 38 7" />
                </svg>
              </a>
            ))}
          </nav>
          <p key={here} className="bl-hand bl-now" aria-hidden="true">
            {notes[here] ?? "bathrooms"}
          </p>
          <a href="#contact" className={`bl-cta ${here === "#contact" ? "is-here" : ""}`} aria-current={here === "#contact" ? "location" : undefined}>
            <Drop />
            <span>Start a project</span>
          </a>
          <button ref={btn} type="button" className="bl-menu-btn" aria-expanded={open} aria-controls="bl-menu" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <div id="bl-menu" ref={menu} className={`bl-menu ${open ? "is-open" : ""}`} inert={!open}>
        <ol>
          {links.map((l, i) => {
            const [name, w, h] = sketches[l.href];
            return (
              <li key={l.href} style={{ ["--i" as string]: i }}>
                <a href={l.href} onClick={close} className={here === l.href ? "is-here" : ""} aria-current={here === l.href ? "location" : undefined}>
                  <span>{l.label}</span>
                  {open ? <Image src={`/media/bathlab/sketch/${name}.webp`} alt="" width={w} height={h} style={{ objectFit: "contain" }} /> : null}
                </a>
              </li>
            );
          })}
        </ol>
        <div className="bl-menu-foot">
          <a href="#contact" className="bl-cta" onClick={close}>
            <Drop />
            <span>Start a bathroom project</span>
          </a>
          <a href="/" className="bl-menu-back" onClick={back}>
            <svg className="bl-brand-arrow" viewBox="0 0 18 14" aria-hidden="true">
              <path d="M7 1L1 7l6 6M1 7h16" />
            </svg>
            <OsdoMark className="bl-brand-mark" />
            Back to OSDO
          </a>
        </div>
      </div>
    </>
  );
}
