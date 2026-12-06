"use client";

import { useEffect, useRef } from "react";

/**
 * Builds its children into place once the block scrolls into view: each item
 * drops in like a tile being set. CSS does the motion (.bl-reveal / .is-in);
 * without motion, items are simply shown.
 */
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }: { as?: "div" | "ol" | "ul"; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as React.ElementType;
  return (
    <T ref={ref} className={`bl-reveal ${className}`} {...rest}>
      {children}
    </T>
  );
}
