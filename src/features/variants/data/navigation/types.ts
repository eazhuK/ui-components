/**
 * Shared vocabulary for the navigation catalogues.
 *
 * Same split as the form controls: pure data here — no JSX, no React, no
 * Tailwind — and the specimen components in `@/components/preview/navigation`
 * are the only things that know how to draw a variant.
 *
 * The radius, density and shadow tokens are deliberately *not* redeclared: a
 * navbar and a text input asked to be "pill" have to mean the same thing, so
 * both read the one set of layout tokens.
 */

export type {
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";

/** Group every navigation config is filed under in the wizard's navigation. */
export const NAVIGATION_GROUP = "Navigation";

/**
 * Icons a navigation item can carry. Stored as a key rather than a component so
 * the catalogues stay free of JSX; `NAV_ICONS` in the preview chrome is the only
 * place keys turn into glyphs.
 */
export type NavIconKey =
  | "overview"
  | "invoices"
  | "clients"
  | "reports"
  | "settings"
  | "team"
  | "home"
  | "calendar"
  | "search";

/**
 * How the current item is marked — the single most consequential decision in a
 * navigation design, and the one shared across the navbar, the sidebar, the tabs
 * and the stepper so that "underline" means one thing everywhere.
 */
export type ActiveTreatment =
  /** Rule along the bottom edge of the item. */
  | "underline"
  /** Rule along the top edge — reads as a tab hanging from the bar. */
  | "overline"
  /** Rule along the leading edge, for vertical lists. */
  | "edge-bar"
  /** Filled with the accent; label flips to the on-accent colour. */
  | "pill"
  /** Filled with a tint of the accent; label keeps the accent colour. */
  | "soft"
  /** Accent fill with square-ish corners — a block rather than a pill. */
  | "solid"
  /** Outlined box, nothing filled. */
  | "outline"
  /** A small marker beside the label, the label itself unchanged. */
  | "dot"
  /** Weight and colour only: the quietest marker there is. */
  | "weight"
  /** Lifted surface inside a sunken track — the segmented-control thumb. */
  | "raised";

/** Background treatment of a navigation container. */
export type NavTone =
  /** The palette's card colour. */
  | "surface"
  /** The palette's page colour, so the bar reads as part of the canvas. */
  | "canvas"
  /** A shaded well, used for tracks the active item sits inside. */
  | "sunken"
  /** Saturated primary — a branded bar. */
  | "brand"
  /** The palette's dark-surface role, whatever the rest of the theme is. */
  | "inverted"
  /** No fill at all; the container is defined by its rule or by spacing. */
  | "transparent";

/** Border treatment of a navigation container. */
export type NavEdge =
  | "none"
  /** Hairline under the container: the standard app bar. */
  | "bottom"
  /** Hairline above it, for footers and bottom bars. */
  | "top"
  /** Hairline on the trailing edge, for a sidebar. */
  | "side"
  /** Boxed on all four sides. */
  | "all";

/**
 * One variant's metadata plus its visual spec, mirroring
 * `FormControlVariant` — the shape `VariantCard` is ultimately projected from.
 */
export interface NavigationVariant<TSpec> {
  /** Stored in the configuration as a variant id — never rename. */
  id: string;
  name: string;
  description: string;
  /** Short qualities shown under the preview. */
  tags: string[];
  spec: TSpec;
}
