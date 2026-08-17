import type {
  ActiveTreatment,
  DensityToken,
  NavEdge,
  NavigationVariant,
  NavTone,
  RadiusToken,
} from "@/features/variants/data/navigation/types";

/**
 * Breadcrumb catalogue.
 *
 * A breadcrumb answers two questions — where am I, and how do I get back up —
 * and the entries here trade between them. The plain trails answer the first
 * best; the back link and the sibling switcher answer the second; the collapsed
 * trail is the only one that survives a genuinely deep hierarchy.
 */

export const BREADCRUMB_COMPONENT_ID = "breadcrumb";

export type BreadcrumbPattern =
  /** The full trail, ancestors then current page. */
  | "trail"
  /** Middle of the trail folded behind an overflow control. */
  | "collapsed"
  /** One step up, as a back link. */
  | "back"
  /** A small trail sitting above the page title. */
  | "title"
  /** The current crumb doubles as a switcher between its siblings. */
  | "switcher"
  /** Crumbs drawn as interlocking arrow segments. */
  | "ribbon";

export type CrumbSeparator = "chevron" | "slash" | "dot" | "none";

export interface BreadcrumbSpec {
  pattern: BreadcrumbPattern;
  separator: CrumbSeparator;
  /** How each ancestor crumb is drawn. */
  crumb: "text" | "pill";
  /** How the current page is marked. */
  active: ActiveTreatment;
  tone: NavTone;
  edge: NavEdge;
  radius?: RadiusToken;
  density?: DensityToken;
  /** A home glyph in place of the first crumb's label. */
  homeIcon?: boolean;
  /** Ancestors underlined, so they read unmistakably as links. */
  underlined?: boolean;
}

export const BREADCRUMB_VARIANTS: NavigationVariant<BreadcrumbSpec>[] = [
  {
    id: "chevron-trail",
    name: "Chevron Trail",
    description:
      "Ancestors in muted text, chevrons between them, current page in full weight. The default nobody has to learn.",
    tags: ["default", "familiar"],
    spec: {
      pattern: "trail",
      separator: "chevron",
      crumb: "text",
      active: "weight",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "slash-trail",
    name: "Slash Trail",
    description:
      "Slashes instead of chevrons, which reads as a path rather than a journey. Tighter, and at home in developer tooling.",
    tags: ["compact", "technical"],
    spec: {
      pattern: "trail",
      separator: "slash",
      crumb: "text",
      active: "weight",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "home-underlined",
    name: "Home Icon, Underlined",
    description:
      "The root becomes a home glyph and every ancestor is underlined. The most obviously clickable trail here, at the cost of visual noise.",
    tags: ["explicit", "affordance"],
    spec: {
      pattern: "trail",
      separator: "chevron",
      crumb: "text",
      active: "weight",
      tone: "transparent",
      edge: "none",
      homeIcon: true,
      underlined: true,
    },
  },
  {
    id: "pill-crumbs",
    name: "Pill Crumbs",
    description:
      "Each crumb is its own tinted pill, so no separator is needed. Larger tap targets, and it holds up on a busy toolbar.",
    tags: ["touch", "toolbar"],
    spec: {
      pattern: "trail",
      separator: "none",
      crumb: "pill",
      active: "pill",
      tone: "transparent",
      edge: "none",
      radius: "pill",
    },
  },
  {
    id: "arrow-ribbon",
    name: "Arrow Ribbon",
    description:
      "Interlocking arrow segments that push the eye forward. Suits a fixed pipeline; it fights back when the trail changes depth.",
    tags: ["directional", "process"],
    spec: {
      pattern: "ribbon",
      separator: "none",
      crumb: "pill",
      active: "solid",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "collapsed-trail",
    name: "Collapsed Trail",
    description:
      "Root, an overflow control, then the current page. The only entry that keeps a deep hierarchy on one line at any width.",
    tags: ["deep IA", "truncation"],
    spec: {
      pattern: "collapsed",
      separator: "chevron",
      crumb: "text",
      active: "weight",
      tone: "transparent",
      edge: "none",
      homeIcon: true,
    },
  },
  {
    id: "back-link",
    name: "Back Link",
    description:
      "One step up instead of the whole path, paired with the page title. Honest on small screens, and it hides the rest of the hierarchy.",
    tags: ["mobile", "single step"],
    spec: {
      pattern: "back",
      separator: "none",
      crumb: "text",
      active: "weight",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "title-trail",
    name: "Trail Above Title",
    description:
      "A small trail tucked above the page heading, so the location is answered by the header block rather than by a separate row.",
    tags: ["page header", "hierarchy"],
    spec: {
      pattern: "title",
      separator: "chevron",
      crumb: "text",
      active: "weight",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "sibling-switcher",
    name: "Sibling Switcher",
    description:
      "The current crumb opens onto its siblings, turning the trail into a way of moving sideways as well as up.",
    tags: ["interaction", "sideways"],
    spec: {
      pattern: "switcher",
      separator: "chevron",
      crumb: "text",
      active: "outline",
      tone: "transparent",
      edge: "none",
      radius: "subtle",
    },
  },
  {
    id: "contained-bar",
    name: "Contained Bar",
    description:
      "The trail inside its own shaded bar with dot separators, holding the crumbs together as a band across the top of the content.",
    tags: ["contained", "structured"],
    spec: {
      pattern: "trail",
      separator: "dot",
      crumb: "text",
      active: "weight",
      tone: "sunken",
      edge: "all",
      radius: "rounded",
    },
  },
];
