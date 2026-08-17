import type {
  FeedbackVariant,
  RadiusToken,
  Scrim,
  ShadowToken,
  StatusEmphasis,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Drawer catalogue — the panel that slides in from an edge and leaves the page
 * behind it.
 *
 * A drawer is a modal that kept the context, so the decisions here are about how
 * much of that context survives: which edge it comes from, how much width it
 * takes, whether the page is dimmed, pushed or left alone, and whether the panel
 * is flush to the edge or floating clear of it.
 *
 * Like the modal catalogue, nothing here describes overlay mechanics — every
 * preview is drawn inside a bounded miniature viewport, so a drawer card cannot
 * take over the configurator.
 */

export const DRAWER_COMPONENT_ID = "drawer";

export type DrawerSide = "left" | "right" | "top" | "bottom";

/** How much of the viewport the panel claims along its own axis. */
export type DrawerSize = "narrow" | "medium" | "wide";

export type DrawerContent =
  /** Labelled field rows — the edit-in-place drawer. */
  | "form"
  /** A list of destinations — the off-canvas navigation drawer. */
  | "nav"
  /** A read-only summary of one record. */
  | "detail";

export type DrawerHeader = "none" | "plain" | "titled" | "tinted";

export type DrawerFooter = "none" | "right" | "split" | "full";

export interface DrawerSpec {
  tone: StatusTone;
  side: DrawerSide;
  size: DrawerSize;
  scrim: Scrim;
  content: DrawerContent;
  /** Surface treatment of the panel itself. */
  emphasis?: StatusEmphasis;
  header?: DrawerHeader;
  footer?: DrawerFooter;
  radius?: RadiusToken;
  shadow?: ShadowToken;
  /** Rules separating the header and footer from the body. */
  dividers?: boolean;
  close?: boolean;
  /** The drag handle a sheet is grabbed by. */
  grabber?: boolean;
  /** Floats clear of the viewport edges instead of sitting flush against them. */
  inset?: boolean;
  /** Shifts the page aside rather than covering it. */
  push?: boolean;
}

export const DRAWER_VARIANTS: FeedbackVariant<DrawerSpec>[] = [
  {
    id: "right-overlay",
    name: "Right Overlay",
    description:
      "Flush to the right edge, full height, over a dimmed page, with the record's fields and a pair of actions. The desktop default.",
    tags: ["default", "detail"],
    spec: {
      tone: "brand",
      side: "right",
      size: "medium",
      scrim: "dim",
      content: "detail",
      header: "titled",
      footer: "right",
      shadow: "raised",
      dividers: true,
      close: true,
    },
  },
  {
    id: "left-nav",
    name: "Left Navigation",
    description:
      "The off-canvas menu: a narrow panel of destinations from the left edge, no footer. What a hamburger button should open on a small screen.",
    tags: ["mobile", "navigation"],
    spec: {
      tone: "brand",
      side: "left",
      size: "narrow",
      scrim: "dim",
      content: "nav",
      header: "plain",
      footer: "none",
      shadow: "raised",
      close: true,
    },
  },
  {
    id: "right-inset",
    name: "Floating Inset",
    description:
      "The panel keeps a margin on every side and rounds all four corners, so it reads as a card that arrived rather than as part of the frame.",
    tags: ["floating", "soft"],
    spec: {
      tone: "brand",
      side: "right",
      size: "medium",
      scrim: "dim",
      content: "detail",
      header: "titled",
      footer: "right",
      radius: "rounded",
      shadow: "raised",
      inset: true,
      close: true,
    },
  },
  {
    id: "bottom-sheet",
    name: "Bottom Sheet",
    description:
      "Rises from the bottom with a grab handle and one full-width action. The reachable pattern, and the one that survives an on-screen keyboard.",
    tags: ["mobile", "sheet"],
    spec: {
      tone: "brand",
      side: "bottom",
      size: "medium",
      scrim: "dim",
      content: "form",
      header: "plain",
      footer: "full",
      radius: "rounded",
      shadow: "raised",
      grabber: true,
    },
  },
  {
    id: "top-sheet",
    name: "Top Sheet",
    description:
      "Drops from the top edge, below the app bar. Useful for filters and notifications, where the trigger is at the top and the panel should stay near it.",
    tags: ["filters", "near trigger"],
    spec: {
      tone: "brand",
      side: "top",
      size: "medium",
      scrim: "dim",
      content: "detail",
      header: "plain",
      footer: "right",
      radius: "rounded",
      shadow: "raised",
      dividers: true,
    },
  },
  {
    id: "push-content",
    name: "Push Content",
    description:
      "No backdrop: the page is shifted aside and stays live, so the drawer can be worked in alongside it. Costs a layout reflow every time it opens.",
    tags: ["no scrim", "side by side"],
    spec: {
      tone: "brand",
      side: "right",
      size: "medium",
      scrim: "none",
      content: "form",
      header: "titled",
      footer: "right",
      dividers: true,
      close: true,
      push: true,
    },
  },
  {
    id: "wide-form",
    name: "Wide Form",
    description:
      "Two thirds of the viewport behind a heavier wash, with a split footer. For editing that is really a page but should not lose its place.",
    tags: ["wide", "editing"],
    spec: {
      tone: "brand",
      side: "right",
      size: "wide",
      scrim: "dark",
      content: "form",
      header: "titled",
      footer: "split",
      shadow: "raised",
      dividers: true,
      close: true,
    },
  },
  {
    id: "flush-hairline",
    name: "Flush Hairline",
    description:
      "No wash and no shadow — the panel is separated from the page by one rule. Reads as a permanent region of the layout rather than as an overlay.",
    tags: ["quiet", "inspector"],
    spec: {
      tone: "brand",
      side: "right",
      size: "medium",
      scrim: "none",
      content: "detail",
      header: "plain",
      footer: "none",
      dividers: true,
    },
  },
  {
    id: "dark-panel",
    name: "Dark Panel",
    description:
      "The panel takes the palette's dark surface whatever the rest of the theme is, so it separates from the page by contrast rather than by shadow.",
    tags: ["inverted", "high contrast"],
    spec: {
      tone: "brand",
      side: "right",
      size: "medium",
      scrim: "dim",
      content: "detail",
      emphasis: "inverted",
      header: "titled",
      footer: "right",
      shadow: "raised",
      dividers: true,
      close: true,
    },
  },
  {
    id: "tinted-header",
    name: "Tinted Header",
    description:
      "A coloured band across the top of the panel carrying the record it belongs to. Keeps the context visible once the body starts scrolling.",
    tags: ["branded", "context"],
    spec: {
      tone: "brand",
      side: "right",
      size: "medium",
      scrim: "dim",
      content: "form",
      header: "tinted",
      footer: "right",
      shadow: "raised",
      close: true,
    },
  },
];
