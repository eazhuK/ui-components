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
 * Pagination catalogue.
 *
 * Half of these do not paginate at all: load-more and infinite scroll are the
 * same decision taken differently, and the table footer answers a question a row
 * of page numbers cannot. They are catalogued together because a product only
 * gets to pick one way of moving through a long list.
 */

export const PAGINATION_COMPONENT_ID = "pagination";

export type PaginationPattern =
  /** Page numbers with arrows either side. */
  | "numbers"
  /** Two arrows and a position readout, no numbers. */
  | "prev-next"
  /** One button that appends the next page in place. */
  | "load-more"
  /** No control at all: the next page arrives on scroll. */
  | "infinite"
  /** Page size, range and arrows, as a table footer. */
  | "table"
  /** Arrows plus a field to jump straight to a page. */
  | "jump"
  /** Position dots, for a small and fixed number of pages. */
  | "dots"
  /** Newer and older as text links at the edges. */
  | "links";

export interface PaginationSpec {
  pattern: PaginationPattern;
  /** How the current page is marked, where there are pages to mark. */
  active: ActiveTreatment;
  /** How the number and arrow controls themselves are drawn. */
  control: "plain" | "outline" | "group" | "track";
  tone: NavTone;
  edge: NavEdge;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Arrows carry a word as well as a chevron. */
  labelledArrows?: boolean;
  /** The row is pushed to both edges instead of grouped in the middle. */
  spread?: boolean;
  /** Shows which records are on screen, e.g. "21–40 of 480". */
  range?: boolean;
}

export const PAGINATION_VARIANTS: NavigationVariant<PaginationSpec>[] = [
  {
    id: "numbers-solid",
    name: "Numbered, Solid Current",
    description:
      "Chevrons either side of the page numbers, the current one filled. Nothing is faster for jumping a known distance through a list.",
    tags: ["default", "direct"],
    spec: {
      pattern: "numbers",
      active: "solid",
      control: "plain",
      tone: "transparent",
      edge: "none",
      radius: "subtle",
    },
  },
  {
    id: "numbers-grouped",
    name: "Grouped Buttons",
    description:
      "Every page is a cell in one bordered group, current cell tinted. Reads as a single control rather than a row of loose numbers.",
    tags: ["contained", "toolbar"],
    spec: {
      pattern: "numbers",
      active: "soft",
      control: "group",
      tone: "transparent",
      edge: "none",
      radius: "subtle",
    },
  },
  {
    id: "numbers-pill-track",
    name: "Pill Track",
    description:
      "The numbers sit in a shaded track with a filled pill on the current page. Softer, and it holds together on a busy footer.",
    tags: ["soft", "compact"],
    spec: {
      pattern: "numbers",
      active: "pill",
      control: "track",
      tone: "sunken",
      edge: "none",
      radius: "pill",
    },
  },
  {
    id: "prev-next-only",
    name: "Previous and Next",
    description:
      "Two labelled buttons and a position readout. Cheap to build, works with an unknown total, and cannot jump.",
    tags: ["minimal", "unknown total"],
    spec: {
      pattern: "prev-next",
      active: "weight",
      control: "outline",
      tone: "transparent",
      edge: "none",
      labelledArrows: true,
      spread: true,
    },
  },
  {
    id: "load-more",
    name: "Load More",
    description:
      "One button that appends the next page and reports how far through the set you are. Keeps position on the page; loses deep linking.",
    tags: ["append", "feed"],
    spec: {
      pattern: "load-more",
      active: "weight",
      control: "outline",
      tone: "transparent",
      edge: "none",
      range: true,
    },
  },
  {
    id: "infinite-scroll",
    name: "Infinite Scroll",
    description:
      "No control at all — the next page arrives as you reach the end. Effortless to browse and impossible to cite or return to.",
    tags: ["continuous", "browsing"],
    spec: {
      pattern: "infinite",
      active: "weight",
      control: "plain",
      tone: "transparent",
      edge: "none",
      range: true,
    },
  },
  {
    id: "table-footer",
    name: "Table Footer",
    description:
      "Page size on one edge, the visible range and arrows on the other. The only entry that lets the user change how much a page is.",
    tags: ["tables", "data heavy"],
    spec: {
      pattern: "table",
      active: "weight",
      control: "outline",
      tone: "transparent",
      edge: "top",
      spread: true,
      range: true,
    },
  },
  {
    id: "jump-to-page",
    name: "Jump To Page",
    description:
      "Arrows plus a field to type a page into. Built for lists long enough that no reasonable row of numbers would reach the end.",
    tags: ["very long lists", "precision"],
    spec: {
      pattern: "jump",
      active: "weight",
      control: "outline",
      tone: "transparent",
      edge: "none",
      radius: "subtle",
    },
  },
  {
    id: "position-dots",
    name: "Position Dots",
    description:
      "Dots for pages and chevrons to move between them. Elegant for a handful of steps, useless past about seven.",
    tags: ["carousel", "few pages"],
    spec: {
      pattern: "dots",
      active: "pill",
      control: "plain",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "edge-links",
    name: "Edge Links",
    description:
      "Newer and older as plain text links pushed to opposite edges under a rule. The quietest pagination there is, and archive-native.",
    tags: ["editorial", "quiet"],
    spec: {
      pattern: "links",
      active: "weight",
      control: "plain",
      tone: "transparent",
      edge: "top",
      spread: true,
      labelledArrows: true,
    },
  },
];
