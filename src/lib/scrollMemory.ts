/** Last scroll position per page, so Back and Forward return to where you were. */
const positions = new Map<string, number>();

/** Called as a link is followed, before the next page replaces this one. */
export function rememberScroll(path: string) {
  positions.set(path, window.scrollY);
}

export function rememberedScroll(path: string) {
  return positions.get(path);
}
