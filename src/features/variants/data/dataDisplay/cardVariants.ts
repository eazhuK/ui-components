import type {
  DataDisplayVariant,
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/dataDisplay/types";

/**
 * Card catalogue.
 *
 * Cards are the most repeated container in any product, so the question every
 * variant here answers is what happens when twenty of them sit on one screen:
 * a shadow that looks refined alone becomes noise in a grid, and a frame that
 * looks plain alone is what actually survives.
 *
 * All ten hold the same record — one invoice — so the difference between them is
 * only ever the framing, the media and how much of the record they choose to
 * show.
 */

export const CARD_COMPONENT_ID = "card";

export type CardFrame =
  /** Hairline border, no elevation: the calmest option in a dense grid. */
  | "outline"
  /** Shadow instead of a border, so the card floats off the canvas. */
  | "elevated"
  /** Tinted fill with no border — grouping by colour rather than by line. */
  | "filled"
  /** No frame at all: spacing alone does the grouping. */
  | "ghost"
  /** Dashed rule, which reads as a placeholder or a drop target. */
  | "dashed";

export type CardMedia =
  | "none"
  /** Full-bleed band above the content. */
  | "top"
  /** Thumbnail beside the content, for vertical lists of cards. */
  | "side"
  /** Content sits on top of the image, which costs contrast control. */
  | "overlay";

export type CardHeader =
  | "none"
  /** Title block with no separation from the body. */
  | "plain"
  /** Shaded strip and a rule, so the title owns its own band. */
  | "tinted";

export type CardFooter =
  | "none"
  /** A ruled bar of actions at the bottom edge. */
  | "actions"
  /** A quiet line of metadata — last updated, owner, count. */
  | "meta";

export interface CardSpec {
  frame: CardFrame;
  media?: CardMedia;
  header?: CardHeader;
  footer?: CardFooter;
  /** A tone-coloured rule along the leading edge, carrying status. */
  accentEdge?: boolean;
  /** Status badge in the top corner. */
  badge?: boolean;
  /** The record's figure, shown large. */
  amount?: boolean;
  /** Small tracked label above the title. */
  eyebrow?: boolean;
  /** The descriptive paragraph. Off for cards that are only a summary. */
  body?: boolean;
  /** Owner avatar and name. */
  owner?: boolean;
  /**
   * Marks the card as a control rather than a container: it gains a lift and an
   * accent rule, which is the promise that the whole surface is clickable.
   */
  interactive?: boolean;
  density?: DensityToken;
  radius?: RadiusToken;
  shadow?: ShadowToken;
}

export const CARD_VARIANTS: DataDisplayVariant<CardSpec>[] = [
  {
    id: "outlined",
    name: "Outlined",
    description:
      "A hairline border and nothing else. Stays quiet at any quantity, prints well, and never fights the content — the safe default for dashboards and lists.",
    tags: ["default", "calm"],
    spec: {
      frame: "outline",
      header: "plain",
      body: true,
      badge: true,
      eyebrow: true,
      footer: "meta",
    },
  },
  {
    id: "elevated",
    name: "Elevated and Clickable",
    description:
      "Shadow instead of a border, lifting on interaction to promise the whole card is a link. Reads as premium in small numbers and as clutter in a grid of twenty.",
    tags: ["floating", "interactive"],
    spec: {
      frame: "elevated",
      header: "plain",
      body: true,
      badge: true,
      eyebrow: true,
      footer: "meta",
      interactive: true,
      shadow: "raised",
    },
  },
  {
    id: "filled-soft",
    name: "Soft Filled",
    description:
      "A tinted panel with no rule. Groups content by colour, which works beautifully on a plain canvas and disappears the moment the page has its own tint.",
    tags: ["friendly", "borderless"],
    spec: {
      frame: "filled",
      header: "plain",
      body: true,
      badge: true,
      radius: "rounded",
      footer: "meta",
    },
  },
  {
    id: "media-top",
    name: "Media Top",
    description:
      "A full-bleed band above the content. The most conventional visual card, and the one that needs a real image strategy — placeholder art shows immediately.",
    tags: ["visual", "marketing"],
    spec: {
      frame: "outline",
      media: "top",
      header: "plain",
      body: true,
      badge: true,
      footer: "meta",
    },
  },
  {
    id: "media-overlay",
    name: "Overlay Media",
    description:
      "Text set over the image behind a scrim. Striking, and the riskiest option here: legibility depends on artwork nobody has uploaded yet.",
    tags: ["editorial", "risky"],
    spec: {
      frame: "elevated",
      media: "overlay",
      badge: true,
      eyebrow: true,
      radius: "rounded",
      shadow: "raised",
    },
  },
  {
    id: "horizontal",
    name: "Horizontal",
    description:
      "Thumbnail beside the text rather than above it. Efficient in a single-column list, and it survives long titles far better than the vertical layouts.",
    tags: ["compact", "lists"],
    spec: {
      frame: "outline",
      media: "side",
      body: true,
      amount: true,
      badge: true,
    },
  },
  {
    id: "header-divided",
    name: "Divided Header",
    description:
      "A shaded title strip separated by a rule. Structure you can see, which pays off when cards carry tables, forms or anything with its own headings.",
    tags: ["structured", "panels"],
    spec: {
      frame: "outline",
      header: "tinted",
      body: true,
      badge: true,
      footer: "meta",
    },
  },
  {
    id: "footer-actions",
    name: "Action Footer",
    description:
      "Controls collected in a ruled bar at the bottom edge. Predictable placement for the whole product, at the cost of vertical space on every single card.",
    tags: ["actions", "consistent"],
    spec: {
      frame: "outline",
      header: "plain",
      body: true,
      badge: true,
      footer: "actions",
    },
  },
  {
    id: "accent-edge",
    name: "Accent Edge",
    description:
      "A tone-coloured rule down the leading edge carrying status or category. Cheap, scannable in a stack, and it needs a defined tone for every state.",
    tags: ["status", "scannable"],
    spec: {
      frame: "outline",
      header: "plain",
      accentEdge: true,
      body: true,
      amount: true,
      footer: "meta",
    },
  },
  {
    id: "compact-summary",
    name: "Compact Summary",
    description:
      "Tight padding, no description, the figure doing the talking. Made for grids where the card is a summary and the detail lives one click away.",
    tags: ["dense", "data heavy"],
    spec: {
      frame: "outline",
      density: "compact",
      amount: true,
      badge: true,
      eyebrow: true,
      owner: true,
      radius: "subtle",
    },
  },
];
