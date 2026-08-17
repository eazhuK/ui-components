import type {
  DensityToken,
  FormControlVariant,
  RadiusToken,
} from "@/features/variants/data/formControls/types";

/**
 * Checkbox catalogue.
 *
 * The first five entries restyle the box itself; the last five change what the
 * hit target is — a card, a whole row, a chip — which matters far more on touch
 * than the tick mark does.
 */

export const CHECKBOX_COMPONENT_ID = "checkbox";

export type CheckboxShape = "square" | "rounded" | "circle";

/** How the box looks once it is ticked. */
export type CheckboxFill = "solid" | "outline" | "soft";

export type CheckboxPattern =
  /** Box beside a label, the classic arrangement. */
  | "standard"
  /** The whole bordered card is the target. */
  | "card"
  /** Divided rows with the box pushed to the right edge. */
  | "list-row"
  /** Options as pills that fill in when selected. */
  | "chip"
  /** A parent in the indeterminate state over its children. */
  | "group"
  /** Row background tints when the option is on. */
  | "tinted-row";

export interface CheckboxSpec {
  pattern: CheckboxPattern;
  shape: CheckboxShape;
  fill: CheckboxFill;
  radius?: RadiusToken;
  density?: DensityToken;
  /** Draws the box border at 2px. */
  heavy?: boolean;
  /** Shows the supporting line under the label. */
  helper?: boolean;
}

export const CHECKBOX_VARIANTS: FormControlVariant<CheckboxSpec>[] = [
  {
    id: "square-standard",
    name: "Square Standard",
    description:
      "A square box filled with the primary colour when ticked, label and hint to the right. The default everyone recognises.",
    tags: ["default", "familiar"],
    spec: { pattern: "standard", shape: "square", fill: "solid", helper: true },
  },
  {
    id: "rounded-soft",
    name: "Rounded Box",
    description:
      "The same control with softened corners, so it sits comfortably next to rounded buttons and inputs.",
    tags: ["soft", "consistent"],
    spec: { pattern: "standard", shape: "rounded", fill: "solid", helper: true },
  },
  {
    id: "circle-check",
    name: "Circular Tick",
    description:
      "A round target reading as a completion mark. Risky in a form — it is easily mistaken for a radio button.",
    tags: ["task list", "friendly"],
    spec: { pattern: "standard", shape: "circle", fill: "solid", helper: true },
  },
  {
    id: "outline-minimal",
    name: "Outlined Tick",
    description:
      "No fill: the tick itself carries the colour. Very light in dense lists, but a weaker signal at a glance.",
    tags: ["minimal", "low contrast"],
    spec: { pattern: "standard", shape: "rounded", fill: "outline", helper: true },
  },
  {
    id: "heavy-outline",
    name: "Heavy Outline",
    description:
      "Two-pixel border and a square corner. Deliberately graphic, and the most legible option at small sizes.",
    tags: ["bold", "accessible"],
    spec: {
      pattern: "standard",
      shape: "square",
      fill: "solid",
      heavy: true,
      helper: true,
    },
  },
  {
    id: "card-select",
    name: "Selectable Card",
    description:
      "The entire card is the hit target, with the tick as confirmation. Generous on touch and easy to scan.",
    tags: ["touch", "high emphasis"],
    spec: { pattern: "card", shape: "rounded", fill: "solid" },
  },
  {
    id: "list-row",
    name: "Divided List Rows",
    description:
      "Full-width rows with the box on the right edge. The settings-screen pattern — a long list stays readable.",
    tags: ["settings", "long lists"],
    spec: {
      pattern: "list-row",
      shape: "rounded",
      fill: "solid",
      density: "compact",
    },
  },
  {
    id: "chip",
    name: "Chip Multi-select",
    description:
      "Options as pills that fill in when chosen. Compact for many short options, poor for anything wordy.",
    tags: ["filters", "compact"],
    spec: {
      pattern: "chip",
      shape: "rounded",
      fill: "soft",
      radius: "pill",
      density: "compact",
    },
  },
  {
    id: "group-indeterminate",
    name: "Group with Indeterminate Parent",
    description:
      "A parent showing the partial state over its children. The only honest way to render a half-selected group.",
    tags: ["hierarchy", "bulk select"],
    spec: {
      pattern: "group",
      shape: "square",
      fill: "solid",
      density: "compact",
    },
  },
  {
    id: "tinted-row",
    name: "Tinted Selected Row",
    description:
      "The row itself washes with the primary colour when it is on, so selection is visible from across the page.",
    tags: ["high visibility", "bulk edit"],
    spec: {
      pattern: "tinted-row",
      shape: "rounded",
      fill: "solid",
      density: "compact",
    },
  },
];
