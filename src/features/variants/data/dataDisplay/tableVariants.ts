import type {
  DensityToken,
  LineTreatment,
  RadiusToken,
  RowActionStyle,
  ShadowToken,
  SurfaceTone,
} from "@/features/variants/data/dataDisplay/types";
import type { DataDisplayVariant } from "@/features/variants/data/dataDisplay/types";

/**
 * Table catalogue.
 *
 * Unlike every other set in this app, these ten variants are not ten skins of
 * one thing: they are ten *capability levels*, from a plain read-only table up to
 * a full data grid. That is deliberate, because the table decision a client has
 * to make is almost never "which border" — it is how much machinery the table
 * needs, and every capability below costs real build time.
 *
 * All ten show the same five invoices, so the comparison is honest: the reviewer
 * sees exactly what selection, sorting or a toolbar takes away from the data
 * itself in the same width.
 */

export const TABLE_COMPONENT_ID = "table";

export type TableHeader =
  /** Same weight as the body, marked only by its label styling. */
  | "plain"
  /** Divided from the body by a hairline: the standard data table. */
  | "ruled"
  /** Shaded band, so the header survives a busy first row. */
  | "tinted"
  /** Dark band with reversed labels — heaviest, and it anchors long scrolls. */
  | "inverted"
  /** No header row at all, for tables whose columns are self-evident. */
  | "none";

export type TableStripe = "none" | "rows" | "columns";

export type TableSort =
  | "none"
  /** Marker on the sorted column only — quiet, but nothing invites a click. */
  | "active"
  /** Every sortable column carries an affordance; the sorted one is emphasised. */
  | "all";

export type TableToolbar =
  | "none"
  /** Search alone. */
  | "search"
  /** Removable filter chips plus an "add filter" control. */
  | "filters"
  /** Search, filters and the column/export controls a grid needs. */
  | "full";

export type TableFooter =
  | "none"
  /** The row count, so the table admits how much it is not showing. */
  | "count"
  /** Range, page size and page controls. */
  | "pagination";

export interface TableSpec {
  header: TableHeader;
  density?: DensityToken;
  stripe?: TableStripe;
  lines?: LineTreatment;
  sort?: TableSort;
  toolbar?: TableToolbar;
  /** Checkbox column, with one row already selected and a bulk-action bar. */
  select?: boolean;
  actions?: RowActionStyle;
  /** Status column, as a badge or as plain tinted text. */
  status?: "none" | "badge" | "text";
  footer?: TableFooter;
  /** First column stays put while the rest scrolls — the data-grid staple. */
  pinnedFirstColumn?: boolean;
  /** Column-resize handles in the header. */
  resizable?: boolean;
  /** Header stays visible while the body scrolls. */
  stickyHeader?: boolean;
  /** The current row is tinted, so a long row can be tracked across its width. */
  hover?: boolean;
  /** A muted second line per record, which only the roomier densities can hold. */
  secondaryLine?: boolean;
  /** How many of the five sample invoices to draw. */
  rowCount?: number;
  tone?: SurfaceTone;
  radius?: RadiusToken;
  shadow?: ShadowToken;
  /** Outer frame. Off for tables that sit directly on the page. */
  bordered?: boolean;
}

