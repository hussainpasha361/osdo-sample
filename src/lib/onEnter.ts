/**
 * Runs `fn` once, when `el` comes within `margin` percent of the foot of the
 * screen (negative: once it is that far up it). Costs nothing until then,
 * unlike a ScrollTrigger, which measures the page the moment it is created.
 * `above` does the same from the other side, for something that may be scrolled
 * back to. Returns a way to cancel.
 */
export function onEnter(el: Element, margin: number, fn: () => void, above = 0) {
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      fn();
    },
    { rootMargin: `${above}% 0px ${margin}% 0px` }
  );
  io.observe(el);
  return () => io.disconnect();
}
