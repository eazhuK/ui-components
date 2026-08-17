import type {
  FeedbackVariant,
  RadiusToken,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Loading catalogue — what the interface shows while it has nothing to show.
 *
 * The entries split into two families, and choosing between them is the real
 * decision on this page: an *indicator* admits the wait (a spinner, a bar, a
 * ring) while a *placeholder* pretends it is nearly over (skeletons, shimmer,
 * pulsing blocks). Every preview is waiting for the same list of invoices.
 */

export const LOADING_COMPONENT_ID = "loading";

export type LoadingKind =
  /** A spinning arc. */
  | "spinner"
  /** Three pulsing dots. */
  | "dots"
  /** An indeterminate rail. */
  | "bar"
  /** A determinate arc with a percentage in the middle. */
  | "ring"
  /** Grey bars in the shape of the text that is coming. */
  | "skeleton-text"
  /** The same, in the shape of a card with an avatar. */
  | "skeleton-card"
  /** A sweep of light over the placeholder shapes. */
  | "shimmer"
  /** Blocks that pulse in place. */
  | "blocks";

export type LoadingContext =
  /** In the page, where the content will appear. */
  | "block"
  /** Inside a control that is busy. */
  | "inline"
  /** Over content that is already on screen. */
  | "overlay"
  /** Pinned along the top edge of the viewport. */
  | "top";

export interface LoadingSpec {
  kind: LoadingKind;
  tone: StatusTone;
  context: LoadingContext;
  /** A line naming what is being waited for. */
  label?: boolean;
  /** A second line setting expectations about the wait. */
  hint?: boolean;
  size?: "sm" | "md" | "lg";
  radius?: RadiusToken;
}

export const LOADING_VARIANTS: FeedbackVariant<LoadingSpec>[] = [
  {
    id: "spinner-label",
    name: "Centred Spinner",
    description:
      "A spinning arc with a line naming what is loading. Honest, cheap and the only option that works when the wait might be long.",
    tags: ["default", "explicit"],
    spec: {
      kind: "spinner",
      tone: "brand",
      context: "block",
      size: "md",
      label: true,
      hint: true,
    },
  },
  {
    id: "spinner-inline",
    name: "In-Control Spinner",
    description:
      "The spinner replaces the icon inside the control that was pressed, and the label changes tense. Keeps the wait where the click was.",
    tags: ["inline", "buttons"],
    spec: {
      kind: "spinner",
      tone: "brand",
      context: "inline",
      size: "sm",
      label: true,
    },
  },
  {
    id: "dot-pulse",
    name: "Three Dots",
    description:
      "Dots pulsing in sequence. Lighter than a spinner and it reads as ongoing rather than stuck, which suits short and frequent waits.",
    tags: ["light", "short waits"],
    spec: {
      kind: "dots",
      tone: "brand",
      context: "block",
      size: "md",
      label: true,
    },
  },
  {
    id: "top-bar",
    name: "Top Progress Bar",
    description:
      "A thin indeterminate rail pinned under the app bar. Takes no layout space at all, so the page stays usable while it loads.",
    tags: ["unobtrusive", "navigation"],
    spec: {
      kind: "bar",
      tone: "brand",
      context: "top",
    },
  },
  {
    id: "skeleton-text",
    name: "Skeleton Text",
    description:
      "Grey bars in the shape of the copy that is coming. Nothing jumps when the content lands, which is the whole argument for skeletons.",
    tags: ["placeholder", "no reflow"],
    spec: {
      kind: "skeleton-text",
      tone: "neutral",
      context: "block",
    },
  },
  {
    id: "skeleton-card",
    name: "Skeleton Card",
    description:
      "The same idea at the shape of a whole record — avatar, title, two lines. Only worth building where the layout is genuinely predictable.",
    tags: ["placeholder", "lists"],
    spec: {
      kind: "skeleton-card",
      tone: "neutral",
      context: "block",
      radius: "rounded",
    },
  },
  {
    id: "shimmer-sweep",
    name: "Shimmer",
    description:
      "A band of light moving across the placeholders. It looks alive rather than frozen, at the cost of an animation on every skeleton.",
    tags: ["animated", "polished"],
    spec: {
      kind: "shimmer",
      tone: "neutral",
      context: "block",
    },
  },
  {
    id: "overlay-dim",
    name: "Overlay on Content",
    description:
      "The existing content stays put behind a wash with a spinner over it. Right for refreshes, where the old data is still worth reading.",
    tags: ["refresh", "keeps context"],
    spec: {
      kind: "spinner",
      tone: "brand",
      context: "overlay",
      size: "md",
      label: true,
    },
  },
  {
    id: "progress-ring",
    name: "Determinate Ring",
    description:
      "An arc filling to a percentage, with the figure in the middle. The only entry here that promises an end, so it needs a real measurement.",
    tags: ["determinate", "measured"],
    spec: {
      kind: "ring",
      tone: "brand",
      context: "block",
      size: "md",
      label: true,
    },
  },
  {
    id: "pulsing-blocks",
    name: "Pulsing Blocks",
    description:
      "Plain blocks fading in and out where the content will be. The cheapest placeholder to build and the vaguest about what is coming.",
    tags: ["cheap", "generic"],
    spec: {
      kind: "blocks",
      tone: "neutral",
      context: "block",
      radius: "rounded",
    },
  },
];
