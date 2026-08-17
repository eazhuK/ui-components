import type {
  DensityToken,
  FormControlVariant,
  RadiusToken,
} from "@/features/variants/data/formControls/types";

/**
 * Radio catalogue.
 *
 * Every entry offers the same three billing cycles with the same one selected.
 * What changes is how much room the choice is given: a marker beside a word at
 * one end, a full priced card at the other.
 */

export const RADIO_COMPONENT_ID = "radio";

/** How the selected option is marked. */
export type RadioMark =
  /** Hollow ring with a dot inside — the browser default. */
  | "dot"
  /** Ring filled with the primary colour, dot knocked out of it. */
  | "filled"
  /** A thick ring with no inner dot. */
  | "ring"
  /** A tick instead of a dot, borrowed from checkboxes. */
  | "check";

export type RadioPattern =
  /** Markers stacked down the page. */
  | "stack"
  /** Each option in its own bordered card. */
  | "card"
  /** Options joined into a single row of buttons. */
  | "segmented"
  /** Divided full-width rows with the marker on the right. */
  | "list-row"
  /** A grid of equal tiles. */
  | "tile"
  /** Options as pills. */
  | "chip"
  /** Rows carrying the supporting line, the selected one edged in colour. */
  | "description";

export interface RadioSpec {
  pattern: RadioPattern;
  mark: RadioMark;
  radius?: RadiusToken;
  density?: DensityToken;
  /** Shows each option's supporting line. */
  showHints?: boolean;
}

export const RADIO_VARIANTS: FormControlVariant<RadioSpec>[] = [
  {
    id: "classic-dot",
    name: "Classic Dot",
    description:
      "Hollow ring with a coloured dot in the selected option. What every user already knows a radio to look like.",
    tags: ["default", "familiar"],
    spec: { pattern: "stack", mark: "dot" },
  },
  {
    id: "filled-dot",
    name: "Filled Marker",
    description:
      "The selected ring fills with the primary colour and knocks the dot out of it. Reads more decisively at small sizes.",
    tags: ["high contrast", "legible"],
    spec: { pattern: "stack", mark: "filled" },
  },
  {
    id: "ring-only",
    name: "Ring Marker",
    description:
      "A thick coloured ring and no inner dot. Cleaner up close, but a slower read when the list is scanned quickly.",
    tags: ["minimal", "modern"],
    spec: { pattern: "stack", mark: "ring" },
  },
  {
    id: "check-marker",
    name: "Tick Marker",
    description:
      "A tick in place of the dot. Clear, though it costs the shape cue that separates a radio from a checkbox.",
    tags: ["explicit", "confirmation"],
    spec: { pattern: "stack", mark: "check" },
  },
  {
    id: "card-options",
    name: "Option Cards",
    description:
      "Each choice in its own bordered card, the selected one outlined in the primary colour. Generous on touch.",
    tags: ["touch", "prominent"],
    spec: { pattern: "card", mark: "dot" },
  },
  {
    id: "segmented",
    name: "Segmented Control",
    description:
      "The three options joined into one row. Fastest to compare, but it only holds a handful of short labels.",
    tags: ["compact", "few options"],
    spec: { pattern: "segmented", mark: "dot", density: "compact" },
  },
  {
    id: "list-row",
    name: "Divided Rows",
    description:
      "Full-width rows with the marker on the right edge. The settings-screen arrangement, calm in a long list.",
    tags: ["settings", "long lists"],
    spec: { pattern: "list-row", mark: "dot", density: "compact" },
  },
  {
    id: "tile-grid",
    name: "Tile Grid",
    description:
      "Equal tiles side by side with the price under the label. Good when the options are being compared, not just picked.",
    tags: ["comparison", "pricing"],
    spec: { pattern: "tile", mark: "ring", showHints: true },
  },
  {
    id: "chip-row",
    name: "Chip Row",
    description:
      "Pills that fill in when chosen. Compact and unobtrusive — right for a filter bar, thin for a decision that costs money.",
    tags: ["filters", "compact"],
    spec: {
      pattern: "chip",
      mark: "dot",
      radius: "pill",
      density: "compact",
    },
  },
  {
    id: "description-cards",
    name: "Cards with Descriptions",
    description:
      "Rows carrying both the label and its supporting line, with a coloured edge on the selection. The most explicit option.",
    tags: ["explanatory", "high emphasis"],
    spec: { pattern: "description", mark: "filled", showHints: true },
  },
];
