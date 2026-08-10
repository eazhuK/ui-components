import { DUMMY_COMPONENT_CONFIGS } from "@/features/variants/dummyVariants";
import {
  COLOR_PALETTE_CONFIG,
  TYPOGRAPHY_CONFIG,
} from "@/features/variants/foundationVariants";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * The catalogue every selection page is routed from, in navigation order:
 * foundations first, because colour and type decide how every component below
 * them reads, then the component-level sets.
 *
 * This is the only registry the router and the page know about. Adding a
 * section means adding its config here.
 */
export const COMPONENT_CONFIGS: ComponentVariantConfig[] = [
  COLOR_PALETTE_CONFIG,
  TYPOGRAPHY_CONFIG,
  ...DUMMY_COMPONENT_CONFIGS,
];

export const FIRST_COMPONENT_ID = COMPONENT_CONFIGS[0].id;

export function getComponentConfig(
  componentId: string | undefined,
): ComponentVariantConfig | null {
  if (!componentId) return null;

  return COMPONENT_CONFIGS.find((config) => config.id === componentId) ?? null;
}
