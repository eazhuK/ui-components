import type {
  ActiveTreatment,
  DensityToken,
  NavEdge,
  NavigationVariant,
  NavTone,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/navigation/types";

/**
 * Sidebar catalogue.
 *
 * A sidebar is the only navigation that is on screen the entire session, so the
 * entries here are really answers to two questions: how much room the navigation
 * is allowed to take, and how much of the hierarchy it shows at once — from a
 * bare icon rail to a rail with the current section expanded beside it.
 */

export const SIDEBAR_COMPONENT_ID = "sidebar";

export type SidebarPattern =
  /** One flat list of destinations. */
  | "list"
  /** Destinations under labelled section headings. */
  | "grouped"
  /** Icons only, no labels. */
  | "rail"
  /** Icon rail plus a panel showing the current section's children. */
  | "rail-panel"
  /** A parent expanded to show its children, indented under a connector. */
  | "tree"
  /** List plus an account block pinned to the bottom. */
  | "account";

export interface SidebarSpec {
  pattern: SidebarPattern;
  tone: NavTone;
  edge: NavEdge;
  active: ActiveTreatment;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Icons beside each label. */
  icons?: boolean;
  /** Draws the sidebar as a detached card inset from the page. */
  floating?: boolean;
  /** Hairlines between rows. */
  rowRules?: boolean;
  /** Count badges at the trailing edge of a row. */
  counts?: boolean;
}

export const SIDEBAR_VARIANTS: NavigationVariant<SidebarSpec>[] = [
  {
    id: "flat-edge-bar",
    name: "Flat List, Edge Bar",
    description:
      "A single list against a ruled panel, current page marked by a bar on the leading edge. The quietest sidebar that still answers where you are.",
    tags: ["default", "calm"],
    spec: {
      pattern: "list",
      tone: "surface",
      edge: "side",
      active: "edge-bar",
      icons: true,
    },
  },
  {
    id: "grouped-sections",
    name: "Grouped Sections",
    description:
      "Destinations filed under section headings with a tinted current row. Scales to a long list without becoming a wall of links.",
    tags: ["scales", "structured"],
    spec: {
      pattern: "grouped",
      tone: "surface",
      edge: "side",
      active: "soft",
      icons: true,
    },
  },
  {
    id: "icon-rail",
    name: "Icon Rail",
    description:
      "Icons only, no labels, in the narrowest column that still works. Buys the content real width and costs new users their bearings.",
    tags: ["space saving", "learned"],
    spec: {
      pattern: "rail",
      tone: "surface",
      edge: "side",
      active: "solid",
      icons: true,
    },
  },
  {
    id: "rail-with-panel",
    name: "Rail With Panel",
    description:
      "An icon rail for the top level and a panel beside it for the section you are in. Two levels visible at once, at the cost of real width.",
    tags: ["deep IA", "two level"],
    spec: {
      pattern: "rail-panel",
      tone: "surface",
      edge: "side",
      active: "solid",
      icons: true,
    },
  },
  {
    id: "inset-pills",
    name: "Inset Pills",
    description:
      "A detached panel with rounded rows and generous spacing, the current page a filled pill. Roomy and modern; it fits fewer items.",
    tags: ["spacious", "elevated"],
    spec: {
      pattern: "list",
      tone: "surface",
      edge: "all",
      active: "pill",
      radius: "pill",
      density: "spacious",
      shadow: "raised",
      floating: true,
      icons: true,
    },
  },
  {
    id: "dark-panel",
    name: "Dark Panel",
    description:
      "The navigation takes the dark surface role whatever the rest of the theme does, so the content area keeps all of the palette's brightness.",
    tags: ["dark", "focus"],
    spec: {
      pattern: "grouped",
      tone: "inverted",
      edge: "none",
      active: "soft",
      icons: true,
    },
  },
  {
    id: "collapsible-tree",
    name: "Collapsible Tree",
    description:
      "The current parent expanded to its children, indented against a connector line. The only entry that shows a third level in place.",
    tags: ["hierarchy", "disclosure"],
    spec: {
      pattern: "tree",
      tone: "surface",
      edge: "side",
      active: "soft",
      icons: true,
    },
  },
  {
    id: "count-rows",
    name: "Counted Rows",
    description:
      "Full-width ruled rows carrying a count at the trailing edge, current page marked by weight alone. Navigation and status in one column.",
    tags: ["data heavy", "status"],
    spec: {
      pattern: "list",
      tone: "surface",
      edge: "side",
      active: "weight",
      radius: "square",
      rowRules: true,
      counts: true,
      icons: true,
    },
  },
  {
    id: "account-footer",
    name: "Account Footer",
    description:
      "Navigation at the top, the signed-in account pinned to the bottom behind a rule. Puts the account switch where people look for it.",
    tags: ["account", "anchored"],
    spec: {
      pattern: "account",
      tone: "surface",
      edge: "side",
      active: "soft",
      icons: true,
    },
  },
  {
    id: "text-only",
    name: "Text Only",
    description:
      "No icons and no fills — a compact column of words with a small marker beside the current one. Suits products whose sections resist iconography.",
    tags: ["minimal", "compact"],
    spec: {
      pattern: "list",
      tone: "canvas",
      edge: "side",
      active: "dot",
      density: "compact",
      icons: false,
    },
  },
];
