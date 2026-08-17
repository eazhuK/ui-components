import type {
  DensityToken,
  FormControlVariant,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";

/**
 * Button catalogue.
 *
 * Ten ways to draw the same primary action. Every entry says "Save changes";
 * what changes is emphasis, shape and — for the last four — the interaction the
 * button is built around.
 */

/** Component id this catalogue is stored under in `componentSelections`. */
export const BUTTON_COMPONENT_ID = "button";

/** How the button is coloured in. */
export type ButtonFill = "solid" | "soft" | "outline" | "ghost" | "gradient";

/**
 * What the button *is*, beyond its colour: a plain action, an action with a
 * glyph, an action with a menu attached, or an action mid-flight.
 */
export type ButtonPattern = "plain" | "icon" | "split" | "pending";

export interface ButtonSpec {
  fill: ButtonFill;
  pattern: ButtonPattern;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  uppercase?: boolean;
  /** Draws the border at 2px — the heavy, deliberately graphic treatment. */
  heavyBorder?: boolean;
}

export const BUTTON_VARIANTS: FormControlVariant<ButtonSpec>[] = [
  {
    id: "solid-primary",
    name: "Solid Primary",
    description:
      "Filled with the primary colour at the project's own radius and density. The safe default for the one action that matters on a form.",
    tags: ["default", "high emphasis"],
    spec: { fill: "solid", pattern: "plain" },
  },
  {
    id: "soft-tinted",
    name: "Soft Tinted",
    description:
      "A light wash of the primary colour with primary text. Present without shouting — good when several actions sit together.",
    tags: ["medium emphasis", "calm"],
    spec: { fill: "soft", pattern: "plain" },
  },
  {
    id: "outlined",
    name: "Outlined",
    description:
      "Border and label only. Reads as secondary next to a filled button and stays legible on tinted backgrounds.",
    tags: ["secondary", "versatile"],
    spec: { fill: "outline", pattern: "plain" },
  },
  {
    id: "ghost-quiet",
    name: "Ghost",
    description:
      "No fill and no border until it is hovered. For tertiary actions such as Cancel, where a box would add noise.",
    tags: ["low emphasis", "minimal"],
    spec: { fill: "ghost", pattern: "plain" },
  },
  {
    id: "elevated",
    name: "Elevated",
    description:
      "Solid fill lifted off the surface by a soft drop shadow, so it reads as physically pressable.",
    tags: ["tactile", "prominent"],
    spec: { fill: "solid", pattern: "plain", shadow: "raised" },
  },
  {
    id: "gradient-brand",
    name: "Gradient",
    description:
      "Primary blended into the accent colour with a matching glow. Expressive — best on marketing surfaces and onboarding.",
    tags: ["expressive", "marketing"],
    spec: { fill: "gradient", pattern: "plain", shadow: "glow" },
  },
  {
    id: "pill-icon",
    name: "Pill with Icon",
    description:
      "Fully rounded with a leading glyph that names the action type before the label is read. Friendly, consumer-facing tone.",
    tags: ["friendly", "scannable"],
    spec: { fill: "solid", pattern: "icon", radius: "pill", density: "spacious" },
  },
  {
    id: "split-action",
    name: "Split Action",
    description:
      "Primary action with an attached menu for its variations — Save and close, Save as draft. One click for the common case.",
    tags: ["power user", "menu"],
    spec: { fill: "solid", pattern: "split" },
  },
  {
    id: "pending-state",
    name: "Pending State",
    description:
      "The submitted state: spinner in place of the glyph, label switched to progress, button locked until the request settles.",
    tags: ["interaction", "async"],
    spec: { fill: "solid", pattern: "pending" },
  },
  {
    id: "offset-shadow",
    name: "Offset Shadow",
    description:
      "Square corners, a two-pixel outline and a hard un-blurred shadow. Graphic and confident — suits bold, editorial brands.",
    tags: ["bold", "editorial"],
    spec: {
      fill: "solid",
      pattern: "plain",
      radius: "square",
      shadow: "offset",
      uppercase: true,
      heavyBorder: true,
    },
  },
];
