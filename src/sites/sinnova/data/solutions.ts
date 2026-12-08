/**
 * Clinical protocols ("Achetez par protocole, pas par hasard"). Every slug points to a real
 * catalogue product sold in Morocco; prices always come from the catalogue (never stored here).
 * Content describes the usual sequence of each procedure: always follow the manufacturer's
 * instructions for use.
 */

import { restorativeProtocols } from "./protocols/restorative";
import { aestheticProstheticProtocols } from "./protocols/aesthetic-prosthetic";
import { pulpRepairProtocols } from "./protocols/pulp-repair";

export type Discipline = "restauratrice" | "esthetique" | "prothese" | "pulpe";

export const disciplines: { id: Discipline; label: string }[] = [
  { id: "restauratrice", label: "Dentisterie restauratrice" },
  { id: "esthetique", label: "Esthétique" },
  { id: "prothese", label: "Prothèse fixée" },
  { id: "pulpe", label: "Pulpe & fonds de cavité" },
];

export interface ProtocolStep {
  id: string;
  title: string;
  description: string;
  /** Recommended product for the step (counted in the protocol total). */
  product: string;
  quantity?: number;
  /** Interchangeable products for the same step. */
  alternatives?: string[];
  tip?: string;
  /** Not counted in "à partir de" (depends on the clinical case). */
  optional?: boolean;
}

export interface Solution {
  slug: string;
  name: string;
  /** Short name for tiles and menus. */
  short: string;
  discipline: Discipline;
  /** One-line promise used on cards. */
  tagline: string;
  intro: string;
  steps: ProtocolStep[];
  related: string[];
  /** Index (1–6) of the tile illustration. */
  motif: number;
}

export const solutions: Solution[] = [...restorativeProtocols, ...aestheticProstheticProtocols, ...pulpRepairProtocols];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

/** Solutions whose protocol uses the product (as main product or alternative). */
export function solutionsUsing(productSlug: string): Solution[] {
  return solutions.filter((s) =>
    s.steps.some((st) => st.product === productSlug || st.alternatives?.includes(productSlug)),
  );
}
