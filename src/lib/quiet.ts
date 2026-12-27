import { onEnter } from "@/lib/onEnter";

/**
 * Heavy preparation (live water, a section's photographs) done while nobody is
 * moving. Done as its section arrives, it holds the page still for a moment
 * right in the middle of a scroll.
 */
const jobs: (() => void)[] = [];
let moved = 0;
let timer = 0;
let listening = false;

function next() {
  timer = 0;
  if (!jobs.length) return;
  const rest = 220 - (performance.now() - moved);
  if (rest > 0 || document.documentElement.classList.contains("is-loading")) {
    timer = window.setTimeout(next, Math.max(60, rest));
    return;
  }
  const run = () => {
    // it may have started moving again in the meantime
    if (performance.now() - moved > 200) jobs.shift()?.();
    timer = window.setTimeout(next, 90); // one at a time, with room to breathe between
  };
  if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 600 });
  else run();
}

function quiet(fn: () => void) {
  if (!listening) {
    listening = true;
    moved = performance.now();
    window.addEventListener("scroll", () => (moved = performance.now()), { passive: true });
  }
  jobs.push(fn);
  if (!timer) timer = window.setTimeout(next, 60);
  return () => {
    const i = jobs.indexOf(fn);
    if (i >= 0) jobs.splice(i, 1);
  };
}

/**
 * Runs `fn` once for `el`: in the first quiet moment once it is within a few
 * screens, or at the latest when it is `last` percent of a screen away.
 * With `both`, coming back up to it counts too. Returns a way to cancel.
 */
export function prepare(el: Element, fn: () => void, last = 60, first = 350, both = false) {
  let done = false;
  let drop = () => {};
  const go = () => {
    if (done) return;
    done = true;
    stop();
    fn();
  };
  const early = onEnter(el, first, () => (drop = quiet(go)), both ? first : 0);
  const late = onEnter(el, last, go, both ? last : 0);
  const stop = () => {
    early();
    late();
    drop();
  };
  return () => ((done = true), stop());
}
