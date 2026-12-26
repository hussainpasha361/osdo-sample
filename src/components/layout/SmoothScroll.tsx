"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, finePointer, motionOK } from "@/lib/gsap";
import { rememberedScroll } from "@/lib/scrollMemory";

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
  const popped = useRef(false);

  // Note history navigation (Back/Forward), and remember where you were when it happens.
  useEffect(() => {
    const onPop = () => (popped.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    if (!motionOK() || !finePointer()) return;
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      // A pace limit: a hard flick can ask for no more than about 40% of a
      // screen ahead of where the page is, so no section is ever jumped over.
      // Ordinary scrolling never reaches it; links, keys and the scrollbar are free.
      virtualScroll: (d) => {
        if (d.event.type !== "wheel" || d.event.ctrlKey || !d.deltaY) return true;
        const way = Math.sign(d.deltaY);
        const ahead = (lenis.targetScroll - lenis.animatedScroll) * way;
        const room = window.innerHeight * 0.42 - Math.max(0, ahead);
        // (never quite zero: Lenis would hand a zero back to the browser)
        d.deltaY = way * Math.max(0.01, Math.min(Math.abs(d.deltaY), room));
        return true;
      },
      // In-page links glide to their section; its scroll-margin leaves room for the navigation.
      anchors: true,
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    // After a hiccup the page carries on from where it was instead of leaping
    // to make up the lost time.
    let clock = 0;
    const tick = (_: number, delta: number) => lenis.raf((clock += Math.min(delta, 34)));
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // A new page is measured from its top. This runs before the page's own
  // animations are set up (it comes earlier in the tree): created while still
  // scrolled far down the previous page, one-time reveals would fire and remove
  // themselves in the middle of being measured, which crashes ScrollTrigger.
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.location.hash) return;
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  // New page: start at the top, then let triggers measure the new layout.
  // Measure again once fonts and images have settled, and whenever the page
  // height changes, so pinned sections and reveals start exactly where they
  // should instead of jumping as you scroll into them.
  useEffect(() => {
    // Back/Forward: return to the remembered position once the layout is measured.
    const restore = popped.current ? rememberedScroll(pathname) : undefined;
    popped.current = false;
    const jumpTo = (y: number) => {
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    };
    if (!window.location.hash) jumpTo(0);
    // Re-measuring forces layout of every pinned section, so requests that arrive
    // close together (first paint, fonts) collapse into one. ScrollTrigger already
    // re-measures on window load by itself, so that event is not added here.
    let raf = 0;
    let wait = 0;
    let restored = restore == null;
    const refresh = () => {
      window.clearTimeout(wait);
      wait = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          if (!restored) {
            restored = true;
            jumpTo(restore!);
          }
        });
      }, 140);
    };
    refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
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
      window.clearTimeout(wait);
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [pathname]);

  return null;
}
