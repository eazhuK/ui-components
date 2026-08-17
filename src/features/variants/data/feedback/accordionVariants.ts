import type {
  AccentEdge,
  DensityToken,
  FeedbackVariant,
  RadiusToken,
  ShadowToken,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Accordion catalogue — content folded away until it is wanted.
 *
 * Every entry shows the same three questions with the same one open, so the
 * comparison is only about how obviously a row can be opened and how much
 * furniture that costs: a rule per item, a card per item, or nothing but a
 * chevron.
 */

export const ACCORDION_COMPONENT_ID = "accordion";

export type AccordionLayout =
  /** One box around the whole set, rules between items. */
  | "bordered"
  /** Each item its own card, with a gap between them. */
  | "separated"
  /** No box at all — rules and spacing only. */
  | "flush"
  /** Each header on a tinted slab. */
  | "filled";

export type AccordionIndicator = "chevron" | "plus-minus" | "caret" | "none";

export interface AccordionSpec {
  tone: StatusTone;
  layout: AccordionLayout;
  indicator: AccordionIndicator;
  /** Indicator before the question rather than after it. */
  indicatorLeading?: boolean;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Rules between items. */
  dividers?: boolean;
  /** Tints the header of the open item. */
  activeTint?: boolean;
  /** A coloured edge on the open item. */
  edge?: AccentEdge;
  /** A number before each question. */
  numbered?: boolean;
  /** A category label above the question. */
  hint?: boolean;
}

export const ACCORDION_VARIANTS: FeedbackVariant<AccordionSpec>[] = [
  {
    id: "bordered-chevron",
    name: "Bordered Chevron",
    description:
      "One box around the set, hairlines between the items and a chevron that turns. The version nobody has to be taught.",
    tags: ["default", "familiar"],
    spec: {
      tone: "brand",
      layout: "bordered",
      indicator: "chevron",
      dividers: true,
    },
  },
  {
    id: "separated-cards",
    name: "Separated Cards",
    description:
      "Each item its own rounded card with air between them. Every row is obviously independent, at the cost of a much taller list.",
    tags: ["cards", "airy"],
    spec: {
      tone: "brand",
      layout: "separated",
      indicator: "chevron",
      radius: "rounded",
      shadow: "soft",
    },
  },
  {
    id: "flush-divided",
    name: "Flush Rules",
    description:
      "No box, no card — just a rule under each question. The lightest treatment, and the one that disappears into a page of its own content.",
    tags: ["minimal", "quiet"],
    spec: {
      tone: "brand",
      layout: "flush",
      indicator: "chevron",
      dividers: true,
    },
  },
  {
    id: "plus-minus",
    name: "Plus and Minus",
    description:
      "A plus that becomes a minus. Says more plainly than a chevron that the row toggles, which helps where the set is read rather than browsed.",
    tags: ["explicit", "faq"],
    spec: {
      tone: "brand",
      layout: "bordered",
      indicator: "plus-minus",
      dividers: true,
    },
  },
  {
    id: "filled-header",
    name: "Filled Header",
    description:
      "Each question on a shaded slab, tinted in the accent when open. The strongest signal of which row you are in on a long page.",
    tags: ["high contrast", "long lists"],
    spec: {
      tone: "brand",
      layout: "filled",
      indicator: "chevron",
      radius: "rounded",
      activeTint: true,
    },
  },
  {
    id: "leading-caret",
    name: "Leading Caret",
    description:
      "A small caret before the question, disclosure-triangle style. Aligns every row on the marker rather than on the right-hand edge.",
    tags: ["disclosure", "compact"],
    spec: {
      tone: "brand",
      layout: "flush",
      indicator: "caret",
      indicatorLeading: true,
      dividers: true,
    },
  },
  {
    id: "numbered-faq",
    name: "Numbered FAQ",
    description:
      "Each item numbered on its own card. Turns a set of questions into an ordered document that can be referred to by number.",
    tags: ["numbered", "documentation"],
    spec: {
      tone: "brand",
      layout: "separated",
      indicator: "chevron",
      radius: "rounded",
      numbered: true,
    },
  },
  {
    id: "with-categories",
    name: "With Categories",
    description:
      "A small category label above each question. Worth the extra line only where the set covers genuinely different subjects.",
    tags: ["categorised", "scannable"],
    spec: {
      tone: "brand",
      layout: "bordered",
      indicator: "chevron",
      dividers: true,
      hint: true,
    },
  },
  {
    id: "accent-open",
    name: "Accent When Open",
    description:
      "A coloured edge appears beside the open item and nothing else changes. The quietest way to mark position in a long unstyled list.",
    tags: ["status edge", "subtle"],
    spec: {
      tone: "brand",
      layout: "flush",
      indicator: "chevron",
      edge: "left",
      dividers: true,
    },
  },
  {
    id: "compact-dense",
    name: "Compact Dense",
    description:
      "Tight rows and a small caret, built to fit a dozen items in the space the others use for four. Right for settings, wrong for marketing.",
    tags: ["dense", "settings"],
    spec: {
      tone: "brand",
      layout: "flush",
      indicator: "caret",
      density: "compact",
      dividers: true,
    },
  },
];
