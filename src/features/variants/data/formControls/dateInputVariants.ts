import type {
  DensityToken,
  FieldLabel,
  FieldState,
  FieldSurface,
  FormControlVariant,
  RadiusToken,
} from "@/features/variants/data/formControls/types";
import type { FieldHelper } from "@/features/variants/data/formControls/textInputVariants";

/**
 * Date input catalogue.
 *
 * The same invoice date in ten arrangements. The first four are the shared field
 * surfaces applied to a date; the rest change how the date is actually entered,
 * which is where most of the usability lives.
 */

export const DATE_INPUT_COMPONENT_ID = "date-input";

export type DatePattern =
  /** A single field the picker opens from. */
  | "field"
  /** Day, month and year as three joined segments. */
  | "segmented"
  /** Field with the month grid permanently open beneath it. */
  | "calendar"
  /** Two fields describing a start and an end. */
  | "range"
  /** A button carrying the date rather than a field holding it. */
  | "trigger-button"
  /** Common ranges offered as chips beside the field. */
  | "presets";

export interface DateInputSpec {
  surface: FieldSurface;
  label: FieldLabel;
  pattern: DatePattern;
  radius?: RadiusToken;
  density?: DensityToken;
  state?: FieldState;
  helper?: FieldHelper;
  iconSide?: "leading" | "trailing" | "none";
}

export const DATE_INPUT_VARIANTS: FormControlVariant<DateInputSpec>[] = [
  {
    id: "outlined-standard",
    name: "Outlined with Calendar Icon",
    description:
      "Bordered field with the calendar glyph on the trailing edge. Typed or picked, both work — the safe default.",
    tags: ["default", "familiar"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "field",
      iconSide: "trailing",
      helper: "hint",
    },
  },
  {
    id: "filled-material",
    name: "Filled with Floating Label",
    description:
      "Tinted slab with the label shrunk inside it, matching a filled text input elsewhere in the same form.",
    tags: ["material", "space saving"],
    spec: {
      surface: "filled",
      label: "floating",
      pattern: "field",
      iconSide: "trailing",
      helper: "hint",
    },
  },
  {
    id: "underline-minimal",
    name: "Underline Only",
    description:
      "Date and glyph over a single rule. Sits naturally inside a sentence or a filter bar, weak as a touch target.",
    tags: ["minimal", "inline"],
    spec: {
      surface: "underline",
      label: "above",
      pattern: "field",
      iconSide: "trailing",
      helper: "hint",
    },
  },
  {
    id: "soft-tinted",
    name: "Soft Tinted",
    description:
      "Borderless field on a wash of the primary colour with a leading glyph. Reads as a filter more than a form field.",
    tags: ["friendly", "filters"],
    spec: {
      surface: "soft",
      label: "above",
      pattern: "field",
      iconSide: "leading",
      helper: "hint",
    },
  },
  {
    id: "segmented-parts",
    name: "Segmented Parts",
    description:
      "Day, month and year as separate boxes. Removes every format ambiguity, at the cost of two extra tab stops.",
    tags: ["unambiguous", "keyboard"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "segmented",
      density: "compact",
    },
  },
  {
    id: "inline-calendar",
    name: "Inline Calendar",
    description:
      "The month grid open under the field, current date highlighted. No overlay to dismiss, but it is tall.",
    tags: ["interaction", "always visible"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "calendar",
      state: "focused",
      iconSide: "trailing",
    },
  },
  {
    id: "range",
    name: "Date Range",
    description:
      "Start and end joined by an arrow in one control, so the pair reads as a single period rather than two dates.",
    tags: ["reporting", "periods"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "range",
      iconSide: "leading",
    },
  },
  {
    id: "trigger-button",
    name: "Button Trigger",
    description:
      "A button carrying the current date and opening the picker. Compact in toolbars, but not typeable.",
    tags: ["toolbar", "compact"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "trigger-button",
      radius: "pill",
      iconSide: "leading",
    },
  },
  {
    id: "presets",
    name: "Preset Shortcuts",
    description:
      "Common choices as chips beside the field, so the usual answer is one click and the unusual one is still typeable.",
    tags: ["shortcuts", "analytics"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "presets",
      iconSide: "trailing",
    },
  },
  {
    id: "inline-validation",
    name: "Inline Validation",
    description:
      "The rejected state: error border, matching glyph and the rule that was broken written out underneath.",
    tags: ["interaction", "validation"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "field",
      state: "error",
      iconSide: "trailing",
      helper: "error",
    },
  },
];
