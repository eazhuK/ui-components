import type {
  DataDisplayVariant,
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/dataDisplay/types";

/**
 * Empty-state catalogue.
 *
 * Empty is not one state, it is five: nothing yet, nothing matching, nothing
 * loaded, nothing permitted, and nothing set up. They need different words and
 * different actions, and a product that ships one generic "No data" for all five
 * makes recoverable situations look like faults. So the variants here differ in
 * *which* emptiness they answer as much as in how they are framed.
 *
 * Each card names the case it is designed for, which is the choice being made:
 * pick the framing you want, and the same framing gets applied to every case.
 */

export const EMPTY_STATE_COMPONENT_ID = "empty-state";

export type EmptyFrame =
  /** Message straight on the page. */
  | "none"
  /** Inside a bordered panel, where the data would have been. */
  | "card"
  /** Dashed rule, which invites a drop or a create. */
  | "dashed"
  /** Soft tinted panel — warmer, and it carries a tone. */
  | "tinted";

export type EmptyGlyphStyle =
  | "none"
  /** The glyph on its own, at text scale. */
  | "plain"
  /** Inside a tinted circle. */
  | "circle"
  /** Inside a soft rounded tile. */
  | "tile"
  /** Oversized and low-contrast, standing in for an illustration. */
  | "illustration";

export type EmptyLayout =
  /** Glyph, title, body and actions stacked and centred. */
  | "stacked"
  /** One line inside a row or panel, for an empty table body. */
  | "inline"
  /** Title, body and a numbered list of next steps. */
  | "checklist"
  /** The message over a faded stub of the content that will appear. */
  | "ghosted";

export type EmptyActions =
  | "none"
  /** One filled button. */
  | "primary"
  /** A filled button and a quiet secondary. */
  | "both"
  /** A single text link — the lightest possible nudge. */
  | "link";

/** Which of the five emptiness cases the card is showing. */
export type EmptyCase =
  | "noData"
  | "noResults"
  | "error"
  | "locked"
  | "dropzone"
  | "onboarding";

export interface EmptyStateSpec {
  case: EmptyCase;
  frame: EmptyFrame;
  glyph?: EmptyGlyphStyle;
  layout?: EmptyLayout;
  actions?: EmptyActions;
  /** Left-aligned rather than centred, for panels and side rails. */
  align?: "center" | "start";
  /** Tints the glyph and frame with the case's own tone. */
  toned?: boolean;
  density?: DensityToken;
  radius?: RadiusToken;
  shadow?: ShadowToken;
}

export const EMPTY_STATE_VARIANTS: DataDisplayVariant<EmptyStateSpec>[] = [
  {
    id: "icon-centered",
    name: "Centred Icon",
    description:
      "Glyph in a tinted circle, title, one line of explanation, one action. The default: it fits any container and it always leaves the user something to do.",
    tags: ["default", "actionable"],
    spec: {
      case: "noData",
      frame: "card",
      glyph: "circle",
      layout: "stacked",
      actions: "primary",
    },
  },
  {
    id: "illustration-hero",
    name: "Illustrated",
    description:
      "A large low-contrast graphic above the message. Friendliest and the most expensive to maintain, since every empty state then needs artwork.",
    tags: ["warm", "needs artwork"],
    spec: {
      case: "noData",
      frame: "card",
      glyph: "illustration",
      layout: "stacked",
      actions: "both",
      density: "spacious",
    },
  },
  {
    id: "compact-inline",
    name: "Compact Inline",
    description:
      "A single centred line where the rows would have been. The right weight inside a table, a panel or a widget — anywhere a full message would shout.",
    tags: ["in table", "quiet"],
    spec: {
      case: "noData",
      frame: "card",
      glyph: "plain",
      layout: "inline",
      actions: "link",
    },
  },
  {
    id: "no-results-filters",
    name: "No Search Results",
    description:
      "Names the query that failed and offers to clear the filters. The single most valuable empty state to get right: nothing here looks like data loss.",
    tags: ["search", "recoverable"],
    spec: {
      case: "noResults",
      frame: "card",
      glyph: "circle",
      layout: "stacked",
      actions: "both",
    },
  },
  {
    id: "dashed-dropzone",
    name: "Dashed Drop Zone",
    description:
      "A dashed frame that reads as a target rather than a message. Only honest if the surface really does accept a drop — otherwise it is a lie in dashes.",
    tags: ["upload", "create"],
    spec: {
      case: "dropzone",
      frame: "dashed",
      glyph: "tile",
      layout: "stacked",
      actions: "primary",
    },
  },
  {
    id: "onboarding-checklist",
    name: "Onboarding Checklist",
    description:
      "Turns the empty screen into setup: the steps left, then the action. The best-value empty state in a new product, and it must disappear once done.",
    tags: ["first run", "teaching"],
    spec: {
      case: "onboarding",
      frame: "card",
      glyph: "none",
      layout: "checklist",
      actions: "primary",
      align: "start",
    },
  },
  {
    id: "error-retry",
    name: "Error and Retry",
    description:
      "Empty because something failed, toned to say so, with a retry. Separating this from “nothing yet” is what stops users deleting and re-entering work.",
    tags: ["failure", "toned"],
    spec: {
      case: "error",
      frame: "card",
      glyph: "circle",
      layout: "stacked",
      actions: "both",
      toned: true,
    },
  },
  {
    id: "tinted-panel",
    name: "Tinted Panel",
    description:
      "A soft filled panel with the message left-aligned beside its glyph. Sits well inside a card that already has a heading, and takes little height.",
    tags: ["panel", "left aligned"],
    spec: {
      case: "noData",
      frame: "tinted",
      glyph: "tile",
      layout: "stacked",
      actions: "link",
      align: "start",
      radius: "rounded",
    },
  },
  {
    id: "ghosted-preview",
    name: "Ghosted Preview",
    description:
      "The message floats over a faded stub of the rows that will appear. Shows the shape of what is coming, at the risk of being mistaken for loading.",
    tags: ["shows shape", "subtle"],
    spec: {
      case: "noData",
      frame: "card",
      glyph: "none",
      layout: "ghosted",
      actions: "primary",
    },
  },
  {
    id: "permission-locked",
    name: "Access Restricted",
    description:
      "Empty because the user may not see it, with a way to ask. Nothing about this state should imply the data is missing — only that it is not theirs.",
    tags: ["permissions", "honest"],
    spec: {
      case: "locked",
      frame: "card",
      glyph: "circle",
      layout: "stacked",
      actions: "both",
      toned: true,
    },
  },
];
