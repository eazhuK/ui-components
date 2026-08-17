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
 * Select catalogue.
 *
 * Half the entries restyle the closed trigger — which is all a user sees most of
 * the time — and half replace the dropdown outright with a pattern that keeps
 * the options on screen.
 */

export const SELECT_COMPONENT_ID = "select";

export type SelectPattern =
  /** Just the trigger, as it sits before anyone touches it. */
  | "closed"
  /** Trigger with its menu open, so the selected row and tick are visible. */
  | "open-menu"
  /** Options laid out as one row of joined buttons — no menu at all. */
  | "segmented"
  /** Type-to-filter trigger over a filtered list. */
  | "combobox"
  /** The options rendered inline as a permanent bordered list. */
  | "listbox";

export interface SelectSpec {
  surface: FieldSurface;
  label: FieldLabel;
  pattern: SelectPattern;
  radius?: RadiusToken;
  density?: DensityToken;
  state?: FieldState;
  helper?: FieldHelper;
  /** Shows a country-glyph slot before the value. */
  leadingIcon?: boolean;
}

export const SELECT_VARIANTS: FormControlVariant<SelectSpec>[] = [
  {
    id: "outlined-standard",
    name: "Outlined Standard",
    description:
      "Bordered trigger with a chevron on the right. Indistinguishable from a text input until it is opened, which is the point.",
    tags: ["default", "familiar"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "closed",
      helper: "hint",
    },
  },
  {
    id: "filled-material",
    name: "Filled with Floating Label",
    description:
      "Tinted slab with the label shrunk inside it. Matches a filled text input line for line in a mixed form.",
    tags: ["material", "space saving"],
    spec: {
      surface: "filled",
      label: "floating",
      pattern: "closed",
      helper: "hint",
    },
  },
  {
    id: "underline-minimal",
    name: "Underline Only",
    description:
      "Value and chevron over a single rule. Light enough to sit inline in a sentence or a toolbar.",
    tags: ["minimal", "inline"],
    spec: {
      surface: "underline",
      label: "above",
      pattern: "closed",
      helper: "hint",
    },
  },
  {
    id: "soft-tinted",
    name: "Soft Tinted",
    description:
      "Borderless trigger on a wash of the primary colour. Reads as a filter chip more than as a form field.",
    tags: ["friendly", "filters"],
    spec: { surface: "soft", label: "above", pattern: "closed", helper: "hint" },
  },
  {
    id: "floating-outline",
    name: "Notched Floating Label",
    description:
      "Outlined trigger with the label lifted into the border, shown focused. Keeps the label attached at every size.",
    tags: ["compact", "focus ring"],
    spec: {
      surface: "outline",
      label: "floating",
      pattern: "closed",
      state: "focused",
      helper: "hint",
    },
  },
  {
    id: "leading-icon",
    name: "Icon Prefixed",
    description:
      "A glyph slot before the value, for the flag, avatar or logo that usually accompanies this kind of choice.",
    tags: ["scannable", "iconography"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "closed",
      leadingIcon: true,
      helper: "hint",
    },
  },
  {
    id: "open-menu",
    name: "Open Menu",
    description:
      "The opened state: floating list, current choice ticked and highlighted. Shows how the menu reads over the page.",
    tags: ["interaction", "overlay"],
    spec: { surface: "outline", label: "above", pattern: "open-menu" },
  },
  {
    id: "segmented",
    name: "Segmented Control",
    description:
      "All options visible as one joined row. Fast and self-explanatory, but only viable up to about four choices.",
    tags: ["no overlay", "few options"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "segmented",
      density: "compact",
    },
  },
  {
    id: "combobox",
    name: "Searchable Combobox",
    description:
      "Type to filter, with matches narrowing as you go. The only pattern that survives a list of two hundred countries.",
    tags: ["long lists", "search"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "combobox",
      state: "focused",
    },
  },
  {
    id: "listbox",
    name: "Inline Listbox",
    description:
      "Options rendered permanently as a bordered list. Costs vertical space but removes a click and never hides a choice.",
    tags: ["always visible", "accessible"],
    spec: { surface: "outline", label: "above", pattern: "listbox" },
  },
];
