"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * next/image that fades in once its pixels have arrived, so photographs never
 * pop in half-drawn. An image already in the cache shows at once, and so does a
 * priority image: it is the first thing on the page, requested ahead of
 * everything else, and fading it in would only hold back its first paint.
 */
export default function FadeImage(props: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth) setLoaded(true);
  }, []);
  return <Image {...props} ref={ref} data-loaded={loaded || props.priority || undefined} onLoad={() => setLoaded(true)} />;
}
