/**
 * Shared vocabulary for the data-display catalogues.
 *
 * Same split as the form controls and the navigation set: pure data here — no
 * JSX, no React, no Tailwind — and the specimen components in
 * `@/components/preview/dataDisplay` are the only things that know how to draw a
 * variant.
 *
 * The radius, density and shadow tokens are deliberately *not* redeclared. A
 * table asked to be "compact" and a text input asked to be "compact" have to
 * mean the same thing, so both read the one set of layout tokens; likewise the
 * surface tone, which is the same six fills the navigation containers use.
 */

export type {
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";

export type { NavTone as SurfaceTone } from "@/features/variants/data/navigation/types";

/** Group every data-display config is filed under in the wizard's navigation. */
export const DATA_DISPLAY_GROUP = "Data display";

/**
 * The semantic colour a row, badge or metric is carrying. Maps straight onto the
 * palette's roles, so a "Paid" badge is the selected palette's success colour
 * rather than a green this file invented.
 */
export type StatusTone =
  | "success"
  | "warning"
  | "error"
  | "information"
  | "neutral"
  | "primary";

/**
 * Where a rule is drawn inside a data container. Shared by the table's grid
 * lines and the list's dividers, so "rows only" is one decision in both.
 */
export type LineTreatment =
  /** No rules at all — grouping comes from spacing and alignment. */
  | "none"
  /** Between rows only: the standard data table. */
  | "rows"
  /** Between columns only, for numeric tables read down rather than across. */
  | "columns"
  /** Both, plus the outer frame: the spreadsheet look. */
  | "all"
  /** The outer frame only. */
  | "outer";

/**
 * How a row offers its per-record operations. Shared by the table and the list,
 * because "menu" has to mean the same affordance in both.
 */
export type RowActionStyle =
  | "none"
  /** Icon buttons: discoverable, but they cost width and get mis-clicked. */
  | "icons"
  /** One overflow menu: compact, and hides everything behind a second tap. */
  | "menu"
  /** A single text link, committing to exactly one action per row. */
  | "link";

/** Icons a data-display specimen can carry, keyed so the catalogues stay JSX-free. */
export type DataIconKey =
  | "invoices"
  | "clients"
  | "reports"
  | "revenue"
  | "search"
  | "filter"
  | "columns"
  | "export"
  | "inbox"
  | "folder"
  | "alert"
  | "lock"
  | "plus"
  | "upload"
  | "refresh"
  | "user"
  | "calendar";

/**
 * One variant's metadata plus its visual spec, mirroring `FormControlVariant`
 * and `NavigationVariant` — the shape `VariantCard` is ultimately projected
 * from.
 */
export interface DataDisplayVariant<TSpec> {
  /** Stored in the configuration as a variant id — never rename. */
  id: string;
  name: string;
  description: string;
  /** Short qualities shown under the preview. */
  tags: string[];
  spec: TSpec;
}
