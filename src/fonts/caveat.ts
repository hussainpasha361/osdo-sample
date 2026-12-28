import localFont from "next/font/local";

/**
 * Caveat (SIL Open Font License), BathLab's handwriting, self-hosted so the
 * build never depends on downloading it. Latin subset, variable weight.
 */
export const caveat = localFont({
  src: "./caveat-latin.woff2",
  weight: "400 700",
  variable: "--bl-hand",
  display: "swap",
});

/**
 * The same handwriting for the one note on OSDO's homepage: only the letters of
 * "sketch to space" (8 KB instead of 73). Other words need the full file above.
 */
export const caveatNote = localFont({
  src: "./caveat-note.woff2",
  weight: "400 700",
  variable: "--bl-hand",
  display: "swap",
  preload: false,
});
