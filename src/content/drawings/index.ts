import type { Drawing } from "../types";
import { bellaCornerDrawing } from "./bella-corner";
import { kaaliyasDiningDrawing } from "./kaaliyas-dining";
import { pengColumnDrawing } from "./peng-column";
import { residentialEntranceDrawing } from "./residential-entrance";

/**
 * Line drawings traced over the hero photographs, in each image's own pixel
 * space: illustrations, not survey drawings. Fetched only when a visitor asks
 * for one. Replace a drawing whenever its photograph is replaced.
 */
export const drawings: Record<string, Drawing> = {
  "kaaliyas-steakhouse": kaaliyasDiningDrawing,
  "bella-pizzeria": bellaCornerDrawing,
  "residential-transformation": residentialEntranceDrawing,
  "academy-of-salon-science-by-peng": pengColumnDrawing,
};
