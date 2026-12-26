/**
 * Runs `fn` once, when `el` comes within `margin` percent of the foot of the
 * screen (negative: once it is that far up it). Costs nothing until then,
 * unlike a ScrollTrigger, which measures the page the moment it is created.
 * Returns a way to cancel.
 */
export function onEnter(el: Element, margin: number, fn: () => void) {
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      fn();
    },
    { rootMargin: `0px 0px ${margin}% 0px` }
  );
  io.observe(el);
  return () => io.disconnect();
}