export const TABLE_VARIANTS: DataDisplayVariant<TableSpec>[] = [
  {
    id: "simple",
    name: "Simple",
    description:
      "Labels, a rule under the header, rows separated by hairlines. Nothing else. The fastest to build and the easiest to read — start here and add only what the data demands.",
    tags: ["default", "read only"],
    spec: {
      header: "ruled",
      lines: "rows",
      status: "badge",
      rowCount: 4,
      bordered: false,
    },
  },
  {
    id: "striped",
    name: "Striped Rows",
    description:
      "Alternating row fills instead of rules. Helps the eye track across many columns, at the cost of a busier surface and one more colour to keep legible on every palette.",
    tags: ["zebra", "wide tables"],
    spec: {
      header: "ruled",
      stripe: "rows",
      lines: "none",
      status: "badge",
      rowCount: 4,
      bordered: false,
    },
  },
  {
    id: "bordered",
    name: "Fully Bordered",
    description:
      "Every cell boxed, header shaded, outer frame closed. The spreadsheet look: unambiguous cell boundaries for dense numeric data, heavy for anything else.",
    tags: ["grid lines", "numeric"],
    spec: {
      header: "tinted",
      lines: "all",
      status: "text",
      rowCount: 4,
      radius: "subtle",
    },
  },
  {
    id: "compact",
    name: "Compact",
    description:
      "Tight rows and smaller type, so more records fit before a scroll. Right for tables people scan all day; wrong anywhere touch targets matter.",
    tags: ["dense", "scanning"],
    spec: {
      header: "ruled",
      density: "compact",
      lines: "rows",
      status: "badge",
      footer: "count",
      rowCount: 5,
      bordered: false,
    },
  },
  {
    id: "comfortable",
    name: "Comfortable",
    description:
      "Generous row height with room for a secondary line per record. Calmer and touch-friendly, and it costs roughly a third of the rows per screen.",
    tags: ["spacious", "touch"],
    spec: {
      header: "plain",
      density: "spacious",
      lines: "rows",
      status: "badge",
      secondaryLine: true,
      rowCount: 3,
      bordered: false,
    },
  },
  {
    id: "sortable",
    name: "Sortable Columns",
    description:
      "Every column carries a sort affordance and the sorted one names its direction. Cheap to add, and it removes most requests for a custom report.",
    tags: ["sorting", "capability"],
    spec: {
      header: "ruled",
      lines: "rows",
      sort: "all",
      status: "badge",
      footer: "count",
      rowCount: 4,
      bordered: false,
    },
  },
  {
    id: "filterable",
    name: "Filterable",
    description:
      "A toolbar with search and removable filter chips above the table. The chips matter more than the search: applied filters have to be visible, or the empty result looks like lost data.",
    tags: ["filtering", "search"],
    spec: {
      header: "ruled",
      toolbar: "filters",
      lines: "rows",
      status: "badge",
      footer: "count",
      rowCount: 3,
      radius: "rounded",
    },
  },
  {
    id: "row-selectable",
    name: "Row Selection",
    description:
      "A checkbox column with a bulk-action bar once anything is ticked. Needed for any table where records are actioned in batches; it also permanently costs a column of width.",
    tags: ["bulk actions", "capability"],
    spec: {
      header: "ruled",
      select: true,
      lines: "rows",
      status: "badge",
      hover: true,
      footer: "count",
      rowCount: 4,
      radius: "rounded",
    },
  },
  {
    id: "row-actions",
    name: "Row Actions",
    description:
      "Per-record controls in a trailing column, shown here as an overflow menu. A menu keeps the width down; icon buttons are more discoverable but crowd the data.",
    tags: ["per row", "capability"],
    spec: {
      header: "ruled",
      lines: "rows",
      actions: "menu",
      status: "badge",
      hover: true,
      rowCount: 4,
      radius: "rounded",
    },
  },
  {
    id: "data-grid",
    name: "Advanced Data Grid",
    description:
      "Everything at once: toolbar, column tools, sorting, selection, a pinned first column, resize handles, a sticky header and paged navigation. The most capable and by far the most expensive option — choose it only if the table is the product.",
    tags: ["full featured", "expensive"],
    spec: {
      header: "tinted",
      density: "compact",
      lines: "all",
      sort: "all",
      toolbar: "full",
      select: true,
      actions: "menu",
      status: "badge",
      footer: "pagination",
      pinnedFirstColumn: true,
      resizable: true,
      stickyHeader: true,
      hover: true,
      rowCount: 4,
      radius: "subtle",
      shadow: "soft",
    },
  },
];
