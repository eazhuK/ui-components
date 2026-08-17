import type {
  DensityToken,
  FieldLabel,
  FieldState,
  FieldSurface,
  FormControlVariant,
  RadiusToken,
} from "@/features/variants/data/formControls/types";

/**
 * Text input catalogue.
 *
 * The reference field: every other text-shaped control — textarea, select,
 * search, date, file — reuses the same nine surfaces and four label placements,
 * so a decision made here carries across the whole form.
 */

export const TEXT_INPUT_COMPONENT_ID = "text-input";

/** Adornments sitting inside the box, on one side of the value. */
export type FieldAffix =
  | "none"
  | "leading-mail"
  | "trailing-valid"
  | "trailing-alert";

/** Which line of supporting copy sits under the field, if any. */
export type FieldHelper = "none" | "hint" | "error";

export interface TextInputSpec {
  surface: FieldSurface;
  label: FieldLabel;
  radius?: RadiusToken;
  density?: DensityToken;
  state?: FieldState;
  affix?: FieldAffix;
  helper?: FieldHelper;
}

export const TEXT_INPUT_VARIANTS: FormControlVariant<TextInputSpec>[] = [
  {
    id: "outlined-standard",
    name: "Outlined Standard",
    description:
      "Label above a bordered box, hint underneath. The most predictable field there is, and the one to beat.",
    tags: ["default", "familiar"],
    spec: { surface: "outline", label: "above", helper: "hint" },
  },
  {
    id: "filled-material",
    name: "Filled with Floating Label",
    description:
      "Tinted slab with a weighted baseline and the label shrunk inside it. Compact, and the label never leaves the field.",
    tags: ["material", "space saving"],
    spec: { surface: "filled", label: "floating", helper: "hint" },
  },
  {
    id: "underline-minimal",
    name: "Underline Only",
    description:
      "A single rule under the value, no box at all. Very quiet in long forms, but weak as a drop target on touch.",
    tags: ["minimal", "editorial"],
    spec: { surface: "underline", label: "above", helper: "hint" },
  },
  {
    id: "soft-tinted",
    name: "Soft Tinted",
    description:
      "Borderless field on a wash of the primary colour. Friendly, and it keeps the form free of hard lines.",
    tags: ["friendly", "borderless"],
    spec: { surface: "soft", label: "above", helper: "hint" },
  },
  {
    id: "floating-outline",
    name: "Notched Floating Label",
    description:
      "Outlined box with the label lifted into a notch in the border, shown here in its focused state.",
    tags: ["compact", "focus ring"],
    spec: {
      surface: "outline",
      label: "floating",
      state: "focused",
      helper: "hint",
    },
  },
  {
    id: "inline-label",
    name: "Inline Label Row",
    description:
      "Label to the left of the field on one row. Scans quickly down a settings page, but needs wide columns.",
    tags: ["settings", "dense"],
    spec: { surface: "outline", label: "inline", density: "compact" },
  },
  {
    id: "leading-icon",
    name: "Leading Icon",
    description:
      "A glyph inside the box naming the field's type before the label is read. Useful in short, icon-led forms.",
    tags: ["scannable", "iconography"],
    spec: {
      surface: "outline",
      label: "above",
      affix: "leading-mail",
      helper: "hint",
    },
  },
  {
    id: "inset-sunken",
    name: "Inset Sunken",
    description:
      "Recessed with an inner shadow so the field reads as a well cut into the surface. Strong affordance, heavier look.",
    tags: ["tactile", "skeuomorphic"],
    spec: { surface: "inset", label: "above", helper: "hint" },
  },
  {
    id: "inline-validation",
    name: "Inline Validation",
    description:
      "The failed state: error colour on the border, a matching glyph in the field and the reason directly underneath.",
    tags: ["interaction", "validation"],
    spec: {
      surface: "outline",
      label: "above",
      state: "error",
      affix: "trailing-alert",
      helper: "error",
    },
  },
  {
    id: "ghost-inline-edit",
    name: "Ghost Inline Edit",
    description:
      "No frame until the value is hovered or focused, with a confirmation tick once it validates. Built for editing in place.",
    tags: ["inline edit", "low chrome"],
    spec: {
      surface: "ghost",
      label: "inline",
      affix: "trailing-valid",
      density: "compact",
    },
  },
];
