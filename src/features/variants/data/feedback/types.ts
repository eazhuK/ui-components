/**
 * Shared vocabulary for the feedback and overlay catalogues.
 *
 * Same split as the form controls and the navigation set: pure data here — no
 * JSX, no React, no Tailwind — and the specimen components in
 * `@/components/preview/feedback` are the only things that know how to draw a
 * variant.
 *
 * The radius, density and shadow tokens are deliberately *not* redeclared. A
 * modal, a navbar and a text input asked to be "rounded" have to mean the same
 * thing, so all three read the one set of layout tokens.
 */

export type {
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";

/** Group every feedback config is filed under in the wizard's navigation. */
export const FEEDBACK_GROUP = "Feedback";

/**
 * The status a message carries, expressed as a role rather than a colour so a
 * "warning" alert and a "warning" toast are drawn from the same palette entry
 * whatever palette the project ends up choosing.
 */
export type StatusTone =
  /** No status at all — plain chrome, used for neutral notices. */
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "error"
  /** The palette's primary: a product message rather than a system one. */
  | "brand";

/**
 * How strongly a status is expressed.
 *
 * The single most consequential decision in this category, and the one shared
 * across the alert, the toast and the tooltip so that "solid" means one thing
 * everywhere.
 */
export type StatusEmphasis =
  /** Tinted fill, status-coloured text. The default banner. */
  | "soft"
  /** Saturated fill, on-colour text. Loud, and it costs a whole colour. */
  | "solid"
  /** Status-coloured hairline on the plain surface. */
  | "outline"
  /** The plain card surface; only the icon carries the status. */
  | "surface"
  /** The palette's dark surface, whatever the rest of the theme is. */
  | "inverted"
  /** No fill and no rule — status lives entirely in the icon and the text. */
  | "bare";

/** A coloured edge along one side of a container, used to carry status quietly. */
export type AccentEdge = "none" | "left" | "top";

/** Where an overlay is anchored inside the viewport it is drawn in. */
export type Anchor =
  | "center"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left";

/** What sits behind an overlay while it is open. */
export type Scrim =
  /** Nothing: the page stays fully visible and fully lit. */
  | "none"
  /** The standard dim wash. */
  | "dim"
  /** A heavier wash, for overlays that must not be ignored. */
  | "dark"
  /** A light wash plus a blur, so the page reads as out of focus. */
  | "blur";

/**
 * One variant's metadata plus its visual spec, mirroring `NavigationVariant`
 * and `FormControlVariant` — the shape `VariantCard` is ultimately projected
 * from.
 */
export interface FeedbackVariant<TSpec> {
  /** Stored in the configuration as a variant id — never rename. */
  id: string;
  name: string;
  description: string;
  /** Short qualities shown under the preview. */
  tags: string[];
  spec: TSpec;
}
