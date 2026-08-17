import type {
  DataDisplayVariant,
  RadiusToken,
} from "@/features/variants/data/dataDisplay/types";

/**
 * Badge catalogue.
 *
 * A badge is the smallest carrier of meaning in the product, and it is almost
 * never used alone — the same style has to hold "Paid", "Pending", "Overdue" and
 * "Draft" side by side. Every card here therefore shows the whole status set
 * rather than one happy-path green pill, because a fill that works for success
 * and fails for warning is a rejected option, not a partial one.
 *
 * `BadgeSpec` lives here but is shared: the table, list and card previews draw
 * their status cells with the same renderer, so a badge decision made on this
 * page is visibly the badge that appears everywhere else.
 */

export const BADGE_COMPONENT_ID = "badge";

export type BadgeFill =
  /** Tint of the tone, tone-coloured text: the quiet default. */
  | "soft"
  /** Saturated tone with legible text on top. */
  | "solid"
  /** Tone-coloured rule and text, no fill. */
  | "outline"
  /** No fill and no rule — the tone is carried by text and marker alone. */
  | "ghost";

export type BadgeShape = "pill" | "rounded" | "square";

/** Text size, independent of shape so a micro square tag is expressible. */
export type BadgeSize = "micro" | "small" | "regular";

/** The marker before the label, if any. */
export type BadgeMarker = "none" | "dot" | "icon";

/** Which sample set the preview draws — the tones, a count, or filter chips. */
export type BadgeContent = "statuses" | "count" | "chips";

export interface BadgeSpec {
  fill: BadgeFill;
  shape: BadgeShape;
  size?: BadgeSize;
  marker?: BadgeMarker;
  /** Uppercase with letter-spacing — reads as a system label, not a word. */
  uppercase?: boolean;
  /** A rule in the tone colour along the leading edge. */
  bar?: boolean;
  /** Trailing dismiss control, which is what makes a badge a filter chip. */
  removable?: boolean;
  content?: BadgeContent;
  radius?: RadiusToken;
}

export const BADGE_VARIANTS: DataDisplayVariant<BadgeSpec>[] = [
  {
    id: "soft-pill",
    name: "Soft Pill",
    description:
      "A tint of the tone with tone-coloured text. Legible on every palette and calm enough to repeat down a whole column of rows.",
    tags: ["default", "calm"],
    spec: { fill: "soft", shape: "pill", size: "small" },
  },
  {
    id: "solid-pill",
    name: "Solid Fill",
    description:
      "Saturated tone, text flipped to whatever stays legible on it. The loudest option — good for one status per screen, tiring in a table.",
    tags: ["high contrast", "emphatic"],
    spec: { fill: "solid", shape: "pill", size: "small" },
  },
  {
    id: "outline-pill",
    name: "Outlined",
    description:
      "Tone-coloured rule and label with no fill, so the badge never competes with the row it sits in. Weakest at small sizes on dark palettes.",
    tags: ["light", "unobtrusive"],
    spec: { fill: "outline", shape: "pill", size: "small" },
  },
  {
    id: "dot-pill",
    name: "Dot and Label",
    description:
      "A neutral pill with the tone carried by a dot. The one treatment that still reads when colour is unavailable, because the label does the work.",
    tags: ["accessible", "colour-safe"],
    spec: { fill: "soft", shape: "pill", size: "small", marker: "dot" },
  },
  {
    id: "dot-text",
    name: "Dot and Text Only",
    description:
      "No box at all: a tone dot beside plain text. The quietest status there is, and the right answer inside dense tables.",
    tags: ["minimal", "dense tables"],
    spec: { fill: "ghost", shape: "pill", size: "small", marker: "dot" },
  },
  {
    id: "square-tag",
    name: "Square Tag",
    description:
      "Squared corners and a tone bar on the leading edge. Reads as a technical label — build status, environment, version — rather than as a state.",
    tags: ["technical", "tag"],
    spec: {
      fill: "soft",
      shape: "square",
      size: "small",
      bar: true,
      radius: "subtle",
    },
  },
  {
    id: "micro-uppercase",
    name: "Micro Uppercase",
    description:
      "Tiny tracked capitals in a tight box. Fits anywhere, including inside a cell beside a value, at the cost of being harder to read at a glance.",
    tags: ["compact", "system label"],
    spec: {
      fill: "soft",
      shape: "rounded",
      size: "micro",
      uppercase: true,
      radius: "subtle",
    },
  },
  {
    id: "icon-leading",
    name: "Icon and Label",
    description:
      "A glyph per tone — tick, clock, alert — so the meaning survives greyscale and colour blindness. Costs an icon set and vertical rhythm.",
    tags: ["explicit", "colour-safe"],
    spec: { fill: "soft", shape: "rounded", size: "small", marker: "icon" },
  },
  {
    id: "count-pill",
    name: "Count Pill",
    description:
      "The numeric case: a solid counter beside its label, for unread, unpaid or failed totals. Sized to hold three digits without changing the row.",
    tags: ["counts", "notifications"],
    spec: { fill: "solid", shape: "pill", size: "small", content: "count" },
  },
  {
    id: "removable-chip",
    name: "Removable Chip",
    description:
      "An outlined chip with a dismiss control — the shape applied filters take. Interactive, so it needs a larger hit area than a status badge.",
    tags: ["filters", "interactive"],
    spec: {
      fill: "outline",
      shape: "pill",
      size: "small",
      removable: true,
      content: "chips",
    },
  },
];
