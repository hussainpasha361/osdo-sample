"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap, motionOK } from "@/lib/gsap";
import { OsdoMark } from "@/components/brand/Wordmark";
import { isBathLabPath, useGateway } from "@/components/gateway/Gateway";
import { rememberScroll } from "@/lib/scrollMemory";

/**
 * Route changes within OSDO, in two forms:
 *
 * - Partitions. Two fluted sliding partitions close over the page, name the
 *   room you are going to, and open onto it. Their colour is the
 *   destination's own: olive for the office, orange for Start a Project,
 *   charcoal for everything else.
 * - Carried photograph. Following a project's photograph, the photograph
 *   itself crosses over: the page clears around it, and it settles into place
 *   as the project's opening image.
 *
 * Instant under reduced motion, and modified clicks (new tab etc.) are never
 * intercepted. Links into BathLab go through the gateway instead.
 */
type Go = (href: string, from?: HTMLElement | null) => void;
const TransitionCtx = createContext<{ go: Go }>({ go: () => {} });

/** The room's name on the partitions, and whose colour they take. */
const ROOMS: Record<string, { name: string; tone: string }> = {
  "/": { name: "Home", tone: "charcoal" },
  "/projects": { name: "Projects", tone: "charcoal" },
  "/office": { name: "Office", tone: "olive" },
  "/approach": { name: "Design Approach", tone: "charcoal" },
  "/contact": { name: "Start a Project", tone: "orange" },
};

const isProject = (p: string) => /^\/projects\/[^/]+/.test(p);
const settle = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const frames = (n: number) =>
  new Promise<void>((r) => {
    const step = () => (n-- > 0 ? requestAnimationFrame(step) : r());
    step();
  });

