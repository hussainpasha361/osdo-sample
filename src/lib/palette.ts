/**
 * Brand colours for code that cannot read CSS custom properties: SVG markup
 * built as strings, GSAP colour tweens, JS colour mixing and the viewport
 * theme colour. Keep these in step with the tokens in src/app/globals.css
 * (@theme) and src/app/bathlab/bathlab.css (--bl-*). Everything styled by CSS
 * uses the tokens directly.
 */
export const OSDO = {
  ivory: "#eae6db",
  ivory2: "#e1dccf",
  olive: "#596344",
  oliveDeep: "#48513a",
  charcoal: "#252622",
  orange: "#c36d38",
  timber: "#a47749",
  stone: "#b9ad97",
} as const;

export const BL = {
  paper: "#f7ece1",
  ink: "#1d34b0",
  blue: "#3274e2",
  white: "#ffffff",
} as const;
