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
 * Navbar catalogue.
 *
 * The top bar is the one piece of navigation every visitor meets, so the entries
 * here differ in structure before decoration: where the wordmark sits, whether
 * the links are one row or two, whether they are always visible or behind a
 * menu, and what happens when a link owns a whole panel of its own.
 */

export const NAVBAR_COMPONENT_ID = "navbar";

export type NavbarPattern =
  /** Wordmark, links and one action on a single row. */
  | "inline"
  /** A thin utility strip above the main link row. */
  | "two-row"
  /** Wordmark in the middle, links split to either side. */
  | "centered"
  /** Links behind a menu button, shown open. */
  | "collapsed"
  /** Icon above label, which makes the bar taller. */
  | "stacked"
  /** A link that drops a grouped panel rather than navigating. */
  | "mega";

export interface NavbarSpec {
  pattern: NavbarPattern;
  tone: NavTone;
  edge: NavEdge;
  active: ActiveTreatment;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Draws the bar inset and detached from the top of the page. */
  floating?: boolean;
  /** Icons beside (or above) each link label. */
  icons?: boolean;
  /** Vertical rules between links. */
  dividers?: boolean;
  /** The single call-to-action at the trailing edge. */
  action?: boolean;
}

export const NAVBAR_VARIANTS: NavigationVariant<NavbarSpec>[] = [
  {
    id: "underline-bar",
    name: "Underline Bar",
    description:
      "Wordmark left, links inline, one action right, current page marked by a rule under its label. The bar most products end up with.",
    tags: ["default", "familiar"],
    spec: {
      pattern: "inline",
      tone: "surface",
      edge: "bottom",
      active: "underline",
      action: true,
    },
  },
  {
    id: "pill-links",
    name: "Pill Links",
    description:
      "The same row, but the current page is a filled pill instead of a rule. Louder, and it survives being placed on a busy background.",
    tags: ["high contrast", "product app"],
    spec: {
      pattern: "inline",
      tone: "surface",
      edge: "bottom",
      active: "pill",
      action: true,
    },
  },
  {
    id: "brand-solid",
    name: "Solid Brand Bar",
    description:
      "The whole bar takes the primary colour and the links invert onto it. Maximum brand presence, and it fixes the header's contrast for good.",
    tags: ["branded", "marketing"],
    spec: {
      pattern: "inline",
      tone: "brand",
      edge: "none",
      active: "soft",
      icons: false,
      action: true,
    },
  },
  {
    id: "dark-divided",
    name: "Dark Divided",
    description:
      "A dark bar with hairline rules between links, so the sections read as separate destinations rather than one run of words.",
    tags: ["dark", "structured"],
    spec: {
      pattern: "inline",
      tone: "inverted",
      edge: "none",
      active: "underline",
      dividers: true,
      action: true,
    },
  },
  {
    id: "two-row-utility",
    name: "Two-Row Utility",
    description:
      "A quiet utility strip above the main row. Room for support, status and locale links without crowding the primary navigation.",
    tags: ["dense", "enterprise"],
    spec: {
      pattern: "two-row",
      tone: "surface",
      edge: "bottom",
      active: "underline",
      action: true,
    },
  },
  {
    id: "centered-brand",
    name: "Centred Wordmark",
    description:
      "Wordmark in the middle with the links balanced either side, current page marked by weight alone. Symmetrical and unhurried.",
    tags: ["editorial", "minimal"],
    spec: {
      pattern: "centered",
      tone: "canvas",
      edge: "bottom",
      active: "weight",
    },
  },
  {
    id: "collapsed-menu",
    name: "Collapsed Menu",
    description:
      "Links live behind a menu button and open as a sheet under the bar. The mobile pattern, applied at every width.",
    tags: ["mobile first", "space saving"],
    spec: {
      pattern: "collapsed",
      tone: "surface",
      edge: "bottom",
      active: "soft",
      icons: true,
    },
  },
  {
    id: "icon-stacked",
    name: "Stacked Icons",
    description:
      "Icon above label with a bar across the top of the current item. A taller bar that behaves like a set of app-level tabs.",
    tags: ["icon led", "app shell"],
    spec: {
      pattern: "stacked",
      tone: "surface",
      edge: "bottom",
      active: "overline",
      icons: true,
    },
  },
  {
    id: "floating-island",
    name: "Floating Island",
    description:
      "A rounded bar inset from the page edges and lifted on a shadow, so the content scrolls behind it rather than under a fixed rule.",
    tags: ["modern", "elevated"],
    spec: {
      pattern: "inline",
      tone: "surface",
      edge: "all",
      active: "soft",
      radius: "pill",
      shadow: "raised",
      floating: true,
      action: true,
    },
  },
  {
    id: "mega-menu",
    name: "Mega Menu",
    description:
      "The current link owns a panel of grouped destinations instead of a single page. The only entry here that scales past a handful of sections.",
    tags: ["large IA", "disclosure"],
    spec: {
      pattern: "mega",
      tone: "surface",
      edge: "bottom",
      active: "underline",
      action: true,
    },
  },
];
