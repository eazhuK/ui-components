/**
 * Shared vocabulary for the form-control catalogues.
 *
 * Pure data types: no JSX, no React, no Tailwind. A variant is described by an
 * id, its copy, and a small spec object; the specimen components in
 * `@/components/preview/formControls` are the only things that know how to draw
 * one. That split is what lets a variant be added, renamed or retagged without
 * touching a rendering component.
 */

/** Group every form-control config is filed under in navigation. */
export const FORM_CONTROL_GROUP = "Form controls";

/**
 * Corner radius, expressed as intent rather than pixels.
 *
 * `global` defers to the project's `layout.cornerRadius` preference, so most
 * variants inherit the radius already chosen for the project. Only variants
 * whose identity *is* the corner — a pill search bar, a square technical
 * button — pin an explicit value, which is what "respect the global where
 * possible" means in practice.
 */
export type RadiusToken = "global" | "square" | "subtle" | "rounded" | "pill";

/** Padding scale, same deal: `global` follows the project's `layout.density`. */
export type DensityToken =
  | "global"
  | "compact"
  | "comfortable"
  | "spacious";

/** Decorative depth. Suppressed entirely when the project asks for no shadows. */
export type ShadowToken = "none" | "soft" | "raised" | "glow" | "offset";

/** How a field's box is drawn. Shared by every text-shaped control. */
export type FieldSurface =
  | "outline"
  /** Material's slab: tinted fill with a weighted bottom rule. */
  | "filled"
  /** Flat tinted fill with no rule — the plain grey search-bar look. */
  | "fill"
  | "underline"
  | "soft"
  | "inset"
  | "ghost"
  | "thick"
  | "dashed"
  | "elevated";

/** Where the field's label sits relative to the box. */
export type FieldLabel = "above" | "floating" | "inline" | "none";

/** The moment in the interaction the specimen is frozen at. */
export type FieldState = "default" | "focused" | "error";

/**
 * One variant's metadata plus its visual spec. `TSpec` is the per-control shape
 * declared alongside that control's catalogue.
 */
export interface FormControlVariant<TSpec> {
  /** Stored in the configuration as a variant id — never rename. */
  id: string;
  name: string;
  description: string;
  /** Short qualities shown under the preview. */
  tags: string[];
  spec: TSpec;
}
