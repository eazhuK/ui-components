import type {
  DataDisplayVariant,
  DensityToken,
  RadiusToken,
  RowActionStyle,
  ShadowToken,
} from "@/features/variants/data/dataDisplay/types";

/**
 * List catalogue.
 *
 * A list is what a table becomes when the columns stop earning their keep: fewer
 * fields, more room per record, and it survives a phone. The decisions here are
 * how rows are separated, what leads each row, and how much a row is allowed to
 * say — and the last one is where lists usually go wrong, because a three-line
 * row looks generous at three records and unreadable at thirty.
 *
 * All ten show the same three invoices, so the difference is only ever the row
 * treatment.
 */

export const LIST_COMPONENT_ID = "list";

export type ListContainer =
  /** Rows straight on the page, no frame. */
  | "plain"
  /** All rows inside one bordered panel. */
  | "card"
  /** Each row its own card, separated by gaps. */
  | "cards"
  /** Rows inside a tinted well. */
  | "inset";

export type ListDivider =
  | "none"
  /** Hairline the full width of the row. */
  | "full"
  /** Hairline indented to start under the text, past the leading element. */
  | "inset";

export type ListLeading =
  | "none"
  /** The client's avatar. */
  | "avatar"
  /** A glyph in a tinted tile. */
  | "icon"
  /** A checkbox, making the list a selection surface. */
  | "checkbox"
  /** A tone dot — the cheapest status carrier there is. */
  | "dot"
  /** A position number, for ranked or ordered lists. */
  | "index";

export type ListTrailing =
  | "none"
  /** The record's figure, right-aligned. */
  | "value"
  /** A status badge. */
  | "badge"
  /** A chevron, promising the row opens something. */
  | "chevron"
  /** Per-row controls. */
  | "actions";

export interface ListSpec {
  container: ListContainer;
  divider?: ListDivider;
  leading?: ListLeading;
  trailing?: ListTrailing;
  /** 1 for a single line, 2 to add the secondary line under the title. */
  lines?: 1 | 2;
  /** Section headings above the rows. */
  grouped?: boolean;
  /** The current row is tinted, promising the row is a control. */
  hover?: boolean;
  actions?: RowActionStyle;
  density?: DensityToken;
  radius?: RadiusToken;
  shadow?: ShadowToken;
}

export const LIST_VARIANTS: DataDisplayVariant<ListSpec>[] = [
  {
    id: "divided-rows",
    name: "Divided Rows",
    description:
      "Two lines a row, separated by hairlines, the figure on the right. The workhorse list: it scales to hundreds of rows and needs no container at all.",
    tags: ["default", "scales"],
    spec: {
      container: "plain",
      divider: "full",
      lines: 2,
      trailing: "value",
    },
  },
  {
    id: "avatar-two-line",
    name: "Avatar, Two Line",
    description:
      "Avatar, title, supporting line and a chevron. The pattern for anything about people or accounts — the face is what makes a long list scannable.",
    tags: ["people", "scannable"],
    spec: {
      container: "card",
      divider: "inset",
      leading: "avatar",
      lines: 2,
      trailing: "chevron",
      hover: true,
      radius: "rounded",
    },
  },
  {
    id: "icon-leading",
    name: "Icon Leading",
    description:
      "A glyph in a tinted tile classifies each row before the text is read. Cheaper than avatars and it needs a defined icon for every category.",
    tags: ["categories", "no photos"],
    spec: {
      container: "card",
      divider: "full",
      leading: "icon",
      lines: 2,
      trailing: "badge",
      radius: "rounded",
    },
  },
  {
    id: "separated-cards",
    name: "Separated Cards",
    description:
      "Each row is its own card with a gap between. Very easy to scan and the most expensive in vertical space — about a third fewer rows per screen.",
    tags: ["airy", "touch"],
    spec: {
      container: "cards",
      leading: "avatar",
      lines: 2,
      trailing: "value",
      radius: "rounded",
      shadow: "soft",
    },
  },
  {
    id: "compact-single-line",
    name: "Compact Single Line",
    description:
      "One line a row, label left, value right. Dense enough to replace a small table, and it forces every record down to two fields.",
    tags: ["dense", "table-like"],
    spec: {
      container: "plain",
      divider: "full",
      density: "compact",
      lines: 1,
      trailing: "value",
    },
  },
  {
    id: "status-dot",
    name: "Status Dot",
    description:
      "A tone dot leads each row and the badge is dropped. The lightest way to carry state in a list, as long as the dot is explained somewhere.",
    tags: ["status", "quiet"],
    spec: {
      container: "card",
      divider: "full",
      leading: "dot",
      lines: 2,
      trailing: "value",
      radius: "rounded",
    },
  },
  {
    id: "selectable-checklist",
    name: "Selectable Checklist",
    description:
      "Checkboxes make the list a bulk-action surface. Worth it when rows are actioned in batches; otherwise it adds a control to every row for nothing.",
    tags: ["bulk actions", "selection"],
    spec: {
      container: "card",
      divider: "full",
      leading: "checkbox",
      lines: 2,
      trailing: "badge",
      hover: true,
      radius: "rounded",
    },
  },
  {
    id: "row-actions",
    name: "With Row Actions",
    description:
      "Per-row controls at the trailing edge, shown here as icon buttons. Discoverable, and the reason lists on mobile need a swipe pattern instead.",
    tags: ["actions", "desktop"],
    spec: {
      container: "card",
      divider: "full",
      leading: "avatar",
      lines: 2,
      actions: "icons",
      radius: "rounded",
    },
  },
  {
    id: "grouped-sections",
    name: "Grouped Sections",
    description:
      "Rows under dated headings. The right answer whenever recency matters, and it means the list can never be sorted by anything else without redesign.",
    tags: ["grouping", "activity"],
    spec: {
      container: "plain",
      divider: "full",
      grouped: true,
      lines: 1,
      trailing: "value",
      density: "compact",
    },
  },
  {
    id: "inset-numbered",
    name: "Inset and Numbered",
    description:
      "A tinted well with positions down the leading edge. Reads as a ranking or a sequence rather than a set of records — top clients, steps, priorities.",
    tags: ["ranked", "ordered"],
    spec: {
      container: "inset",
      divider: "none",
      leading: "index",
      lines: 1,
      trailing: "value",
      radius: "rounded",
      density: "compact",
    },
  },
];
