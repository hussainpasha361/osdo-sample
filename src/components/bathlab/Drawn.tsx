"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Wraps an illustration so it is drawn when it comes into view: the ink
 * lines are traced, then the hatching and the hand tint are laid in (CSS,
 * .vi-draw / .is-drawn). Arriving through the gateway, it waits until the
 * tiles have cleared. Without motion it is simply shown.
 */
export default function Drawn({ className = "", children, as: Tag = "div" }: { className?: string; children: React.ReactNode; as?: "div" | "figure" | "span" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io: IntersectionObserver | null = null;
    const watch = () => {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setDrawn(true);
            io?.disconnect();
          }
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
    };
    if (document.querySelector(".gw.is-active")) {
      window.addEventListener("gateway:arrived", watch, { once: true });
      return () => {
        window.removeEventListener("gateway:arrived", watch);
        io?.disconnect();
      };
    }
    watch();
    return () => io?.disconnect();
  }, []);
  const T = Tag as React.ElementType;
  return (
    <T ref={ref} className={`vi-draw ${drawn ? "is-drawn" : ""} ${className}`}>
      {children}
    </T>
  );
}
