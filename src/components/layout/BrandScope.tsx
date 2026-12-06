"use client";

import { useEffect } from "react";

/** Tells the document which brand is on screen (html[data-brand]) for page-level colours. */
export default function BrandScope({ brand }: { brand: "osdo" | "bathlab" }) {
  useEffect(() => {
    document.documentElement.dataset.brand = brand;
  }, [brand]);
  return null;
}
