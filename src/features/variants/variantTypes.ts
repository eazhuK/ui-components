import type { ReactNode } from "react";

/**
 * The contract a component page is built from. Nothing in the selection engine
 * knows what a button or a card is: a page is entirely described by one
 * `ComponentVariantConfig`, so adding a component is a data change, never a new
 * screen.
 */
export interface VariantDefinition {
  /** Unique within its component. Stored in the configuration, so never renamed. */
  id: string;
  title: string;
  description: string;
  /**
   * Live preview — real markup rendered inside the card's preview frame, not a
   * screenshot, so previews inherit the app's own styling.
   */
  preview: ReactNode;
  /** Short qualities shown under the preview, e.g. "compact", "high contrast". */
  tags?: string[];
}

export interface ComponentVariantConfig {
  /** Key used in `componentSelections`. Must be stable across builds. */
  id: string;
  title: string;
  description: string;
  /** Groups components in navigation, e.g. "Actions", "Data display". */
  group: string;
  /** Guidance for this component's decision, shown above the grid. */
  guidance?: string;
  /** Placeholder for the component's comment field. */
  commentPlaceholder?: string;
  /**
   * Shows the shared live dashboard preview above the grid. Set on the sections
   * whose choice changes the whole interface — colour and typography — rather
   * than on every component page.
   */
  showsLivePreview?: boolean;
  variants: VariantDefinition[];
}

export function findVariant(
  config: ComponentVariantConfig,
  variantId: string | null,
): VariantDefinition | null {
  if (!variantId) return null;

  return config.variants.find((variant) => variant.id === variantId) ?? null;
}

/** Config order, not selection order, so the summary reads like the grid. */
export function findVariants(
  config: ComponentVariantConfig,
  variantIds: string[],
): VariantDefinition[] {
  return config.variants.filter((variant) => variantIds.includes(variant.id));
}
