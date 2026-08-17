import type {
  DensityToken,
  FeedbackVariant,
  RadiusToken,
  ShadowToken,
  StatusEmphasis,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Tooltip catalogue — the label that explains a control without taking any
 * space until it is asked for.
 *
 * Every preview shows the tip attached to the same trigger, because a tooltip
 * detached from its control says nothing about the decision: the gap, the arrow
 * and the side it opens on are most of what is being chosen here.
 */

export const TOOLTIP_COMPONENT_ID = "tooltip";

export type TooltipPlacement = "top" | "right" | "bottom" | "left";

export interface TooltipSpec {
  tone: StatusTone;
  emphasis: StatusEmphasis;
  placement: TooltipPlacement;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** A pointer joining the tip to its trigger. */
  arrow?: boolean;
  /** A bolded first line above the explanation. */
  title?: boolean;
  /** Allowed to wrap over several lines rather than staying on one. */
  wide?: boolean;
  /** A keyboard hint on the trailing edge. */
  shortcut?: boolean;
  /** A status glyph before the text. */
  icon?: boolean;
}

export const TOOLTIP_VARIANTS: FeedbackVariant<TooltipSpec>[] = [
  {
    id: "dark-arrow",
    name: "Dark with Arrow",
    description:
      "A dark capsule above the control with a pointer at it. Reads on any background because it never borrows the page's own colours.",
    tags: ["default", "familiar"],
    spec: {
      tone: "neutral",
      emphasis: "inverted",
      placement: "top",
      density: "compact",
      arrow: true,
    },
  },
  {
    id: "dark-offset",
    name: "Dark, No Arrow",
    description:
      "The same dark tip with the pointer dropped and the gap doing the work. Easier to position reliably and one less shape to maintain.",
    tags: ["simple", "no arrow"],
    spec: {
      tone: "neutral",
      emphasis: "inverted",
      placement: "top",
      radius: "rounded",
      density: "compact",
    },
  },
  {
    id: "surface-bordered",
    name: "Light Bordered",
    description:
      "The card surface with a hairline and a shadow, so the tip belongs to the same material as the rest of the interface.",
    tags: ["light", "matches ui"],
    spec: {
      tone: "neutral",
      emphasis: "surface",
      placement: "top",
      shadow: "raised",
      arrow: true,
    },
  },
  {
    id: "rich-title",
    name: "Rich Tip",
    description:
      "A bolded first line over a sentence of explanation. Crosses from label into help text — worth it only where the term is genuinely unclear.",
    tags: ["help", "two line"],
    spec: {
      tone: "neutral",
      emphasis: "inverted",
      placement: "top",
      radius: "rounded",
      arrow: true,
      title: true,
      wide: true,
    },
  },
  {
    id: "with-shortcut",
    name: "With Shortcut",
    description:
      "Label on the left, keyboard hint on the right. The standard for toolbar buttons, and it teaches the shortcut without a separate lesson.",
    tags: ["keyboard", "toolbar"],
    spec: {
      tone: "neutral",
      emphasis: "inverted",
      placement: "top",
      radius: "rounded",
      density: "compact",
      arrow: true,
      shortcut: true,
    },
  },
  {
    id: "brand-filled",
    name: "Brand Filled",
    description:
      "Filled with the primary colour. Distinctive, and it makes the tip read as the product speaking rather than as the operating system.",
    tags: ["branded", "high contrast"],
    spec: {
      tone: "brand",
      emphasis: "solid",
      placement: "top",
      radius: "rounded",
      arrow: true,
    },
  },
  {
    id: "pill-compact",
    name: "Compact Pill",
    description:
      "Fully rounded and as small as the text allows. The lightest tip there is, which suits dense toolbars where every tip is one word.",
    tags: ["compact", "dense"],
    spec: {
      tone: "neutral",
      emphasis: "inverted",
      placement: "top",
      radius: "pill",
      density: "compact",
    },
  },
  {
    id: "side-right",
    name: "Side Placement",
    description:
      "Opens to the side instead of above. The right default for list rows and form fields, where a tip above would cover the previous line.",
    tags: ["side", "lists"],
    spec: {
      tone: "neutral",
      emphasis: "inverted",
      placement: "right",
      radius: "rounded",
      density: "compact",
      arrow: true,
    },
  },
  {
    id: "validation-error",
    name: "Validation Tip",
    description:
      "The error tone below the field, with a status glyph. Useful for inline validation, but it must never be the only place the error appears.",
    tags: ["validation", "error"],
    spec: {
      tone: "error",
      emphasis: "solid",
      placement: "bottom",
      radius: "rounded",
      arrow: true,
      icon: true,
    },
  },
  {
    id: "wide-help",
    name: "Multi-line Help",
    description:
      "A wide light panel with a heading, a glyph and wrapped copy. At this size it is really a popover, and it should be dismissible rather than hover-only.",
    tags: ["popover", "wide"],
    spec: {
      tone: "info",
      emphasis: "surface",
      placement: "bottom",
      radius: "rounded",
      shadow: "raised",
      title: true,
      wide: true,
      icon: true,
    },
  },
];
