import type {
  AccentEdge,
  DensityToken,
  FeedbackVariant,
  RadiusToken,
  ShadowToken,
  StatusEmphasis,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Alert catalogue — the in-page message that stays until it is dealt with.
 *
 * Every entry carries the same warning about the same expiring card, so the
 * decision on this page is purely how loudly a status is allowed to speak: a
 * tint, a rule, a coloured edge, or the whole box filled. The tone is held at
 * `warning` throughout for the same reason — ten alerts in ten different
 * colours would compare colours, not treatments.
 */

export const ALERT_COMPONENT_ID = "alert";

export type AlertLayout =
  /** Icon, message and actions on one horizontal run. */
  | "row"
  /** Icon beside the message, actions on their own row beneath it. */
  | "panel"
  /** Everything centred in a column, icon on top. */
  | "stacked"
  /** A single edge-to-edge line: the page-wide system banner. */
  | "bar";

export interface AlertSpec {
  tone: StatusTone;
  emphasis: StatusEmphasis;
  layout: AlertLayout;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  edge?: AccentEdge;
  icon?: boolean;
  /** Draws the icon in a filled holder rather than bare. */
  badge?: boolean;
  /** Titled message, or body copy alone. */
  title?: boolean;
  actions?: "none" | "links" | "buttons";
  dismissible?: boolean;
  /** Drawn edge to edge with no corners, as a banner pinned to the page. */
  fullBleed?: boolean;
}

export const ALERT_VARIANTS: FeedbackVariant<AlertSpec>[] = [
  {
    id: "soft-banner",
    name: "Soft Banner",
    description:
      "A tint of the status colour behind an icon and a titled message. Loud enough to notice, quiet enough to sit above a form all day.",
    tags: ["default", "calm"],
    spec: {
      tone: "warning",
      emphasis: "soft",
      layout: "row",
      icon: true,
      title: true,
    },
  },
  {
    id: "left-accent",
    name: "Accent Edge",
    description:
      "The plain card with a thick coloured edge. Status comes from a 3px rule instead of a fill, so a stack of alerts never tints the page.",
    tags: ["subtle", "stackable"],
    spec: {
      tone: "warning",
      emphasis: "surface",
      layout: "row",
      edge: "left",
      icon: true,
      title: true,
      actions: "links",
    },
  },
  {
    id: "outlined",
    name: "Outlined",
    description:
      "A hairline in the status colour around an untinted box. The lightest treatment that still reads as a status rather than as a paragraph.",
    tags: ["light", "outlined"],
    spec: {
      tone: "warning",
      emphasis: "outline",
      layout: "row",
      icon: true,
      title: true,
    },
  },
  {
    id: "solid-fill",
    name: "Solid Fill",
    description:
      "The whole box in the status colour. Impossible to miss, and expensive: a page can hold one of these before they stop meaning anything.",
    tags: ["high contrast", "urgent"],
    spec: {
      tone: "warning",
      emphasis: "solid",
      layout: "row",
      icon: true,
      title: true,
      dismissible: true,
    },
  },
  {
    id: "icon-panel",
    name: "Icon Panel",
    description:
      "A filled circular icon beside the message, with the actions on their own row. The shape to choose when the alert asks the user to do something.",
    tags: ["actionable", "structured"],
    spec: {
      tone: "warning",
      emphasis: "surface",
      layout: "panel",
      shadow: "soft",
      icon: true,
      badge: true,
      title: true,
      actions: "buttons",
    },
  },
  {
    id: "centered-stacked",
    name: "Centred Notice",
    description:
      "Icon over a centred message with a coloured cap along the top. Reads as an announcement rather than as a field-level warning.",
    tags: ["announcement", "centred"],
    spec: {
      tone: "warning",
      emphasis: "surface",
      layout: "stacked",
      edge: "top",
      radius: "rounded",
      icon: true,
      badge: true,
      title: true,
      actions: "buttons",
    },
  },
  {
    id: "compact-inline",
    name: "Compact Inline",
    description:
      "One tinted line, no title, tight padding. Built to sit directly under the field it is about without pushing the form down a whole row.",
    tags: ["one line", "dense"],
    spec: {
      tone: "warning",
      emphasis: "soft",
      layout: "row",
      radius: "rounded",
      density: "compact",
      icon: true,
    },
  },
  {
    id: "elevated-dismissible",
    name: "Elevated Card",
    description:
      "A shadowed card with a close control. The alert floats off the page, which suits messages the user is expected to clear.",
    tags: ["dismissible", "floating"],
    spec: {
      tone: "warning",
      emphasis: "surface",
      layout: "row",
      shadow: "raised",
      icon: true,
      title: true,
      dismissible: true,
    },
  },
  {
    id: "system-bar",
    name: "System Bar",
    description:
      "Edge to edge, square corners, one line and a link. The account-level banner that belongs above the app chrome rather than inside a page.",
    tags: ["full width", "system"],
    spec: {
      tone: "warning",
      emphasis: "solid",
      layout: "bar",
      radius: "square",
      density: "compact",
      icon: true,
      actions: "links",
      dismissible: true,
      fullBleed: true,
    },
  },
  {
    id: "bare-text",
    name: "Bare Text",
    description:
      "No fill, no rule — a coloured icon and a titled message on the page itself. The quietest option, and the only one that adds no box.",
    tags: ["minimal", "no chrome"],
    spec: {
      tone: "warning",
      emphasis: "bare",
      layout: "row",
      icon: true,
      title: true,
    },
  },
];
