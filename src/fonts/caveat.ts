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