/** The photograph a project link shows: inside the link, or in the frame it lies over. */
function photoOf(link: HTMLElement): HTMLImageElement | null {
  const scope = link.querySelector("img") ? link : link.closest<HTMLElement>("[data-carry]");
  const vh = window.innerHeight;
  let best: HTMLImageElement | null = null;
  let area = 0;
  scope?.querySelectorAll("img").forEach((img) => {
    if (img.closest("[data-off]")) return; // there, but not the one showing
    const r = img.getBoundingClientRect();
    const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (!img.complete || !img.naturalWidth || seen < 60 || r.width < 60) return;
    if (r.width * seen > area) {
      area = r.width * seen;
      best = img;
    }
  });
  return best;
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const carry = useRef<HTMLDivElement>(null);
  /** What to do once the next page is in place. Null when nothing is under way. */
  const arrive = useRef<(() => void) | null>(null);

  /** Hands over to `then` when the new page renders, or after a while if it never does. */
  const leave = useCallback(
    (href: string, then: () => void) => {
      const safety = window.setTimeout(() => arrive.current?.(), 7000);
      arrive.current = () => {
        window.clearTimeout(safety);
        arrive.current = null;
        then();
      };
      router.push(href);
    },
    [router]
  );

  const finish = useCallback(() => {
    root.current?.classList.remove("is-active");
    delete document.documentElement.dataset.carry;
    window.__lenis?.start();
    document.getElementById("main")?.focus({ preventScroll: true });
  }, []);

  /* ---------- partitions ---------- */
  const partitions = useCallback(
    (href: string, target: string) => {
      const el = root.current!;
      const room = ROOMS[target] ?? { name: isProject(target) ? "Projects" : "", tone: "charcoal" };
      const [left, right] = el.querySelectorAll<HTMLElement>(".pt-leaf");
      const plate = el.querySelector<HTMLElement>(".pt-plate")!;
      const name = el.querySelector<HTMLElement>(".pt-name")!;
      name.textContent = room.name;
      el.dataset.tone = room.tone;
      el.dataset.mode = "partitions";
      el.classList.add("is-active");
      gsap.set(plate, { autoAlpha: 1 });
      gsap
        .timeline()
        .fromTo(left, { xPercent: -101 }, { xPercent: 0, duration: 0.62, ease: "expo.inOut" }, 0)
        .fromTo(right, { xPercent: 101 }, { xPercent: 0, duration: 0.62, ease: "expo.inOut" }, 0)
        .fromTo(el.querySelector(".pt-mark"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, 0.36)
        .fromTo(name, { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: "expo.out" }, 0.42)
        .add(() => {
          leave(href, () => {
            gsap
              .timeline({ delay: 0.12, onComplete: finish })
              .to(plate, { autoAlpha: 0, duration: 0.22, ease: "power2.in" }, 0)
              .to(left, { xPercent: -101, duration: 0.8, ease: "expo.inOut" }, 0.06)
              .to(right, { xPercent: 101, duration: 0.8, ease: "expo.inOut" }, 0.06);
          });
        }, 0.72);
    },
    [leave, finish]
  );

  /* ---------- the photograph carries over ---------- */
  const carryPhoto = useCallback(
    (href: string, img: HTMLImageElement) => {
      const el = root.current!;
      const c = carry.current!;
      const sheet = el.querySelector<HTMLElement>(".pt-sheet")!;
      // the visible part of the photograph: its frame, not the image drifting inside it
      const frame = img.closest<HTMLElement>(".media, [data-carry]") ?? img;
      const r = frame.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const copy = document.createElement("img");
      copy.src = img.currentSrc || img.src;
      copy.alt = "";
      copy.style.objectPosition = getComputedStyle(img).objectPosition;
      c.replaceChildren(copy);
      el.dataset.mode = "carry";
      el.classList.add("is-active");
      document.documentElement.dataset.carry = "1";
      gsap.set(c, { autoAlpha: 1, left: r.left, top: r.top, width: r.width, height: r.height });

      // it comes forward to the middle of the page while the page clears
      const k = Math.min((vh * 0.62) / r.height, (vw * 0.72) / r.width);
      const w = r.width * k;
      const h = r.height * k;
      const forward = gsap
        .timeline()
        .fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.42, ease: "power2.inOut" }, 0)
        .to(c, { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h, duration: 0.75, ease: "expo.inOut" }, 0);
      const out = forward.then();

      gsap.delayedCall(0.45, () =>
        leave(href, async () => {
          await out;
          const cover = document.querySelector<HTMLElement>("[data-carry-cover] .media");
          const pic = cover?.querySelector("img");
          await Promise.race([pic?.decode?.().catch(() => {}) ?? Promise.resolve(), settle(1200)]);
          await frames(2);
          const t = cover?.getBoundingClientRect();
          const tl = gsap.timeline({
            onComplete: () => {
              gsap.set(c, { autoAlpha: 0 });
              c.replaceChildren();
              finish();
            },
          });
          tl.to(sheet, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0.1);
          if (t && t.width) {
            if (pic) tl.to(copy, { objectPosition: getComputedStyle(pic).objectPosition, duration: 0.9 }, 0);
            tl.to(c, { left: t.left, top: t.top, width: t.width, height: t.height, duration: 0.95, ease: "expo.inOut" }, 0);
          }
          tl.to(c, { opacity: 0, duration: 0.35, ease: "power1.inOut" }, t ? 0.9 : 0.2);
        })
      );
    },
    [leave, finish]
  );

  const go = useCallback<Go>(
    (href, from) => {
      const target = href.split("#")[0] || "/";
      if (target === pathname) {
        if (href.includes("#")) router.push(href);
        else if (window.__lenis) window.__lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: motionOK() ? "smooth" : "auto" });
        return;
      }
      if (arrive.current || root.current?.classList.contains("is-active")) return;
      rememberScroll(pathname);
      if (!root.current || !motionOK()) {
        router.push(href);
        return;
      }
      router.prefetch(href);
      window.__lenis?.stop();
      const img = from && isProject(target) ? photoOf(from) : null;
      if (img) carryPhoto(href, img);
      else partitions(href, target);
    },
    [pathname, router, carryPhoto, partitions]
  );

  // The next page has rendered.
  useEffect(() => {
    arrive.current?.();
  }, [pathname]);

  return (
    <TransitionCtx.Provider value={{ go }}>
      {children}
      <div ref={root} className="pt" aria-hidden="true">
        <div className="pt-leaf pt-leaf--l" />
        <div className="pt-leaf pt-leaf--r" />
        <div className="pt-plate">
          <OsdoMark className="pt-mark" />
          <span className="pt-mask">
            <span className="pt-name" />
          </span>
        </div>
        <div className="pt-sheet" />
        <div ref={carry} className="pt-carry" />
      </div>
    </TransitionCtx.Provider>
  );
}

export function useTransition() {
  return useContext(TransitionCtx);
}

/** Drop-in for next/link that plays the page transition for internal routes. */
export function Link({
  href,
  children,
  onClick,
  onPointerEnter,
  ...rest
}: React.ComponentProps<typeof NextLink> & { href: string }) {
  const { go } = useTransition();
  const gateway = useGateway();
  const router = useRouter();
  // BathLab is another site with its own code: it is fetched when someone reaches
  // for it (and the gateway fetches it again on the way in), never on every OSDO page.
  const crossing = isBathLabPath(href);
  return (
    <NextLink
      href={href}
      prefetch={crossing ? false : undefined}
      {...rest}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (crossing) router.prefetch(href);
      }}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!href.startsWith("/")) return;
        e.preventDefault();
        if (crossing) gateway.go(href, { x: e.clientX, y: e.clientY });
        else go(href, e.currentTarget);
      }}
    >
      {children}
    </NextLink>
  );
}
