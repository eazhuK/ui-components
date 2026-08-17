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
 * Textarea catalogue.
 *
 * Same nine surfaces as the text input, plus the things only a multi-line field
 * has to answer for: where the character count lives, whether the box carries a
 * formatting toolbar, and whether it grows as it is typed into.
 */

export const TEXTAREA_COMPONENT_ID = "textarea";

/** Structure attached to the box, above or below the text itself. */
export type TextareaPattern =
  | "plain"
  | "counter-footer"
  | "toolbar"
  | "footer-actions"
  | "autogrow";

export interface TextareaSpec {
  surface: FieldSurface;
  label: FieldLabel;
  pattern: TextareaPattern;
  radius?: RadiusToken;
  density?: DensityToken;
  state?: FieldState;
  helper?: FieldHelper;
  /** Draws the corner grip that says the box can be dragged taller. */
  resizable?: boolean;
}

export const TEXTAREA_VARIANTS: FormControlVariant<TextareaSpec>[] = [
  {
    id: "outlined-standard",
    name: "Outlined Standard",
    description:
      "Bordered box with a drag handle in the corner and a hint underneath. The default multi-line field.",
    tags: ["default", "resizable"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "plain",
      helper: "hint",
      resizable: true,
    },
  },
  {
    id: "filled-material",
    name: "Filled with Floating Label",
    description:
      "Tinted slab with the label shrunk inside it and a weighted baseline. Keeps the label attached as the text grows.",
    tags: ["material", "space saving"],
    spec: {
      surface: "filled",
      label: "floating",
      pattern: "plain",
      helper: "hint",
    },
  },
  {
    id: "underline-minimal",
    name: "Underline Only",
    description:
      "A rule under the block of text and nothing else. Very light, but the writing area is only implied.",
    tags: ["minimal", "editorial"],
    spec: {
      surface: "underline",
      label: "above",
      pattern: "plain",
      helper: "hint",
    },
  },
  {
    id: "soft-tinted",
    name: "Soft Tinted",
    description:
      "Borderless block on a wash of the primary colour. Reads as a note rather than as a form control.",
    tags: ["friendly", "borderless"],
    spec: { surface: "soft", label: "above", pattern: "plain", helper: "hint" },
  },
  {
    id: "counter-footer",
    name: "Counter Footer",
    description:
      "A ruled footer strip inside the box carrying the character count, so the limit stays visible while typing.",
    tags: ["limits", "feedback"],
    spec: { surface: "outline", label: "above", pattern: "counter-footer" },
  },
  {
    id: "toolbar",
    name: "Formatting Toolbar",
    description:
      "Rich-text controls in a strip fused to the top of the box. Right when the text will be rendered, overkill when it will not.",
    tags: ["rich text", "authoring"],
    spec: { surface: "outline", label: "above", pattern: "toolbar" },
  },
  {
    id: "inset-sunken",
    name: "Inset Sunken",
    description:
      "Recessed with an inner shadow, so the writing area reads as a well cut into the page.",
    tags: ["tactile", "skeuomorphic"],
    spec: { surface: "inset", label: "above", pattern: "plain", helper: "hint" },
  },
  {
    id: "autogrow",
    name: "Auto-grow Ghost",
    description:
      "No frame until it is focused, and the box grows line by line instead of scrolling. Best inside conversational UI.",
    tags: ["low chrome", "adaptive"],
    spec: {
      surface: "ghost",
      label: "above",
      pattern: "autogrow",
      state: "focused",
    },
  },
  {
    id: "inline-validation",
    name: "Inline Validation",
    description:
      "The over-limit state: error border, count shown in the error colour and the reason spelled out underneath.",
    tags: ["interaction", "validation"],
    spec: {
      surface: "outline",
      label: "above",
      pattern: "counter-footer",
      state: "error",
      helper: "error",
    },
  },
  {
    id: "footer-actions",
    name: "Composer with Actions",
    description:
      "Submit and cancel docked inside the box, so the whole comment is one object. The standard composer pattern.",
    tags: ["composer", "comments"],
    spec: { surface: "outline", label: "above", pattern: "footer-actions" },
  },
];
