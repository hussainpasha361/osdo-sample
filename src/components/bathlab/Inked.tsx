"use client";

import { useEffect, useRef } from "react";

/** Draws the sketch lines ([data-ink]) inside once the block scrolls into view. CSS does the drawing. */
export default function Inked({ as: Tag = "div", className = "", children, ...rest }: { as?: "div" | "section" | "figure" | "li" | "ol"; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-inked");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as React.ElementType;
  return (
    <T ref={ref} className={`inked ${className}`} {...rest}>
      {children}
    </T>
  );
}
