"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, finePointer, motionOK } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Wheel smoothing on desktop only (touch keeps native scrolling, nothing is
 * hijacked). Also marks <html> as motion-ready so the boot fail-safe stands down.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    if (!motionOK() || !finePointer()) return;
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      // In-page links glide to their section and stop below the fixed navigation.
      anchors: { offset: -(window.innerWidth < 900 ? 64 : 80) },
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // New page: start at the top, then let triggers measure the new layout.
  // Measure again once fonts and images have settled, and whenever the page
  // height changes, so pinned sections and reveals start exactly where they
  // should instead of jumping as you scroll into them.
  useEffect(() => {
    if (!window.location.hash) {
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    let raf = 0;
    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const id = window.setTimeout(refresh, 120);
    document.fonts?.ready.then(refresh).catch(() => {});
    if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
    let last = document.body.scrollHeight;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - last) < 2) return;
      last = h;
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, 200);
    });
    ro.observe(document.body);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      ro.disconnect();
    };
  }, [pathname]);

  return null;
}
